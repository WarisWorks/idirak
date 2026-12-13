import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const source = await readFile(new URL("../public/sw.js", import.meta.url), "utf8");

function worker({ fetch = async () => new Response("online"), put = async () => {}, match = async () => undefined } = {}) {
  const handlers = {};
  const deleted = [];
  vm.runInNewContext(source, {
    URL, Response,
    fetch,
    self: {
      location: { origin: "https://www.idirak.com" },
      addEventListener: (type, callback) => { handlers[type] = callback; },
      skipWaiting() {}, clients: { claim() {} },
    },
    caches: {
      open: async () => ({ put, addAll: async () => {} }),
      match,
      keys: async () => ["idirak-v3", "idirak-v4", "idirak-v5", "another-app"],
      delete: async (key) => { deleted.push(key); },
    },
  });
  return {
    deleted,
    dispatch(type, request) {
      const lifetime = [];
      let response;
      handlers[type]({
        request,
        waitUntil: (promise) => lifetime.push(promise),
        respondWith: (promise) => { response = promise; },
      });
      return { response, lifetime: Promise.all(lifetime) };
    },
  };
}

function request(path, extra = {}) {
  return { url: `https://www.idirak.com${path}`, method: "GET", destination: "", headers: new Headers(), ...extra };
}

test("media, byte ranges, and dynamic API/RSC requests bypass the service worker cache", () => {
  const sw = worker({ fetch: () => assert.fail("browser must stream these directly") });
  for (const req of [
    request("/assets/ai-v/v-1.mp4"), request("/assets/services/service-3.mp4?v=3"),
    request("/stream", { destination: "video" }), request("/stream", { destination: "audio" }),
    request("/file", { headers: new Headers({ Range: "bytes=0-1023" }) }),
    request("/api/newsletter"), request("/en?_rsc=example"),
    request("/en", { headers: new Headers({ RSC: "1" }) }),
  ]) {
    assert.equal(sw.dispatch("fetch", req).response, undefined);
  }
});

test("a slow cache write never delays the successful network response", async () => {
  let finishWrite;
  const pendingWrite = new Promise((resolve) => { finishWrite = resolve; });
  let storedBody;
  const sw = worker({ put: async (_request, response) => { storedBody = await response.text(); await pendingWrite; } });
  const event = sw.dispatch("fetch", request("/en"));
  try {
    const result = await Promise.race([
      event.response.then((response) => response.text()),
      new Promise((_, reject) => { const timer = setTimeout(() => reject(new Error("Response waited for cache write")), 1000); timer.unref(); }),
    ]);
    assert.equal(result, "online");
  } finally {
    finishWrite();
    await event.lifetime;
  }
  assert.equal(storedBody, "online");
});

test("cache failures preserve online responses; offline requests retain fallback behavior", async () => {
  const fullCache = worker({ put: async () => { throw new Error("Quota exceeded"); } });
  const online = fullCache.dispatch("fetch", request("/en"));
  assert.equal(await (await online.response).text(), "online");
  await online.lifetime;
  const offlineFetch = async () => { throw new Error("Offline"); };
  const cached = worker({ fetch: offlineFetch, match: async () => new Response("saved page") }).dispatch("fetch", request("/en"));
  assert.equal(await (await cached.response).text(), "saved page");
  await cached.lifetime;
  const missing = worker({ fetch: offlineFetch }).dispatch("fetch", request("/missing"));
  assert.equal((await missing.response).status, 503);
  await missing.lifetime;
});

test("activation removes the previous cache containing videos", async () => {
  const sw = worker();
  await sw.dispatch("activate").lifetime;
  assert.deepEqual(sw.deleted, ["idirak-v3", "idirak-v4"]);
});

test("offline Workspace uses the install-time saved list without stale app bundles", async () => {
  const sw = worker({ fetch: async () => { throw Error("offline"); },
    match: async key => key === "/api/offline" ? new Response("saved list") : undefined });
  for (const path of ["/workspace", "/en/workspace", "/ug/workspace", "/not-cached"]) {
    const result = sw.dispatch("fetch", request(path, { mode: "navigate" }));
    assert.equal(await (await result.response).text(), "saved list");
  }
  assert.equal((await sw.dispatch("fetch", request("/missing.js")).response).status, 503);
});
