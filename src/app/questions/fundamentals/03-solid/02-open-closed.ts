import { Question } from '../../../core/question';

export default {
  slug: 'open-closed',
  title: 'O: open for extension, closed for modification',
  kind: 'ts',
  question:
    'We need a triangle next. Which existing code must be edited? How could a new shape be added without editing `area`?',
  code: `type Shape = { kind: 'circle'; r: number } | { kind: 'square'; side: number };

function area(shape: Shape) {
  if (shape.kind === 'circle') return Math.PI * shape.r ** 2;
  if (shape.kind === 'square') return shape.side ** 2;
  throw new Error('Unknown shape');
}
console.log(area({ kind: 'square', side: 3 }));`,
  hint: 'What if every shape knew its own area?',
  answer: [
    'Prints `9`. For a triangle we must edit the type and the `if` chain, and every other function with such a chain.',
    'Open/closed: add new behaviour by adding code, not by changing code that already works.',
    'Fix: an interface `Shape { area(): number }`. A new shape is a new class; callers of `area` stay untouched.',
    'Be pragmatic: for two or three fixed cases an `if` is fine.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `Console.WriteLine(Area(new Square(3)));

double Area(object shape) => shape switch
{
    Circle c => Math.PI * c.R * c.R,
    Square s => s.Side * s.Side,
    _ => throw new ArgumentException("Unknown shape"),
};
record Circle(double R);
record Square(double Side);`,
      question:
        'We need a triangle next. Which existing code must be edited? How could a new shape be added without editing `Area`?',
      answer: [
        'Prints `9`. For a triangle we must add a record and edit the `switch`, and every other method with such a switch.',
        'Open/closed: add new behaviour by adding code, not by changing code that already works.',
        'Fix: an interface `IShape { double Area(); }`. A new shape is a new class; callers of `Area` stay untouched.',
        'Be pragmatic: for two or three fixed cases a `switch` is fine.',
      ],
    },
  ],
} satisfies Question;
