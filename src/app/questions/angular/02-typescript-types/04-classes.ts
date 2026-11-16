import { Question } from '../../../core/question';

export default {
  slug: 'classes',
  title: 'Classes and access modifiers',
  kind: 'ts',
  question:
    'What does line 3 declare? What is printed, and what happens when you uncomment the last line?',
  code: `class Counter {
  private count = 0;
  constructor(private readonly step: number) {}
  increment() { this.count += this.step; return this; }
  get value() { return this.count; }
}
const counter = new Counter(5).increment().increment();
console.log(counter.value);
// console.log(counter.count);`,
  hint: 'A modifier in front of a constructor parameter does two jobs.',
  answer: [
    'Line 3 is a parameter property: it declares the field `step` and assigns it in one go.',
    'Prints `10`. `increment()` returns `this`, so calls can be chained. `value` is a getter, used without `()`.',
    'The last line is a type error, but it prints `10` at runtime: `private` is only checked by TypeScript.',
    'Follow-up: `#count` is the JavaScript private field, which is private at runtime too.',
  ],
} satisfies Question;
