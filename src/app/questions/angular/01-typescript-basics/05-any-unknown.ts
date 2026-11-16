import { Question } from '../../../core/question';

export default {
  slug: 'any-unknown',
  title: 'any and unknown',
  kind: 'ts',
  question:
    'Both variables hold the same string. Which line has a type error? Does the code still run?',
  code: `const a: any = 'hello';
const b: unknown = 'hello';

console.log(a.length);
console.log(b.length);
console.log(a.foo.bar);`,
  hint: 'One of the two types switches type checking off.',
  answer: [
    "Line 5 is a type error: we must check an `unknown` value before using it, e.g. `typeof b === 'string'`.",
    '`any` switches type checking off. Line 6 has no type error, but it crashes at runtime.',
    'The code runs anyway: types are removed during compilation, they do not exist at runtime.',
    'Prefer `unknown` for values we do not know yet (JSON, caught errors). Avoid `any`.',
  ],
} satisfies Question;
