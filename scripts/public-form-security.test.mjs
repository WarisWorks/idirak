import test from "node:test";
import assert from "node:assert/strict";
import { validEmail, readFormJSON, limitedText, issueConfirmation, verifyConfirmation, confirmationIdempotencyKey } from "../lib/public-form-security.mjs";

const origin = "https://www.idirak.com";
const req = (body, headers = {}) => new Request(origin + "/api/feedback", {
  method: "POST", headers: { origin, "content-type": "application/json", ...headers }, body,
});
const secret = "unit-test-secret-not-for-production-1234567890";
const now = 1_800_000_000_000;

test("valid single-address syntax", () => {
  for (const address of ["waris@example.com", "first.last+tag@sub.example.org", "a@b.com"]) assert.equal(validEmail(address), true);
  for (const address of ["x@example.com\r\nBcc: y@example.com", "x@example.com,y@example.org", "x..y@example.com", "<x@example.com>", "x@-a.com", "x@a", " x@example.com", "x@a.com\0", "x@"+"a".repeat(64)+".com"]) assert.equal(validEmail(address), false, address);
});
test("legitimate JSON and SQL-like text remain data", async () => {
  const payload = { kind: "other", message: "hello' OR 1=1--", page: "/ug", language: "uy" };
  assert.deepEqual(await readFormJSON(req(JSON.stringify(payload)), 2048), payload);
});
test("missing, null and cross-site origins rejected", async () => {
  for (const origin of ["", "null", "https://evil.example"]) await assert.rejects(readFormJSON(req("{}", { origin }), 1024), { status: 403 });
  const missing = new Request("https://www.idirak.com/api/feedback", { method: "POST", headers: {"content-type":"application/json"}, body:"{}" });
  await assert.rejects(readFormJSON(missing, 1024), {status:403});
});
test("reject non-JSON, malformed and non-object JSON", async () => {
  await assert.rejects(readFormJSON(req("{}", {"content-type":"text/plain"}), 1024), {status:415});
  for(const value of ["{", "null", "[]", "true", '"string"']) await assert.rejects(readFormJSON(req(value), 1024), {status:400});
});
test("actual byte limit without or with forged content length", async () => {
  await assert.rejects(readFormJSON(req(JSON.stringify({message:"ئ".repeat(100)})), 100), {status:413});
  await assert.rejects(readFormJSON(req(JSON.stringify({message:"a".repeat(100)}), {"content-length":"1"}), 50), {status:413});
  await assert.rejects(readFormJSON(req("{}", {"content-length":"10000"}), 100), {status:413});
});
test("confirmation form requires origin, media type and size", async () => {
  assert.equal(await limitedText(req("token=test", {"content-type":"application/x-www-form-urlencoded"}), 64, "application/x-www-form-urlencoded"), "token=test");
  await assert.rejects(limitedText(req("token="+"a".repeat(100), {"content-type":"application/x-www-form-urlencoded"}), 64, "application/x-www-form-urlencoded"), {status:413});
});
test("signed confirmation token is bound to recipient, secret and expiry", () => {
  const token = issueConfirmation("x@example.com", secret, now);
  assert.equal(verifyConfirmation(token, secret, now), "x@example.com");
  assert.equal(verifyConfirmation(token, "different-secret-at-least-32-characters", now), null);
  assert.equal(verifyConfirmation(token+"x", secret, now), null);
  assert.equal(verifyConfirmation(token, secret, now+31*60*1000), null);
  assert.equal(verifyConfirmation(token, "", now), null);
  assert.equal(verifyConfirmation("not-a-token", secret, now), null);
  assert.throws(() => issueConfirmation("x@example.com", "short", now));
  assert.notEqual(confirmationIdempotencyKey(token), confirmationIdempotencyKey(issueConfirmation("y@example.com", secret, now)));
  assert.equal(confirmationIdempotencyKey(token), confirmationIdempotencyKey(issueConfirmation("x@example.com", secret, now+1000)));
});
