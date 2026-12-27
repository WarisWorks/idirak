import assert from "node:assert/strict";
import test from "node:test";
import {
  confirmEmailKey,
  createConfirmToken,
  readConfirmToken,
} from "../lib/newsletter/confirm-token.mjs";
import { clientAddress, createRequestLimiter } from "../lib/request-limit.mjs";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 27, 10);

test("the limiter stops one visitor, then everyone, and resets", () => {
  const check = createRequestLimiter({ windowMs: 1000, perClient: 2, total: 3 });
  assert.equal(check("a", NOW), 0);
  assert.equal(check("a", NOW), 0);
  assert.equal(check("a", NOW), 1);
  assert.equal(check("b", NOW), 0);
  assert.equal(check("c", NOW), 1);
  assert.equal(check("a", NOW + 1000), 0);
});

test("only the current platform's address header is trusted", () => {
  const request = new Request("https://www.idirak.com/api/feedback", {
    headers: { "x-real-ip": "1.1.1.1", "x-nf-client-connection-ip": "2.2.2.2" },
  });
  assert.equal(clientAddress(request, { VERCEL: "1" }), "1.1.1.1");
  assert.equal(clientAddress(request, {}), "2.2.2.2");
});

test("a confirmation token returns its address until it expires", () => {
  const token = createConfirmToken("a@example.com", "secret", NOW);
  assert.match(token, /^[A-Za-z0-9_.-]+$/);
  assert.equal(readConfirmToken(token, "secret", NOW + 2 * DAY), "a@example.com");
  assert.equal(readConfirmToken(token, "secret", NOW + 3 * DAY), null);
});

test("a forged or altered confirmation token is refused", () => {
  const token = createConfirmToken("a@example.com", "secret", NOW);
  const other = createConfirmToken("b@example.com", "secret", NOW);
  const [, expires, signature] = token.split(".");
  assert.equal(readConfirmToken(token, "other", NOW), null);
  assert.equal(readConfirmToken(`${other.split(".")[0]}.${expires}.${signature}`, "secret", NOW), null);
  for (const bad of [null, "", "a.b.c", "x".repeat(700)]) {
    assert.equal(readConfirmToken(bad, "secret", NOW), null);
  }
});

test("a repeated request the same day has the same token and email key", () => {
  assert.equal(
    createConfirmToken("a@example.com", "s", NOW),
    createConfirmToken("a@example.com", "s", NOW + 60_000),
  );
  assert.equal(confirmEmailKey("a@example.com", NOW), confirmEmailKey("a@example.com", NOW + 60_000));
  assert.notEqual(confirmEmailKey("a@example.com", NOW), confirmEmailKey("a@example.com", NOW + DAY));
});
