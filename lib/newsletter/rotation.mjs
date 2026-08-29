const MILLISECONDS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;

// The first project in the catalogue is introduced by the first production
// cron run after this newsletter format launches.
export const NEWSLETTER_PROJECT_EPOCH = "2026-08-31T00:00:00.000Z";

function assertValidDate(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError("Newsletter rotation requires a valid Date");
  }
}

function utcMonday(date) {
  const monday = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
  );
  const daysSinceMonday = (monday.getUTCDay() + 6) % 7;
  monday.setUTCDate(monday.getUTCDate() - daysSinceMonday);
  return monday;
}

export function getWeeklyProjectIndex(date, projectCount) {
  assertValidDate(date);
  if (!Number.isInteger(projectCount) || projectCount < 1) {
    throw new RangeError("Newsletter rotation requires at least one project");
  }

  const epoch = new Date(NEWSLETTER_PROJECT_EPOCH);
  const weekOffset = Math.floor(
    (utcMonday(date).getTime() - epoch.getTime()) / MILLISECONDS_PER_WEEK,
  );

  return ((weekOffset % projectCount) + projectCount) % projectCount;
}

export function getIsoWeekKey(date) {
  assertValidDate(date);
  const target = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
  );
  const day = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - day);

  const weekYear = target.getUTCFullYear();
  const yearStart = new Date(Date.UTC(weekYear, 0, 1));
  const week = Math.ceil(
    ((target.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7,
  );

  return `${weekYear}-W${String(week).padStart(2, "0")}`;
}
