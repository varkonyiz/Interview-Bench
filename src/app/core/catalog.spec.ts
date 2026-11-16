import { SECTIONS } from '../questions';
import { CATALOG, buildCatalog } from './catalog';
import { Question, Section } from './question';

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
    const sections: Section[] = [
      { slug: 'a', title: 'A', questions: [question, { ...question, slug: 'q2' }] },
      { slug: 'b', title: 'B', questions: [question] },
    ];
    const entries = buildCatalog(sections);
    expect(entries.map((e) => e.number)).toEqual(['1.1', '1.2', '2.1']);
    expect(entries.map((e) => e.position)).toEqual([1, 2, 3]);
    expect(entries[2].link).toEqual(['/q', 'b', 'q']);
  });
});

// These checks protect the question files. They run for every question you add.
describe('questions', () => {
  it('have unique URLs', () => {
    const links = CATALOG.map((entry) => entry.link.join('/'));
    expect(new Set(links).size).toBe(links.length);
  });

  it('use URL-friendly slugs', () => {
    for (const slug of [...SECTIONS.map((s) => s.slug), ...CATALOG.map((e) => e.question.slug)]) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it.each(CATALOG.map((entry) => [entry.link.join('/'), entry] as const))(
    '%s is complete',
    (_, entry) => {
      const { question, section } = entry;
      expect(question.title).toBeTruthy();
      expect(question.question).toBeTruthy();
      expect(question.hint).toBeTruthy();
      expect(question.answer.length).toBeGreaterThan(0);
      expect(question.code.trim()).toBe(question.code);
      if (!section.practice) {
        expect(
          question.code.split('\n').length,
          'code samples have at most 10 lines',
        ).toBeLessThanOrEqual(10);
      }
    },
  );
});
