import { Question } from '../../../core/question';

export default {
  slug: 'class-and-object',
  title: 'Class and object',
  kind: 'ts',
  question:
    'What is the difference between a class and an object? How many of each do you see here?',
  code: `class Dog {
  constructor(public name: string) {}
  bark() { return this.name + ' says woof'; }
}
const rex = new Dog('Rex');
const bella = new Dog('Bella');

console.log(rex.bark(), '|', bella.bark());
console.log(rex === bella, rex instanceof Dog);`,
  hint: 'One is the blueprint, the other is a thing built from it.',
  answer: [
    'A class is a blueprint: it describes data and behaviour. An object is one instance, created with `new`.',
    'One class, two objects. Each object has its own data (`name`) and shares the behaviour (`bark`).',
    'Prints `Rex says woof | Bella says woof` and `false true`.',
    'Two objects of the same class are still two different things, like two houses from one plan.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `var rex = new Dog("Rex");
var bella = new Dog("Bella");
Console.WriteLine($"{rex.Bark()} | {bella.Bark()}");
Console.WriteLine($"{rex == bella} {rex is Dog}");

class Dog(string name)
{
    public string Name { get; } = name;
    public string Bark() => Name + " says woof";
}`,
      answer: [
        'A class is a blueprint: it describes data and behaviour. An object is one instance, created with `new`.',
        'One class, two objects. Each object has its own data (`Name`) and shares the behaviour (`Bark`).',
        'Prints `Rex says woof | Bella says woof` and `False True`.',
        'Two objects of the same class are still two different things, like two houses from one plan.',
      ],
    },
  ],
} satisfies Question;
