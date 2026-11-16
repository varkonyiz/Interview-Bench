import { Question } from '../../../core/question';

export default {
  slug: 'reference-and-copy',
  title: 'References and copies',
  kind: 'ts',
  question: 'We change the copy. What happens to the original?',
  code: `const original = { name: 'Anna', tags: ['admin'] };
const copy = { ...original };

copy.name = 'Ben';
copy.tags.push('editor');

console.log(original.name, original.tags);
console.log(original === copy, original.tags === copy.tags);`,
  hint: 'The spread operator copies only one level.',
  answer: [
    "Prints `Anna ['admin', 'editor']` and `false true`.",
    'Spread makes a shallow copy: a new object, but `tags` still points to the same array.',
    'Fix: `{ ...original, tags: [...original.tags] }`, or `structuredClone(original)` for a deep copy.',
    'This matters in Angular: signals and `OnPush` detect a change by comparing references.',
  ],
} satisfies Question;
