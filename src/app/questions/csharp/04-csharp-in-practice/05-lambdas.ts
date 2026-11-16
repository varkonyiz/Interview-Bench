import { Question } from '../../../core/question';

export default {
  slug: 'lambdas',
  title: 'Lambdas, Func and Action',
  kind: 'csharp',
  question: 'What is stored in `twice`, `add` and `log`? What does each line print?',
  code: `Func<int, int> twice = x => x * 2;
Func<int, int, int> add = (a, b) => a + b;
Action<string> log = message => Console.WriteLine("LOG " + message);

int ApplyTwice(Func<int, int> function, int value) => function(function(value));

log(twice(4).ToString());
log(add(1, 2).ToString());
log(ApplyTwice(twice, 3).ToString());`,
  hint: 'A function can be a value: stored in a variable and passed to a method.',
  answer: [
    'Prints `LOG 8`, `LOG 3`, `LOG 12`.',
    '`Func<int, int>` is a function from `int` to `int`. The last type is the return type.',
    '`Action<string>` is a function that returns nothing.',
    '`ApplyTwice` gets a function as a parameter. LINQ works the same way: `Where(x => x > 1)`.',
  ],
} satisfies Question;
