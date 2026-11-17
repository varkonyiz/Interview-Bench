import { Question } from '../../../core/question';

export default {
  slug: 'inheritance-and-polymorphism',
  title: 'Inheritance and polymorphism',
  kind: 'ts',
  question:
    'The loop calls `describe()` on every shape. Which `area()` runs? What happens when you uncomment the commented line?',
  code: `abstract class Shape {
  abstract area(): number;
  describe() { return this.constructor.name + ' with area ' + this.area(); }
}
class Square extends Shape { constructor(private side: number) { super(); } area() { return this.side ** 2; } }
class Rect extends Shape { constructor(private w: number, private h: number) { super(); } area() { return this.w * this.h; } }

const shapes: Shape[] = [new Square(2), new Rect(2, 3)];
shapes.forEach((shape) => console.log(shape.describe()));
// new Shape();`,
  hint: 'The loop does not know which kind of shape it holds.',
  answer: [
    'Inheritance: `Square` and `Rect` get `describe()` from `Shape` and add their own `area()`.',
    'Polymorphism: the same call `shape.area()` runs different code, depending on the real object.',
    'Prints `Square with area 4` and `Rect with area 6`.',
    'An abstract class is unfinished: it cannot be created with `new`, only its subclasses can.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `Shape[] shapes = [new Square(2), new Rect(2, 3)];
foreach (var shape in shapes) Console.WriteLine(shape.Describe());
// new Shape();

abstract class Shape {
    public abstract double Area();
    public string Describe() => $"{GetType().Name} with area {Area()}";
}
class Square(double side) : Shape { public override double Area() => side * side; }
class Rect(double w, double h) : Shape { public override double Area() => w * h; }`,
      question:
        'The loop calls `Describe()` on every shape. Which `Area()` runs? What happens when you uncomment the commented line?',
      answer: [
        'Inheritance: `Square` and `Rect` get `Describe()` from `Shape` and add their own `Area()`.',
        'Polymorphism: the same call `shape.Area()` runs different code, depending on the real object. The base method is `abstract` (or `virtual`), the subclass writes `override`.',
        'Prints `Square with area 4` and `Rect with area 6`.',
        'An abstract class is unfinished: it cannot be created with `new`, only its subclasses can. The commented line is a compile error.',
      ],
    },
  ],
} satisfies Question;
