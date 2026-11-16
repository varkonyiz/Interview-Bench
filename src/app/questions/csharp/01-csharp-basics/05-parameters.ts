import { Question } from '../../../core/question';

export default {
  slug: 'parameters',
  title: 'Method parameters: ref and out',
  kind: 'csharp',
  question: 'Which of the two methods changes `value`? What does `TryParse` give back, and how?',
  code: `void AddOne(int number) { number++; }
void AddOneRef(ref int number) { number++; }

int value = 5;
AddOne(value);
Console.WriteLine(value);
AddOneRef(ref value);
Console.WriteLine(value);
bool ok = int.TryParse("12a", out int parsed);
Console.WriteLine($"{ok} {parsed}");`,
  hint: 'By default a method gets a copy of the value.',
  answer: [
    'Prints `5`, `6`, `False 0`.',
    'Parameters are passed by value: `AddOne` changes its own copy.',
    '`ref` passes the variable itself, so the method can change it. The caller must write `ref` too.',
    '`out` is a second result. `TryParse` returns success as `bool` and the number through `out`.',
    'Follow-up: what if we pass a `List<int>` without `ref` and the method calls `Add`?',
  ],
} satisfies Question;
