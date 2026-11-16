import { Question } from '../../../core/question';

export default {
  slug: 'word-count',
  title: 'Count the words',
  kind: 'ts',
  question:
    'Implement `countWords`: it returns how often each word occurs. Ignore upper and lower case.',
  code: `function countWords(text: string): Record<string, number> {
  // TODO
  return {};
}

console.log(countWords('the cat and The dog and the bird'));
// expected: { the: 3, cat: 1, and: 2, dog: 1, bird: 1 }`,
  hint: "Start with `text.toLowerCase().split(' ')`, then loop or use `reduce`.",
  answer: [
    'Watch for: does the candidate start simple, run often, and read the output?',
    'Follow-ups: what about double spaces or punctuation? How to get the most frequent word?',
  ],
  solution: `function countWords(text: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const word of text.toLowerCase().split(' ')) {
    counts[word] = (counts[word] ?? 0) + 1;
  }
  return counts;
}`,
} satisfies Question;
