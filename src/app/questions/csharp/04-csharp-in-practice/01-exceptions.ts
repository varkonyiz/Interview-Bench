import { Question } from '../../../core/question';

export default {
  slug: 'exceptions',
  title: 'Exceptions',
  kind: 'csharp',
  question: 'Which lines are printed, and in which order? When does `finally` run?',
  code: `int Divide(int a, int b) => a / b;

try {
    Console.WriteLine(Divide(10, 2));
    Console.WriteLine(Divide(1, 0));
    Console.WriteLine("after");
}
catch (DivideByZeroException e) { Console.WriteLine("Error: " + e.Message); }
finally { Console.WriteLine("finally"); }`,
  hint: 'An exception jumps out of the `try` block immediately.',
  answer: [
    'Prints `5`, `Error: Attempted to divide by zero.`, `finally`. The line "after" is skipped.',
    '`catch` handles the exception types it names. Other exceptions travel further up.',
    '`finally` always runs, with or without an exception: the place for clean-up.',
    'Follow-ups: why not `catch (Exception)` everywhere? What is the difference between `throw;` and `throw e;`?',
  ],
} satisfies Question;
