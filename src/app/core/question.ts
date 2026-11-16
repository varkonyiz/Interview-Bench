/** `ts` = type-checked and run as plain TypeScript. `angular` = compiled in the browser and rendered. */
export type QuestionKind = 'ts' | 'angular';

export interface Question {
  /** URL part, unique inside its section. Use the file name without the number. */
  slug: string;
  title: string;
  kind: QuestionKind;
  /** Mark the harder ones, so the interviewer can skip them for interns. */
  level?: 'junior';
  /** What we ask. Wrap inline code in `backticks`. */
  question: string;
  /** Starting code of the editor. Keep it at 10 lines or less. */
  code: string;
  hint: string;
  /** Talking points for the interviewer, shown on demand. */
  answer: string[];
  /** Optional sample solution (practice exercises). */
  solution?: string;
}

export interface Section {
  /** URL part. Use the folder name without the number. */
  slug: string;
  title: string;
  /** Practice sections hold coding exercises instead of questions. */
  practice?: boolean;
  questions: Question[];
}
