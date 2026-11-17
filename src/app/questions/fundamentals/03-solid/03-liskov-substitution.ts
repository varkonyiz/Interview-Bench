import { Question } from '../../../core/question';

export default {
  slug: 'liskov-substitution',
  title: 'L: Liskov substitution',
  kind: 'ts',
  question: '`migrate` works with any `Bird`. What happens here, and which class breaks the rule?',
  code: `class Bird { fly() { return 'flying'; } }
class Sparrow extends Bird {}
class Penguin extends Bird {
  fly(): string { throw new Error('Penguins cannot fly'); }
}
function migrate(birds: Bird[]) {
  return birds.map((bird) => bird.fly());
}
console.log(migrate([new Sparrow(), new Penguin()]));`,
  hint: 'A subclass must be usable everywhere its parent is expected.',
  answer: [
    'It throws `Penguins cannot fly`. TypeScript is happy, the program is not.',
    'Liskov substitution: code that works with the parent must work with every subclass.',
    '`Penguin` breaks the promise "a bird can fly". The inheritance is wrong, not `migrate`.',
    'Fix: not every bird flies. Use `Bird` plus a separate `FlyingBird`, or an interface `CanFly`.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `Console.WriteLine(string.Join(", ", Migrate([new Sparrow(), new Penguin()])));

List<string> Migrate(Bird[] birds) => birds.Select(bird => bird.Fly()).ToList();

class Bird { public virtual string Fly() => "flying"; }
class Sparrow : Bird { }
class Penguin : Bird
{
    public override string Fly() => throw new NotSupportedException("Penguins cannot fly");
}`,
      question:
        '`Migrate` works with any `Bird`. What happens here, and which class breaks the rule?',
      answer: [
        'It throws a `NotSupportedException`. The compiler is happy, the program is not.',
        'Liskov substitution: code that works with the parent must work with every subclass.',
        '`Penguin` breaks the promise "a bird can fly". The inheritance is wrong, not `Migrate`.',
        'Fix: not every bird flies. Use `Bird` plus a separate `FlyingBird`, or an interface `ICanFly`.',
      ],
    },
  ],
} satisfies Question;
