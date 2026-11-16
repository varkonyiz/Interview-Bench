import { Question } from '../../../core/question';

export default {
  slug: 'generics',
  title: 'Generics',
  kind: 'ts',
  question:
    'What is `T` here? Which types do `n` and `s` have, and why do we need `?.` on the last line?',
  code: `function first<T>(items: T[]): T | undefined {
  return items[0];
}

const n = first([1, 2, 3]);
const s = first(['a', 'b']);
console.log(n, s?.toUpperCase());`,
  hint: 'What would we lose if the function used `any[]` instead of `T[]`?',
  answer: [
    '`T` is a type parameter: a placeholder that is filled in for each call.',
    '`n` is `number | undefined` and `s` is `string | undefined`. TypeScript infers `T` from the argument.',
    'The array may be empty, so the result may be `undefined`. That is why `?.` is needed.',
    'Prints `1 A`. We know generics from `Array<T>`, `Promise<T>`, `Observable<T>` and `signal<T>()`.',
  ],
} satisfies Question;
