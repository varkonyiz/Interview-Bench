import { TRACKS } from '../questions';
import { Entry, buildCatalog, catalogOf } from './catalog';
import { Question, Track } from './question';

const ALL: Entry[] = TRACKS.flatMap((track) => catalogOf(track.slug));

describe('catalog', () => {
  it('numbers the questions by section and position', () => {
    const question: Question = {
      slug: 'q',
      title: 'Q',
      kind: 'ts',
      question: '?',
      code: '',
      hint: 'h',
      answer: ['a'],
    };
    const track: Track = {
      slug: 't',
      title: 'T',
      description: '',
      sections: [
        { slug: 'a', title: 'A', questions: [question, { ...question, slug: 'q2' }] },
        { slug: 'b', title: 'B', questions: [question] },
      ],
    };
    const entries = buildCatalog(track);
    expect(entries.map((e) => e.number)).toEqual(['1.1', '1.2', '2.1']);
    expect(entries.map((e) => e.position)).toEqual([1, 2, 3]);
    expect(entries[2].link).toEqual(['/q', 't', 'b', 'q']);
  });
});

// These checks protect the question files. They run for every question you add.
describe('questions', () => {
  it('are found by the slug of their track', () => {
    expect(TRACKS.length).toBeGreaterThan(1);
    for (const track of TRACKS) expect(catalogOf(track.slug).length).toBeGreaterThan(0);
    expect(catalogOf('unknown')).toEqual([]);
  });

  it('have unique URLs', () => {
    const links = ALL.map((entry) => entry.link.join('/'));
    expect(new Set(links).size).toBe(links.length);
  });

  it('use URL-friendly slugs', () => {
    for (const slug of [
      ...TRACKS.map((t) => t.slug),
      ...ALL.map((e) => e.section.slug),
      ...ALL.map((e) => e.question.slug),
    ]) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it.each(ALL.map((entry) => [entry.link.join('/'), entry] as const))(
    '%s is complete',
    (_, entry) => {
      const { question, section } = entry;
      expect(question.title).toBeTruthy();
      expect(question.question).toBeTruthy();
      expect(question.hint).toBeTruthy();
      expect(question.answer.length).toBeGreaterThan(0);
      const versions = [question, ...(question.alternatives ?? [])];
      expect(new Set(versions.map((v) => v.kind)).size, 'one version per language').toBe(
        versions.length,
      );
      for (const version of versions) {
        expect(version.code.trim()).toBe(version.code);
        if (!section.practice) {
          expect(
            version.code.split('\n').length,
            `${version.kind} code has at most 10 lines`,
          ).toBeLessThanOrEqual(10);
        }
      }
    },
  );
});
