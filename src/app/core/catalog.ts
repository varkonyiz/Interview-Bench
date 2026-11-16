import { SECTIONS } from '../questions';
import { Question, Section } from './question';

export interface Entry {
  /** Display number, e.g. "2.3" = third question of the second section. */
  number: string;
  /** Position in the whole interview, starting at 1. */
  position: number;
  link: string[];
  section: Section;
  question: Question;
}

export function buildCatalog(sections: Section[]): Entry[] {
  const entries: Entry[] = [];
  sections.forEach((section, s) =>
    section.questions.forEach((question, q) =>
      entries.push({
        number: `${s + 1}.${q + 1}`,
        position: entries.length + 1,
        link: ['/q', section.slug, question.slug],
        section,
        question,
      }),
    ),
  );
  return entries;
}

export const CATALOG = buildCatalog(SECTIONS);
