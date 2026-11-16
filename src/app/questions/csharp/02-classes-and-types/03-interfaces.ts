import { Question } from '../../../core/question';

export default {
  slug: 'interfaces',
  title: 'Interfaces',
  kind: 'csharp',
  question: 'What does the interface promise? Why can one loop handle circles and squares?',
  code: `IShape[] shapes = [new Circle(1), new Square(2)];
foreach (var shape in shapes)
    Console.WriteLine($"{shape.GetType().Name}: {shape.Area():F2}");

interface IShape { double Area(); }
class Circle(double radius) : IShape { public double Area() => Math.PI * radius * radius; }
class Square(double side) : IShape { public double Area() => side * side; }`,
  hint: 'The loop only knows `IShape`. It does not care which class is behind it.',
  answer: [
    'Prints `Circle: 3.14` and `Square: 4.00`.',
    'An interface is a contract: every `IShape` has an `Area()` method. It has no data and no constructor.',
    'Code that depends on the interface works with every class that implements it, also future ones.',
    'A class can implement many interfaces, but inherit from only one class.',
    'Follow-up: when would you use an abstract class instead?',
  ],
} satisfies Question;
