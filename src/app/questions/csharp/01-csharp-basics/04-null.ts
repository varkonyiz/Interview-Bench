import { Question } from '../../../core/question';

export default {
  slug: 'null',
  title: 'null and nullable types',
  kind: 'csharp',
  question:
    'What do `?`, `?.` and `??` mean here? What does the compiler say, and what happens on the last line?',
  code: `string? nickname = null;
int? age = null;

Console.WriteLine(nickname?.Length ?? 0);
Console.WriteLine(age.HasValue);
Console.WriteLine(nickname ?? "no nickname");
Console.WriteLine(nickname.Length);`,
  hint: 'The compiler warns, but a warning does not stop the program.',
  answer: [
    '`string?` says: this may be `null`. `int?` is a nullable value type, with `HasValue` and `Value`.',
    '`?.` stops and gives `null` when the left side is `null`. `??` gives a fallback for `null`.',
    'Prints `0`, `False`, `no nickname`. Then the last line throws a `NullReferenceException`.',
    'The compiler warned about exactly this line (CS8602). Take nullable warnings seriously.',
  ],
} satisfies Question;
