import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./lib/load-typescript.mjs";
import { getIsoWeekKey } from "../lib/newsletter/rotation.mjs";
import { parseTools } from "./lib/project-data.mjs";

const {
  ANNOUNCEMENTS,
  CHAT_LAUNCH,
  activeAnnouncement,
  isAnnouncementActive,
  newsletterAnnouncement,
} = await loadTypeScript(new URL("../lib/announcements.ts", import.meta.url));
const { LEARNING_STAGES } = await loadTypeScript(
  new URL("../lib/learning-path.ts", import.meta.url),
);

const tools = new Map(parseTools(assert.fail).map((tool) => [tool.id, tool]));

test("announcements are well formed and name real tools", () => {
  assert.equal(new Set(ANNOUNCEMENTS.map((item) => item.id)).size, ANNOUNCEMENTS.length);
  for (const item of ANNOUNCEMENTS) {
    assert.ok(tools.has(item.toolId), `${item.id}: tool ${item.toolId}`);
    assert.match(item.start, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(item.end, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(item.start <= item.end, `${item.id}: window`);
    for (const field of [item.title, item.text, item.cta]) {
      assert.ok(field.uy.trim() && field.en.trim());
    }
  }
});

test("the launch window is inclusive and hidden while the day is unknown", () => {
  assert.equal(isAnnouncementActive(CHAT_LAUNCH, "2026-11-30"), false);
  assert.equal(isAnnouncementActive(CHAT_LAUNCH, "2026-12-01"), true);
  assert.equal(isAnnouncementActive(CHAT_LAUNCH, "2026-12-31"), true);
  assert.equal(isAnnouncementActive(CHAT_LAUNCH, "2027-01-01"), false);
  assert.equal(activeAnnouncement(null), undefined);
});

test("the chat launch matches the learning path's opening day", () => {
  const chatStage = LEARNING_STAGES.find((stage) => stage.toolId === CHAT_LAUNCH.toolId);
  assert.equal(chatStage?.opensOn, CHAT_LAUNCH.start);
  assert.equal(tools.get(CHAT_LAUNCH.toolId).rawUrl, "https://chat.idirak.com/");
});

test("the newsletter announces a launch on the first Monday after it opens", () => {
  for (const item of ANNOUNCEMENTS) {
    const start = new Date(`${item.start}T00:00:00Z`);
    const daysToMonday = (8 - start.getUTCDay()) % 7 || 7;
    const firstMonday = new Date(start.getTime() + daysToMonday * 86_400_000);
    assert.equal(item.newsletterWeek, getIsoWeekKey(firstMonday), item.id);
    assert.ok(isAnnouncementActive(item, firstMonday.toISOString().slice(0, 10)));
    assert.equal(newsletterAnnouncement(item.newsletterWeek)?.id, item.id);
  }
  assert.equal(newsletterAnnouncement("2026-W36"), undefined);
});
