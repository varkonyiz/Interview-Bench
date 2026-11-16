import { Question } from '../../../core/question';

export default {
  slug: 'let-const',
  title: 'let and const',
  kind: 'ts',
  question: 'What does this print? What happens when you uncomment the two lines?',
  code: `const user = { name: 'Anna' };
user.name = 'Ben';
console.log(user.name);

let count = 1;
// user = { name: 'Chris' };
// count = 'two';
console.log(count);`,
  hint: '`const` protects the variable, not the object it points to.',
  answer: [
    'Prints `Ben` and `1`. `const` only forbids assigning the variable again; the object can still change.',
    'Line 6 is an error: you cannot assign to a `const`. This one also fails at runtime.',
    'Line 7 is a type error: `count` was inferred as `number`. JavaScript would still run it.',
    'Rule of thumb: use `const` by default, `let` when you must reassign, never `var`.',
  ],
} satisfies Question;
