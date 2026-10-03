/** Preserve exact publication days while supporting the historical month-only index. */
export function articlePublishedDate(date: string): string {
  return /^\d{4}-\d{2}$/.test(date) ? `${date}-01` : date;
}
