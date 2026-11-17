import { Question } from '../../../core/question';

export default {
  slug: 'tdd',
  title: 'TDD: test-driven development',
  kind: 'ts',
  question: 'What are the three steps of TDD? Run the code, then make the test pass.',
  code: `const check = (name: string, ok: boolean) => console.log(ok ? '✅' : '❌', name);

// 1. Red: write the test first. Run it: it fails.
check('"Hello World" becomes "hello-world"', slugify('Hello World') === 'hello-world');

// 2. Green: write the simplest code that passes.
function slugify(text: string): string {
  return text;
}
// 3. Refactor: clean up. The test tells you if you break something.`,
  hint: 'Red, green, refactor.',
  answer: [
    'Red: write a failing test. Green: make it pass with simple code. Refactor: improve the code, tests stay green.',
    'Then repeat with the next small test, e.g. several spaces or special characters.',
    'Benefits: we think about the wanted behaviour first, and every line of code is covered by a test.',
    "Solution here: `return text.toLowerCase().replace(' ', '-');`",
    'Follow-up: when is TDD hard or not worth it? (UI layout, quick experiments)',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `void Check(string name, bool ok) => Console.WriteLine((ok ? "✅ " : "❌ ") + name);

// 1. Red: write the test first. Run it: it fails.
Check("\\"Hello World\\" becomes \\"hello-world\\"", Slugify("Hello World") == "hello-world");

// 2. Green: write the simplest code that passes.
string Slugify(string text) => text;

// 3. Refactor: clean up. The test tells you if you break something.`,
      answer: [
        'Red: write a failing test. Green: make it pass with simple code. Refactor: improve the code, tests stay green.',
        'Then repeat with the next small test, e.g. several spaces or special characters.',
        'Benefits: we think about the wanted behaviour first, and every line of code is covered by a test.',
        "Solution here: `string Slugify(string text) => text.ToLower().Replace(' ', '-');`",
        'Follow-up: when is TDD hard or not worth it? (UI layout, quick experiments)',
      ],
    },
  ],
} satisfies Question;
