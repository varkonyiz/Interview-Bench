import { Question } from '../../../core/question';

export default {
  slug: 'strings',
  title: 'Strings',
  kind: 'csharp',
  question: 'What does line 3 print, and why? What does `==` compare for strings?',
  code: `string name = "anna";
name.ToUpper();
Console.WriteLine(name);

string upper = name.ToUpper();
string other = "AN" + "na".ToUpper();
Console.WriteLine(upper == other);
Console.WriteLine($"{upper} has {upper.Length} letters");`,
  hint: 'A string can never be changed. What does `ToUpper()` do instead?',
  answer: [
    'Prints `anna`, `True`, `ANNA has 4 letters`.',
    'Strings are immutable: `ToUpper()` returns a new string. Line 2 throws the result away.',
    '`==` compares the text of strings, although `string` is a reference type.',
    '`$"..."` is string interpolation: expressions in `{ }` are put into the text.',
    'Follow-up: why use `StringBuilder` when building a long text in a loop?',
  ],
} satisfies Question;
