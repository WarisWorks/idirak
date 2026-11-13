/**
 * The few GitHub REST calls the admin needs, made with the signed-in user's
 * own token, so every commit is authored by that user and the token's own
 * permissions (a GitHub App installed on this one repository) are the limit.
 *
 * Writes go through the Git Data API: one commit can add, change and delete
 * several files at once (an article touches up to five), and the branch only
 * moves if nobody else pushed in between. If a routine pushed first, the
 * change is rebuilt on the new tip and retried.
 */

export interface RepoRef {
  owner: string;
  repo: string;
  branch: string;
}

export class GitHubError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type FetchLike = typeof fetch;

export interface FileChange {
  path: string;
  /** New content; `null` deletes the file. */
  content: string | Buffer | null;
}

const API = "https://api.github.com";

export class GitHubClient {
  constructor(
    private token: string,
    private ref: RepoRef,
    private fetchImpl: FetchLike = fetch,
  ) {}

  private async request<T>(method: string, path: string, body?: unknown, accept = "application/vnd.github+json"): Promise<T> {
    const response = await this.fetchImpl(`${API}${path}`, {
      method,
      headers: {
        Accept: accept,
        Authorization: `Bearer ${this.token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "idirak-admin",
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
    if (!response.ok) {
      let message = response.statusText;
      try {
        message = ((await response.json()) as { message?: string }).message ?? message;
      } catch {
        // keep the status text
      }
      throw new GitHubError(`GitHub ${method} ${path.split("?")[0]}: ${response.status} ${message}`, response.status);
    }
    if (accept.endsWith("raw")) return (await response.text()) as T;
    return (await response.json()) as T;
  }

  private repoPath(suffix: string) {
    return `/repos/${this.ref.owner}/${this.ref.repo}${suffix}`;
  }

  async headSha() {
    const data = await this.request<{ object: { sha: string } }>(
      "GET",
      this.repoPath(`/git/ref/heads/${encodeURIComponent(this.ref.branch)}`),
    );
    return data.object.sha;
  }

  /** A file's text at a commit (or the branch tip), or null when it does not exist. */
  async readFile(path: string, at?: string): Promise<string | null> {
    try {
      return await this.request<string>(
        "GET",
        this.repoPath(`/contents/${encodePath(path)}?ref=${encodeURIComponent(at ?? this.ref.branch)}`),
        undefined,
        "application/vnd.github.raw",
      );
    } catch (error) {
      if (error instanceof GitHubError && error.status === 404) return null;
      throw error;
    }
  }

  /** File names in a folder, or [] when the folder does not exist. */
  async listDir(path: string, at?: string): Promise<{ name: string; sha: string }[]> {
    try {
      const entries = await this.request<{ name: string; sha: string; type: string }[]>(
        "GET",
        this.repoPath(`/contents/${encodePath(path)}?ref=${encodeURIComponent(at ?? this.ref.branch)}`),
      );
      return Array.isArray(entries)
        ? entries.filter((entry) => entry.type === "file").map(({ name, sha }) => ({ name, sha }))
        : [];
    } catch (error) {
      if (error instanceof GitHubError && error.status === 404) return [];
      throw error;
    }
  }

  /**
   * Commits the files `build` returns on top of the branch tip. `build` gets
   * a reader pinned to that tip and is called again if the tip moved before
   * the branch could be updated, so its edits always apply to the latest files.
   */
  async commit(
    message: string,
    build: (read: (path: string) => Promise<string | null>, headSha: string) => Promise<FileChange[]>,
    attempts = 3,
  ): Promise<{ sha: string; url: string }> {
    let lastError: unknown;
    for (let attempt = 0; attempt < attempts; attempt += 1) {
      const head = await this.headSha();
      const changes = await build((path) => this.readFile(path, head), head);
      if (!changes.length) throw new GitHubError("Nothing to commit", 400);
      const headCommit = await this.request<{ tree: { sha: string } }>("GET", this.repoPath(`/git/commits/${head}`));
      const tree = [];
      for (const change of changes) {
        if (change.content === null) {
          tree.push({ path: change.path, mode: "100644", type: "blob", sha: null });
          continue;
        }
        const buffer = typeof change.content === "string" ? Buffer.from(change.content, "utf8") : change.content;
        const blob = await this.request<{ sha: string }>("POST", this.repoPath("/git/blobs"), {
          content: buffer.toString("base64"),
          encoding: "base64",
        });
        tree.push({ path: change.path, mode: "100644", type: "blob", sha: blob.sha });
      }
      const newTree = await this.request<{ sha: string }>("POST", this.repoPath("/git/trees"), {
        base_tree: headCommit.tree.sha,
        tree,
      });
      const commit = await this.request<{ sha: string; html_url: string }>("POST", this.repoPath("/git/commits"), {
        message,
        tree: newTree.sha,
        parents: [head],
      });
      try {
        await this.request("PATCH", this.repoPath(`/git/refs/heads/${encodeURIComponent(this.ref.branch)}`), {
          sha: commit.sha,
          force: false,
        });
        return { sha: commit.sha, url: commit.html_url };
      } catch (error) {
        // 422: the branch moved (a routine pushed). Rebuild on the new tip.
        if (error instanceof GitHubError && error.status === 422) {
          lastError = error;
          continue;
        }
        throw error;
      }
    }
    throw lastError ?? new GitHubError("Could not update the branch", 409);
  }
}

function encodePath(path: string) {
  return path.split("/").map(encodeURIComponent).join("/");
}

/** The signed-in user's login, used once at sign-in. */
export async function fetchGitHubLogin(token: string, fetchImpl: FetchLike = fetch) {
  const response = await fetchImpl(`${API}/user`, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "idirak-admin",
    },
    cache: "no-store",
  });
  if (!response.ok) throw new GitHubError(`GitHub /user: ${response.status}`, response.status);
  return ((await response.json()) as { login: string }).login;
}

/** Exchanges the OAuth code for a user token. */
export async function exchangeCode(
  { clientId, clientSecret, code, redirectUri }: { clientId: string; clientSecret: string; code: string; redirectUri: string },
  fetchImpl: FetchLike = fetch,
) {
  const response = await fetchImpl("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json", "User-Agent": "idirak-admin" },
    body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code, redirect_uri: redirectUri }),
    cache: "no-store",
  });
  const data = (await response.json()) as { access_token?: string; error?: string; error_description?: string };
  if (!response.ok || !data.access_token) {
    throw new GitHubError(`GitHub sign-in failed: ${data.error_description ?? data.error ?? response.status}`, 401);
  }
  return data.access_token;
}
