import { Question } from '../../../core/question';

export default {
  slug: 'change-while-looping',
  title: 'Changing a list in a loop',
  kind: 'csharp',
  question: 'We want to remove the even numbers. What happens? How would you fix it?',
  code: `var numbers = new List<int> { 1, 2, 3, 4 };

foreach (var number in numbers)
{
    if (number % 2 == 0) numbers.Remove(number);
}

Console.WriteLine(string.Join(", ", numbers));`,
  hint: 'Read the exception message. What does `foreach` not allow?',
  answer: [
    'Throws an `InvalidOperationException`: the collection was modified during the loop.',
    'Fix 1: `numbers.RemoveAll(n => n % 2 == 0);`',
    'Fix 2: build a new list with `numbers.Where(n => n % 2 != 0).ToList()`.',
    'Fix 3: loop backwards with `for` and `RemoveAt`.',
    'Watch for: does the candidate read the error message?',
  ],
} satisfies Question;
