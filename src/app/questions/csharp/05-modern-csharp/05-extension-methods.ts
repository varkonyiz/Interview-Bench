import { Question } from '../../../core/question';

export default {
  slug: 'extension-methods',
  title: 'Extension methods',
  kind: 'csharp',
  question: '`string` and `int` have no `Capitalize` or `IsEven` method. Why does this compile?',
  code: `Console.WriteLine("hello world".Capitalize());
Console.WriteLine(5.IsEven());

static class Extensions
{
    public static string Capitalize(this string text) => char.ToUpper(text[0]) + text[1..];
    public static bool IsEven(this int number) => number % 2 == 0;
}`,
  hint: 'Look at the first parameter of the two methods.',
  answer: [
    'Prints `Hello world` and `False`.',
    '`this` on the first parameter makes a static method callable like a method of that type.',
    'The type itself is not changed. The compiler rewrites the call to `Extensions.Capitalize("hello world")`.',
    'All of LINQ is built this way: `Where` and `Select` are extension methods on `IEnumerable<T>`.',
    'C# 14 adds `extension` blocks, which also allow extension properties.',
  ],
} satisfies Question;
