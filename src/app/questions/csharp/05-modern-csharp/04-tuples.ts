import { Question } from '../../../core/question';

export default {
  slug: 'tuples',
  title: 'Tuples and deconstruction',
  kind: 'csharp',
  question: 'How does the method return two values? What do lines 3 and 4 do differently?',
  code: `(int Min, int Max) MinMax(int[] numbers) => (numbers.Min(), numbers.Max());

var result = MinMax([4, 9, 2]);
var (min, max) = MinMax([10, 20]);

Console.WriteLine(result.Max);
Console.WriteLine(min + max);
Console.WriteLine(result);`,
  hint: 'A tuple is a small group of values without its own class.',
  answer: [
    'Prints `9`, `30`, `(2, 9)`.',
    'A tuple groups values without declaring a type. The elements can have names: `Min`, `Max`.',
    'Line 3 keeps the tuple. Line 4 deconstructs it into two variables.',
    'Good for private helper methods. For public APIs a `record` is clearer.',
  ],
} satisfies Question;
