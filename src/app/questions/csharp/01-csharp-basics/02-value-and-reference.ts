import { Question } from '../../../core/question';

export default {
  slug: 'value-and-reference',
  title: 'Value types and reference types',
  kind: 'csharp',
  question: 'We copy a number and an array, then change the copies. What happens to the originals?',
  code: `int a = 1;
int b = a;
b++;

int[] first = [1, 2, 3];
int[] second = first;
second[0] = 99;

Console.WriteLine($"{a} {b}");
Console.WriteLine($"{first[0]} {second[0]}");`,
  hint: 'What exactly is stored in the variable `second`: the numbers, or where to find them?',
  answer: [
    'Prints `1 2` and `99 99`.',
    '`int` is a value type: assigning copies the value. `a` and `b` are independent.',
    'An array is a reference type: assigning copies the reference. Both variables point to the same array.',
    'Value types: `int`, `double`, `bool`, `struct`, `enum`. Reference types: `class`, arrays, `string`.',
  ],
} satisfies Question;
