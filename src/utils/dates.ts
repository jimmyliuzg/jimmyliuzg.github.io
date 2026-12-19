/**
 * Format a content frontmatter Date in UTC so YYYY-MM-DD dates never
 * shift backward by a day in negative-offset build/preview timezones.
 */
export function formatDate(
  date: Date | string,
  month: 'short' | 'long' = 'long',
): string {
  const d = date instanceof Date ? date : new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month,
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function toISODate(date: Date | string): string {
  const d = date instanceof Date ? date : new Date(date);
  return d.toISOString().slice(0, 10);
}

export function isRecentDate(date: Date | string, days = 90): boolean {
  const d = date instanceof Date ? date : new Date(date);
  const diffMs = Date.now() - d.getTime();
  return diffMs >= 0 && diffMs < days * 24 * 60 * 60 * 1000;
}
