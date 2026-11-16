import { Question } from '../../../core/question';

export default {
  slug: 'struct-and-class',
  title: 'struct and class',
  kind: 'csharp',
  level: 'junior',
  question: 'The two types look the same. What is printed, and why is it different?',
  code: `var s1 = new PointStruct { X = 1 };
var s2 = s1;
s2.X = 2;
var c1 = new PointClass { X = 1 };
var c2 = c1;
c2.X = 2;
Console.WriteLine($"{s1.X} {c1.X}");

struct PointStruct { public int X; }
class PointClass { public int X; }`,
  hint: 'One of them is a value type.',
  answer: [
    'Prints `1 2`.',
    'A `struct` is a value type: `s2 = s1` copies the whole value.',
    'A `class` is a reference type: `c2 = c1` copies the reference, both variables share one object.',
    'Use a `struct` only for small, immutable values such as a point, a date or money. The default is `class`.',
  ],
} satisfies Question;
