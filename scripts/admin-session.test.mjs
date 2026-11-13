import assert from "node:assert/strict";
import test from "node:test";
import { loadAdmin } from "./lib/load-admin.mjs";

const session = await loadAdmin("session");
const config = await loadAdmin("config");
const SECRET = "x".repeat(40);

test("a sealed session opens only with the same secret, untampered and unexpired", () => {
  const exp = Math.floor(Date.now() / 1000) + 60;
  const sealed = session.sealSession({ login: "WarisWorks", token: "ghu_secret", exp }, SECRET);
  assert.ok(!sealed.includes("ghu_secret"));
  assert.deepEqual(session.unsealSession(sealed, SECRET), { login: "WarisWorks", token: "ghu_secret", exp });
  assert.equal(session.unsealSession(sealed, "y".repeat(40)), null);
  const [iv, tag, body] = sealed.split(".");
  const flipped = Buffer.from(body, "base64url");
  flipped[0] ^= 1;
  assert.equal(session.unsealSession([iv, tag, flipped.toString("base64url")].join("."), SECRET), null);
  assert.equal(session.unsealSession(sealed, SECRET, (exp + 1) * 1000), null);
  assert.equal(session.unsealSession(undefined, SECRET), null);
  assert.equal(session.unsealSession("garbage", SECRET), null);
});

test("state comparison", () => {
  assert.equal(session.safeEqual("abc", "abc"), true);
  assert.equal(session.safeEqual("abc", "abd"), false);
  assert.equal(session.safeEqual(undefined, "abc"), false);
  assert.notEqual(session.randomState(), session.randomState());
});

test("the admin stays off without its secrets, and admits only the owner", () => {
  assert.equal(config.readAdminConfig({}), null);
  assert.equal(config.readAdminConfig({ ADMIN_GITHUB_CLIENT_ID: "id", ADMIN_GITHUB_CLIENT_SECRET: "s", ADMIN_SESSION_SECRET: "short" }), null);
  const ready = config.readAdminConfig({ ADMIN_GITHUB_CLIENT_ID: "id", ADMIN_GITHUB_CLIENT_SECRET: "s", ADMIN_SESSION_SECRET: SECRET });
  assert.equal(ready.allowedLogin, "WarisWorks");
  assert.equal(`${ready.owner}/${ready.repo}@${ready.branch}`, "WarisWorks/idirak@main");
  assert.equal(config.isAllowedLogin(ready, "warisworks"), true);
  assert.equal(config.isAllowedLogin(ready, "someone-else"), false);
  assert.equal(config.isAllowedLogin(ready, ""), false);
  assert.equal(config.isAllowedLogin(ready, null), false);
});

test("request origin follows the forwarded host, and writes need a matching Origin", async () => {
  const { requestOrigin, isSameOrigin } = await loadAdmin("origin");
  const behindProxy = new Request("http://localhost:3000/api/admin/news", {
    method: "POST",
    headers: { "x-forwarded-host": "www.idirak.com", "x-forwarded-proto": "https", origin: "https://www.idirak.com" },
  });
  assert.equal(requestOrigin(behindProxy), "https://www.idirak.com");
  assert.equal(isSameOrigin(behindProxy), true);
  const crossSite = new Request("https://www.idirak.com/api/admin/news", { method: "POST", headers: { host: "www.idirak.com", origin: "https://evil.example" } });
  assert.equal(isSameOrigin(crossSite), false);
  const noOrigin = new Request("https://www.idirak.com/api/admin/news", { method: "POST", headers: { host: "www.idirak.com" } });
  assert.equal(isSameOrigin(noOrigin), false);
});
