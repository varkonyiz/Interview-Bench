import { Question } from '../../../core/question';

export default {
  slug: 'collection-expressions',
  title: 'Collection expressions, indexes and ranges',
  kind: 'csharp',
  question: 'What do `[ ]`, `..`, `^1` and `1..3` mean? What is printed?',
  code: `int[] first = [1, 2, 3];
List<int> second = [4, 5];
int[] all = [0, .. first, .. second];

Console.WriteLine(string.Join(" ", all));
Console.WriteLine(all[^1]);
Console.WriteLine(string.Join(" ", all[1..3]));`,
  hint: '`^1` counts from the end. The end of a range is not included.',
  answer: [
    'Prints `0 1 2 3 4 5`, `5`, `1 2`.',
    '`[1, 2, 3]` is a collection expression (C# 12): one syntax for arrays, lists and spans.',
    '`..` inside it spreads another collection into the new one.',
    '`^1` is the last element. `1..3` is a range: from index 1 up to, but not including, index 3.',
  ],
} satisfies Question;
