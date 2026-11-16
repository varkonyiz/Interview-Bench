import { Question } from '../../../core/question';

export default {
  slug: 'variables-and-types',
  title: 'Variables and types',
  kind: 'csharp',
  question:
    'Which type does each variable have? What is printed, and what happens when you uncomment line 5?',
  code: `var count = 7;
var half = count / 2;
double exact = count / 2.0;
var text = "Total: " + count;
// count = "seven";
Console.WriteLine(half);
Console.WriteLine(exact);
Console.WriteLine(text.GetType().Name);`,
  hint: '`var` does not mean "any type". The compiler picks the type from the value.',
  answer: [
    '`var` lets the compiler infer the type: `count` is an `int` and stays an `int`. C# is statically typed.',
    'Prints `3`, `3.5`, `String`. Dividing two `int` values gives an `int`: the decimals are cut off.',
    'Line 5 is a compile error: a `string` cannot be assigned to an `int`. The program does not start.',
    'In `"Total: " + count` the number is converted to text automatically.',
  ],
} satisfies Question;
