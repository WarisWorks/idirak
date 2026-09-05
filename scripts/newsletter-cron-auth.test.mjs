import test from "node:test";
import assert from "node:assert/strict";
import { getCronAuthorizationStatus } from "../lib/newsletter/cron-auth.mjs";

function request(authorization) {
  return new Request("https://www.idirak.com/api/newsletter/send-weekly", {
    headers: authorization ? { authorization } : {},
  });
}

test("cron authorization fails closed when CRON_SECRET is absent", () => {
  assert.equal(
    getCronAuthorizationStatus(request(), undefined),
    "misconfigured",
  );
});

test("cron authorization rejects missing and incorrect bearer tokens", () => {
  assert.equal(getCronAuthorizationStatus(request(), "secret"), "unauthorized");
  assert.equal(
    getCronAuthorizationStatus(request("Bearer wrong"), "secret"),
    "unauthorized",
  );
});

test("cron authorization accepts only the configured bearer token", () => {
  assert.equal(
    getCronAuthorizationStatus(request("Bearer secret"), "secret"),
    "authorized",
  );
  assert.equal(
    getCronAuthorizationStatus(request("bearer secret"), "secret"),
    "unauthorized",
  );
});
