import { Question } from '../../../core/question';

export default {
  slug: 'interface-segregation',
  title: 'I: interface segregation',
  kind: 'ts',
  question: 'What is wrong with the `Robot` class? How would you change the interface?',
  code: `interface Staff { work(): string; eat(): string; }

class Human implements Staff { work() { return 'working'; } eat() { return 'eating'; } }
class Robot implements Staff {
  work() { return 'working'; }
  eat(): string { throw new Error('Robots do not eat'); }
}
console.log(new Human().work());
// console.log(new Robot().eat());`,
  hint: 'The robot is forced to promise something it cannot do.',
  answer: [
    '`Robot` must implement `eat()` only because the interface is too big.',
    'Interface segregation: many small interfaces are better than one large one.',
    'Fix: `Workable { work() }` and `Eatable { eat() }`. `Human` implements both, `Robot` only one.',
    'Sign of the problem: methods that throw "not supported" or are left empty.',
    'Try it: uncomment the commented line and run.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `Console.WriteLine(new Human().Work());
// Console.WriteLine(new Robot().Eat());

interface IStaff { string Work(); string Eat(); }
class Human : IStaff { public string Work() => "working"; public string Eat() => "eating"; }
class Robot : IStaff
{
    public string Work() => "working";
    public string Eat() => throw new NotSupportedException("Robots do not eat");
}`,
      answer: [
        '`Robot` must implement `Eat()` only because the interface is too big.',
        'Interface segregation: many small interfaces are better than one large one.',
        'Fix: `IWorkable { string Work(); }` and `IEatable { string Eat(); }`. `Human` implements both, `Robot` only one.',
        'Sign of the problem: methods that throw `NotSupportedException` or are left empty.',
        'Try it: uncomment the commented line and run.',
      ],
    },
  ],
} satisfies Question;
