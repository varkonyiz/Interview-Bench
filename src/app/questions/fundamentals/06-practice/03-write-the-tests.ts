import { Question } from '../../../core/question';

export default {
  slug: 'write-the-tests',
  title: 'Write the tests',
  kind: 'ts',
  question:
    'This function has at least two bugs. Write tests with the check helper until you find them, then fix the function.',
  code: `const check = (name: string, ok: boolean) => console.log(ok ? '✅' : '❌', name);

/** Returns the price after the discount. \`percent\` is between 0 and 100. */
function discounted(price: number, percent: number): number {
  if (percent > 100) return price;
  return price - price * (percent / 10);
}

check('no discount', discounted(200, 0) === 200);
// TODO: more tests`,
  hint: 'Try a normal value like 10 %, then the boundaries: 100 %, more than 100, less than 0.',
  answer: [
    'Bug 1: `percent / 10` must be `percent / 100`. A test with 10 % finds it.',
    'Bug 2: invalid percentages are not rejected: above 100 returns the full price silently, below 0 raises the price.',
    'Watch for: test names that describe behaviour, and testing boundaries without being told.',
    'Follow-up: should invalid input throw, or be limited to 0..100? Who decides?',
  ],
  solution: `function discounted(price: number, percent: number): number {
  if (percent < 0 || percent > 100) throw new Error('Percent must be between 0 and 100');
  return price - price * (percent / 100);
}

check('10 % off 200 is 180', discounted(200, 10) === 180);
check('100 % off is free', discounted(200, 100) === 0);`,
  alternatives: [
    {
      kind: 'csharp',
      code: `void Check(string name, bool ok) => Console.WriteLine((ok ? "✅ " : "❌ ") + name);

// Returns the price after the discount. percent is between 0 and 100.
double Discounted(double price, double percent)
{
    if (percent > 100) return price;
    return price - price * (percent / 10);
}

Check("no discount", Discounted(200, 0) == 200);
// TODO: more tests`,
      solution: `double Discounted(double price, double percent)
{
    if (percent is < 0 or > 100) throw new ArgumentOutOfRangeException(nameof(percent), "Must be between 0 and 100");
    return price - price * (percent / 100);
}

Check("10 % off 200 is 180", Discounted(200, 10) == 180);
Check("100 % off is free", Discounted(200, 100) == 0);`,
    },
  ],
} satisfies Question;
