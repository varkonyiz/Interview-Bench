import { Question } from '../../../core/question';

export default {
  slug: 'inheritance-and-polymorphism',
  title: 'Inheritance and polymorphism',
  kind: 'ts',
  question:
    'The loop calls `describe()` on every shape. Which `area()` runs? What happens when you uncomment the last line?',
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
} satisfies Question;
