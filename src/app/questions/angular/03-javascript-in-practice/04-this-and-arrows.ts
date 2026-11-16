import { Question } from '../../../core/question';

export default {
  slug: 'this-and-arrows',
  title: 'this and arrow functions',
  kind: 'ts',
  level: 'junior',
  question: 'We take both functions out of the object and call them. What happens?',
  code: `class Timer {
  seconds = 0;
  tick() { this.seconds++; }
  tickArrow = () => { this.seconds++; };
}
const timer = new Timer();
const { tick, tickArrow } = timer;
tickArrow();
console.log(timer.seconds);
tick();`,
  hint: 'In a normal method, `this` is decided when the function is called.',
  answer: [
    'Prints `1`, then `tick()` throws a `TypeError`: `this` is `undefined`.',
    'A method gets `this` from the object before the dot. Called alone, there is no object.',
    'An arrow function has no own `this`. It keeps the one from where it was created.',
    'Typical place for this bug: passing a method as a callback, e.g. `setTimeout(this.tick, 1000)`.',
  ],
} satisfies Question;
