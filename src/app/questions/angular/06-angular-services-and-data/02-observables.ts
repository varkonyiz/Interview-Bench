import { Question } from '../../../core/question';

export default {
  slug: 'observables',
  title: 'Observables (RxJS)',
  kind: 'angular',
  question:
    'What is printed, and in which order? What happens when you remove the `subscribe` line?',
  code: `const numbers$ = of(1, 2, 3, 4).pipe(
  filter((n) => n % 2 === 0),
  map((n) => n * 10),
  tap((n) => console.log('value', n)),
);

console.log('before');
numbers$.subscribe();
console.log('after');`,
  hint: 'An observable is lazy.',
  answer: [
    'Prints `before`, `value 20`, `value 40`, `after`.',
    'An observable is a stream of values over time. Operators in `pipe()` transform the stream.',
    'It is lazy: nothing happens until somebody subscribes. Without line 8 only `before` and `after` appear.',
    'Compared to a promise: many values instead of one, lazy, and it can be cancelled.',
  ],
} satisfies Question;
