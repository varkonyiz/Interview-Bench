import { Question } from '../../../core/question';

export default {
  slug: 'interfaces',
  title: 'Interfaces and optional properties',
  kind: 'ts',
  question: 'The code uses `?` and `??`. What does each one do, and what is printed?',
  code: `interface User {
  id: number;
  name: string;
  email?: string;
}
const user: User = { id: 1, name: 'Anna' };
console.log(user.email?.toUpperCase() ?? 'no email');
console.log(user.name.toUpperCase());`,
  hint: 'Try the same line without `?.` and read the error.',
  answer: [
    '`email?: string` is an optional property. Its type is `string | undefined`.',
    '`?.` (optional chaining) stops and gives `undefined` when the left side is `null` or `undefined`.',
    '`??` (nullish coalescing) gives the right side when the left side is `null` or `undefined`.',
    'Prints `no email` and `ANNA`.',
    'Follow-up: `interface` or `type`? Both describe object shapes; `type` can also name unions.',
  ],
} satisfies Question;
