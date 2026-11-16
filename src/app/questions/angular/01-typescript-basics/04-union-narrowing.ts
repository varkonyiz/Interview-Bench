import { Question } from '../../../core/question';

export default {
  slug: 'union-narrowing',
  title: 'Union types and narrowing',
  kind: 'ts',
  question:
    'Why can we call `toUpperCase()` on line 3 and `toFixed()` on line 4 without a type error?',
  code: `function format(value: string | number | null) {
  if (value === null) return 'empty';
  if (typeof value === 'string') return value.toUpperCase();
  return value.toFixed(2);
}
console.log(format('abc'), format(3.14159), format(null));`,
  hint: 'Remove line 2 and see what TypeScript says about line 4.',
  answer: [
    'TypeScript narrows the type after each check: after line 2 `null` is gone, after line 3 only `number` is left.',
    'Prints `ABC 3.14 empty`.',
    'Without the checks we get an error: `value` is possibly `null`. This is `strictNullChecks` at work.',
  ],
} satisfies Question;
