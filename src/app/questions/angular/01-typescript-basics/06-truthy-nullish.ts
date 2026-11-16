import { Question } from '../../../core/question';

export default {
  slug: 'truthy-nullish',
  title: 'Truthy, falsy and equality',
  kind: 'ts',
  question: 'What does each line print? When does `||` give a different result than `??`?',
  code: `const count: number = 0;
const name: string = '';

console.log(count || 10);
console.log(count ?? 10);
console.log(name || 'guest');
console.log(Boolean([]), Boolean({}), Boolean(null));
console.log(1 == ('1' as unknown), 1 === ('1' as unknown));`,
  hint: "The falsy values are: `false`, `0`, `''`, `null`, `undefined` and `NaN`.",
  answer: [
    'Prints `10`, `0`, `guest`, `true true false`, `true false`.',
    "`||` falls back on every falsy value, `??` only on `null` and `undefined`. Use `??` when `0` or `''` are valid values.",
    'Empty arrays and objects are truthy.',
    '`==` converts the types before comparing, `===` does not. Always use `===`.',
  ],
} satisfies Question;
