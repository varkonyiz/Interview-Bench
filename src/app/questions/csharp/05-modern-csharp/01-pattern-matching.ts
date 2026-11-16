import { Question } from '../../../core/question';

export default {
  slug: 'pattern-matching',
  title: 'Pattern matching',
  kind: 'csharp',
  question:
    'What does each line of the `switch` check? What is printed? Does the order of the lines matter?',
  code: `string Describe(object value) => value switch
{
    int n when n < 0 => "negative number",
    int => "number",
    string { Length: 0 } => "empty text",
    string s => "text " + s,
    _ => "something else",
};
Console.WriteLine($"{Describe(-5)} | {Describe(7)} | {Describe("")} | {Describe("hi")} | {Describe(2.5)}");`,
  hint: 'The first line that matches wins.',
  answer: [
    'Prints `negative number | number | empty text | text hi | something else`.',
    'A switch expression returns the value of the first matching line.',
    'Patterns can check the type (`int`), add a condition (`when`), look at properties (`{ Length: 0 }`).',
    '`_` matches everything else. Order matters: swap lines 3 and 4 and the compiler reports unreachable code.',
  ],
} satisfies Question;
