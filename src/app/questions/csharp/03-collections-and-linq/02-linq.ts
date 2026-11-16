import { Question } from '../../../core/question';

export default {
  slug: 'linq',
  title: 'LINQ',
  kind: 'csharp',
  question: 'What does each step do? What is printed?',
  code: `int[] prices = [5, 12, 8, 30];
var total = prices
    .Where(price => price > 6)
    .Select(price => price * 2)
    .Sum();
var names = new[] { "Chris", "anna", "Ben" }.OrderBy(name => name.ToLower()).ToList();

Console.WriteLine(total);
Console.WriteLine(string.Join(", ", names));`,
  hint: 'Write down the values after each step.',
  answer: [
    '`Where` keeps `12, 8, 30`, `Select` doubles them, `Sum` adds up to `100`.',
    'The second line prints `anna, Ben, Chris`. `OrderBy` returns a new sequence, the array is unchanged.',
    '`price => price > 6` is a lambda expression: a small function without a name.',
    'Also good to know: `First`, `FirstOrDefault`, `Any`, `Count`, `GroupBy`.',
  ],
} satisfies Question;
