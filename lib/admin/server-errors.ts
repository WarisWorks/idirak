/** A problem with what the admin submitted; shown to them as-is. */
export class AdminInputError extends Error {
  problems: string[];
  constructor(message: string, problems: string[] = []) {
    super(message);
    this.problems = problems;
  }
}
