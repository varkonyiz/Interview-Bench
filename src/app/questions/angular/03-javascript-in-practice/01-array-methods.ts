import { Question } from '../../../core/question';

export default {
  slug: 'array-methods',
  title: 'Array methods',
  kind: 'ts',
  question: 'What does each step do? What is printed, and is `prices` changed?',
  code: `const prices = [5, 12, 8, 30];

const total = prices
  .filter((price) => price > 6)
  .map((price) => price * 2)
  .reduce((sum, price) => sum + price, 0);

console.log(total, prices);`,
  hint: 'Write down the array after each step.',
  answer: [
    '`filter` keeps `[12, 8, 30]`, `map` doubles to `[24, 16, 60]`, `reduce` sums up to `100`.',
    '`prices` is unchanged: these methods return new arrays.',
    'Follow-up: which methods change the array? (`push`, `sort`, `splice`, `reverse`)',
  ],
} satisfies Question;
