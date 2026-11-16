import { Question } from '../../../core/question';

export default {
  slug: 'event-loop',
  title: 'The event loop',
  kind: 'ts',
  question: 'In which order are the numbers printed?',
  code: `console.log('1');

setTimeout(() => console.log('2'), 0);

Promise.resolve().then(() => console.log('3'));

console.log('4');`,
  hint: 'Synchronous code runs first. Then promise callbacks. Then timers.',
  answer: [
    'Prints `1 4 3 2`.',
    'JavaScript runs one thing at a time. Callbacks wait in a queue until the current code is done.',
    'Promise callbacks (microtasks) run before timer callbacks (tasks), even with a delay of `0`.',
  ],
} satisfies Question;
