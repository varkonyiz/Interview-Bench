import { Question } from '../../../core/question';

export default {
  slug: 'generics',
  title: 'Generics',
  kind: 'csharp',
  question: 'What is `T`? What is printed, and what happens when you uncomment the last line?',
  code: `T FirstOr<T>(List<T> items, T fallback) => items.Count > 0 ? items[0] : fallback;

Console.WriteLine(FirstOr(new List<int> { 4, 5 }, 0));
Console.WriteLine(FirstOr(new List<string>(), "empty"));
// Console.WriteLine(FirstOr(new List<int>(), "empty"));`,
  hint: '`T` must be the same type everywhere in one call.',
  answer: [
    '`T` is a type parameter: a placeholder that is filled in for each call.',
    'Prints `4` and `empty`. The compiler infers `T` from the arguments: `int`, then `string`.',
    'The last line is a compile error: `T` cannot be `int` and `string` at the same time.',
    'One method, type-safe for every type, no casts. We know generics from `List<T>` and `Task<T>`.',
  ],
} satisfies Question;
