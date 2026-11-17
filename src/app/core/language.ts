import { Service, signal } from '@angular/core';
import { Alternative, Question, QuestionKind } from './question';

const STORAGE_KEY = 'interview-language';

export const LANGUAGE_LABELS: Record<QuestionKind, string> = {
  ts: 'TypeScript',
  csharp: 'C#',
  angular: 'Angular',
};

/** One question as shown in one language. */
export type Version = Required<Omit<Alternative, 'solution'>> & Pick<Alternative, 'solution'>;

/** The languages a question is available in, the main one first. */
export function languagesOf(question: Question): QuestionKind[] {
  return [question.kind, ...(question.alternatives ?? []).map((alternative) => alternative.kind)];
}

/** The question in the wanted language, or in its main language when there is no such version. */
export function versionOf(question: Question, kind: QuestionKind | null): Version {
  const alternative = question.alternatives?.find((a) => a.kind === kind);
  if (!alternative) return question;
  return {
    kind: alternative.kind,
    code: alternative.code,
    question: alternative.question ?? question.question,
    hint: alternative.hint ?? question.hint,
    answer: alternative.answer ?? question.answer,
    solution: alternative.solution,
  };
}

/** The language chosen in the tabs. It stays the same from question to question, and after a reload. */
@Service()
export class LanguagePreference {
  readonly language = signal<QuestionKind | null>(read());

  select(kind: QuestionKind): void {
    this.language.set(kind);
    try {
      localStorage.setItem(STORAGE_KEY, kind);
    } catch {
      // Storage can be blocked. The choice then lasts until the page is reloaded.
    }
  }
}

function read(): QuestionKind | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value && value in LANGUAGE_LABELS ? (value as QuestionKind) : null;
  } catch {
    return null;
  }
}
