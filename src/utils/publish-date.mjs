// Shared publish-date rule for blog posts. Plain JS so astro.config.mjs (sitemap)
// and src/utils/posts.ts use the exact same logic.
//
// A post is published when it isn't a draft and its pubDate (the literal
// YYYY-MM-DD in frontmatter) is on or before the build's date in Central time.
// Dates only, no time-of-day cutoff: a post merged any time on its publish date
// shows on that day's deploy.

/** True only for Vercel production builds. Preview and local builds are not production. */
export function isProductionBuild() {
  return process.env.VERCEL_ENV === 'production';
}

/**
 * The build's date in America/Chicago as YYYY-MM-DD. Vercel builds run in UTC,
 * so the time zone is explicit. BUILD_DATE (YYYY-MM-DD) overrides it for tests.
 */
export function buildDateCentral() {
  const override = process.env.BUILD_DATE;
  if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return override;
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

/**
 * The frontmatter date as YYYY-MM-DD with no time-zone shift. Accepts the raw
 * string or the Date that Astro's schema coerces it to (UTC midnight).
 */
export function literalDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  const match = String(value).match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : '';
}

/** True when a pubDate is after the build's Central date. */
export function isFutureDate(value, today = buildDateCentral()) {
  return literalDate(value) > today;
}
