import { Question } from '../../../core/question';

export default {
  slug: 'records',
  title: 'Records and equality',
  kind: 'csharp',
  question: 'Two objects with the same data: are they equal? What does `with` do?',
  code: `var a = new Point(1, 2);
var b = new Point(1, 2);
var c = a with { Y = 5 };
Console.WriteLine(a == b);
Console.WriteLine(new Box(1) == new Box(1));
Console.WriteLine(c);

record Point(int X, int Y);
class Box(int size) { public int Size => size; }`,
  hint: 'A record compares its data. What does a class compare?',
  answer: [
    'Prints `True`, `False`, `Point { X = 1, Y = 5 }`.',
    'Records have value equality: equal data means equal. Classes compare references: two objects are never equal.',
    'Records are immutable by default. `with` makes a copy with some properties changed.',
    'A record also gets a readable `ToString()` for free.',
    'Typical use: DTOs, API models, anything that is "just data".',
  ],
} satisfies Question;
