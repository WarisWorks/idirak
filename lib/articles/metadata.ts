/** Only publish an exact date when the editorial record contains a day. */
export function articlePublishedDate(date: string): string | undefined {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined;
}
