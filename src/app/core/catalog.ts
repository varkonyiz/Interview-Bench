import { TRACKS } from '../questions';
import { Question, Section, Track } from './question';

export interface Entry {
  /** Display number, e.g. "2.3" = third question of the second section. */
  number: string;
  /** Position in the whole interview, starting at 1. */
  position: number;
  link: string[];
  section: Section;
  question: Question;
}

export function buildCatalog(track: Track): Entry[] {
  const entries: Entry[] = [];
  track.sections.forEach((section, s) =>
    section.questions.forEach((question, q) =>
      entries.push({
        number: `${s + 1}.${q + 1}`,
        position: entries.length + 1,
        link: ['/q', track.slug, section.slug, question.slug],
        section,
        question,
      }),
    ),
  );
  return entries;
}

const CATALOGS = new Map(TRACKS.map((track) => [track.slug, buildCatalog(track)]));

/** The questions of a track in order. Empty for an unknown track. */
export function catalogOf(trackSlug: string): Entry[] {
  return CATALOGS.get(trackSlug) ?? [];
}
