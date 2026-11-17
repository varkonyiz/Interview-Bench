import { languagesOf, versionOf } from './language';
import { Question } from './question';

const question: Question = {
  slug: 'q',
  title: 'Q',
  kind: 'ts',
  question: 'What happens?',
  code: 'console.log(1);',
  hint: 'Look closely.',
  answer: ['It prints 1.'],
  solution: 'ts solution',
  alternatives: [
    { kind: 'csharp', code: 'Console.WriteLine(1);', answer: ['It prints 1, in C#.'] },
  ],
};

describe('language versions', () => {
  it('lists the main language first', () => {
    expect(languagesOf(question)).toEqual(['ts', 'csharp']);
    expect(languagesOf({ ...question, alternatives: undefined })).toEqual(['ts']);
  });

  it('uses the alternative, and falls back to the main texts it does not change', () => {
    const version = versionOf(question, 'csharp');
    expect(version.kind).toBe('csharp');
    expect(version.code).toBe('Console.WriteLine(1);');
    expect(version.answer).toEqual(['It prints 1, in C#.']);
    expect(version.question).toBe('What happens?');
    expect(version.hint).toBe('Look closely.');
  });

  it('never shows a solution written in another language', () => {
    expect(versionOf(question, 'csharp').solution).toBeUndefined();
    expect(versionOf(question, 'ts').solution).toBe('ts solution');
  });

  it('shows the main version when the language is not available', () => {
    expect(versionOf(question, 'angular')).toBe(question);
    expect(versionOf(question, null)).toBe(question);
  });
});
