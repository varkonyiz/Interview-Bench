import { Question } from '../../../core/question';

export default {
  slug: 'effect',
  title: 'effect',
  kind: 'angular',
  question: 'When does the effect run? How many lines appear in the console after one click?',
  code: `@Component({ template: \`<button (click)="addTwo()">+2</button> {{ count() }}\` })
class App {
  count = signal(0);
  constructor() {
    effect(() => console.log('count is', this.count()));
  }
  addTwo() { this.count.update((c) => c + 1); this.count.update((c) => c + 1); }
}`,
  hint: 'Effects do not run in the middle of your code.',
  answer: [
    'An effect runs once at the start, and again when a signal it reads has changed.',
    'One click prints one line: `count is 2`. Effects run later, so they only see the final value.',
    'Use effects for side effects: logging, `localStorage`, third-party libraries.',
    'Do not use an effect to copy one signal into another. That is a job for `computed`.',
  ],
} satisfies Question;
