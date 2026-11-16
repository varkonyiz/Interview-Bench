import { Question } from '../../../core/question';

export default {
  slug: 'closures',
  title: 'Closures',
  kind: 'ts',
  question: 'What is printed? Where does `count` live after `createCounter()` has returned?',
  code: `function createCounter() {
  let count = 0;
  return () => ++count;
}

const a = createCounter();
const b = createCounter();
a();
a();
console.log(a(), b());`,
  hint: 'Each call of `createCounter` creates a new `count`.',
  answer: [
    'Prints `3 1`.',
    'The returned function keeps access to the variables of the place where it was created. This is a closure.',
    '`a` and `b` each have their own `count`. Nothing else can reach it, so it is private state.',
  ],
} satisfies Question;
