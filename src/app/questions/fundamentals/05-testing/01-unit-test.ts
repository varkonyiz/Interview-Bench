import { Question } from '../../../core/question';

export default {
  slug: 'unit-test',
  title: 'A unit test',
  kind: 'ts',
  question: 'Both tests pass. Is the function correct? Uncomment the last line and run again.',
  code: `const check = (name: string, ok: boolean) => console.log(ok ? '✅' : '❌', name);

function isAdult(age: number) { return age > 18; }

check('a 30 year old is an adult', isAdult(30) === true);
check('a 10 year old is not an adult', isAdult(10) === false);
// check('an 18 year old is an adult', isAdult(18) === true);`,
  hint: 'Which value is the most interesting one for this function?',
  answer: [
    'A unit test checks one small piece of code, automatically, in milliseconds.',
    'Passing tests only prove what they check. The third test finds the bug: it must be `>=`.',
    'Test the boundaries: 17, 18, 19 tell more than 10 and 30.',
    'A good test has three steps: arrange (prepare), act (call), assert (check). Its name says what is expected.',
    'Real projects use a test framework such as Vitest, Jest or xUnit instead of our small check helper.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `void Check(string name, bool ok) => Console.WriteLine((ok ? "✅ " : "❌ ") + name);

bool IsAdult(int age) => age > 18;

Check("a 30 year old is an adult", IsAdult(30) == true);
Check("a 10 year old is not an adult", IsAdult(10) == false);
// Check("an 18 year old is an adult", IsAdult(18) == true);`,
    },
  ],
} satisfies Question;
