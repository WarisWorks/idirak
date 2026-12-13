import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";

const { verdict, summarize, SLOW_MS } = await loadTypeScript(new URL("../lib/status-verdict.ts", import.meta.url));

test("a check is read as up, slow, error or down", () => {
  assert.equal(verdict(200, 300), "up");
  assert.equal(verdict(301, 300), "up");
  assert.equal(verdict(200, SLOW_MS + 1), "slow");
  assert.equal(verdict(404, 200), "error");
  assert.equal(verdict(503, 200), "error");
  assert.equal(verdict(null, null), "down");
});

test("the report counts each state and lists problems first", () => {
  const tool = (id, state) => ({ id, slug: `t${id}`, name: { uy: "", en: "" }, url: "", state, status: null, ms: null });
  const report = summarize("2026-11-21T00:00:00Z", [tool(1, "up"), tool(2, "down"), tool(3, "slow"), tool(4, "error"), tool(5, "up")]);
  assert.equal(report.total, 5);
  assert.deepEqual(report.counts, { up: 2, slow: 1, error: 1, down: 1 });
  assert.deepEqual(report.tools.map((entry) => entry.id), [2, 4, 3, 1, 5]);
});

test("only fresh failures trigger availability hints", async () => {
  const { unavailableTools } = await loadTypeScript(new URL("../lib/status-verdict.ts", import.meta.url));
  const now = Date.now();
  const report = { checkedAt: new Date(now).toISOString(), tools: ["up","down","slow","error"].map((state,id)=>({ state,id })) };
  assert.deepEqual(unavailableTools(report, now), [1,3]);
  assert.deepEqual(unavailableTools(report, now + 16*60000), []);
  assert.deepEqual(unavailableTools({...report, checkedAt:"invalid"}, now), []);
});
