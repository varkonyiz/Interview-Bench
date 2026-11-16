import { Question } from '../../../core/question';

export default {
  slug: 'kiss',
  title: 'KISS: keep it simple',
  kind: 'ts',
  question:
    'Three functions do the same thing. Which one do you want to find in a code review, and why?',
  code: `const isEvenClever = (n: number) => !(n & 1);

const isEvenLong = (n: number) => {
  if (n % 2 === 0) { return true; } else { return false; }
};

const isEven = (n: number) => n % 2 === 0;

console.log(isEvenClever(4), isEvenLong(4), isEven(4));`,
  hint: 'Code is read much more often than it is written.',
  answer: [
    'All print `true`. The last one is the easiest to read.',
    'The clever one needs a moment to decode. The long one says a simple thing with a lot of noise.',
    'KISS: choose the simplest solution that works. Simple code has fewer bugs and is easier to change.',
    'Follow-up: what makes code readable for you? (names, small functions, no surprises)',
  ],
} satisfies Question;
