import { Question } from '../../../core/question';

export default {
  slug: 'interface-segregation',
  title: 'I: interface segregation',
  kind: 'ts',
  level: 'junior',
  question: 'What is wrong with the `Robot` class? How would you change the interface?',
  code: `interface Staff { work(): string; eat(): string; }

class Human implements Staff {
  work() { return 'working'; }
  eat() { return 'eating'; }
}
class Robot implements Staff {
  work() { return 'working'; }
  eat(): string { throw new Error('Robots do not eat'); }
}`,
  hint: 'The robot is forced to promise something it cannot do.',
  answer: [
    '`Robot` must implement `eat()` only because the interface is too big.',
    'Interface segregation: many small interfaces are better than one large one.',
    'Fix: `Workable { work() }` and `Eatable { eat() }`. `Human` implements both, `Robot` only one.',
    'Sign of the problem: methods that throw "not supported" or are left empty.',
    'Try it: add `console.log(new Robot().eat());` and run.',
  ],
} satisfies Question;
