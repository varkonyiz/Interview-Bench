import { Question } from '../../../core/question';

export default {
  slug: 'edge-cases',
  title: 'What should we test?',
  kind: 'ts',
  question: 'Two tests pass. What does the last line print? Which other cases would you test?',
  code: `const check = (name: string, ok: boolean) => console.log(ok ? '✅' : '❌', name);

function average(numbers: number[]) {
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}
check('average of 2 and 4 is 3', average([2, 4]) === 3);
check('average of one number', average([5]) === 5);

console.log(average([]));`,
  hint: 'Think of empty, one, many, negative, very large.',
  answer: [
    'Prints `NaN`: zero divided by zero. The "happy path" tests did not find it.',
    'Test the edges: empty input, one element, negative numbers, decimals, invalid input.',
    'Then decide: what should `average([])` return? `0`, `null`, or an error? That is a question for the team.',
    'Follow-up, the test pyramid: many fast unit tests, fewer integration tests, few slow end-to-end tests.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `void Check(string name, bool ok) => Console.WriteLine((ok ? "✅ " : "❌ ") + name);

double Average(int[] numbers) => numbers.Sum() / (double)numbers.Length;

Check("average of 2 and 4 is 3", Average([2, 4]) == 3);
Check("average of one number", Average([5]) == 5);

Console.WriteLine(Average([]));`,
      answer: [
        'Prints `NaN`: zero divided by zero. The "happy path" tests did not find it.',
        'Test the edges: empty input, one element, negative numbers, decimals, invalid input.',
        "Then decide: what should `Average([])` return? `0`, `null`, or an exception? LINQ's `Average()` throws for an empty list.",
        'Follow-up, the test pyramid: many fast unit tests, fewer integration tests, few slow end-to-end tests.',
      ],
    },
  ],
} satisfies Question;
