import { Question } from '../../../core/question';

export default {
  slug: 'list-and-dictionary',
  title: 'List and Dictionary',
  kind: 'csharp',
  question: 'When do we use a list, and when a dictionary? What happens on the last two lines?',
  code: `var names = new List<string> { "Anna", "Ben" };
names.Add("Chris");

var ages = new Dictionary<string, int> { ["Anna"] = 30 };
ages["Ben"] = 25;

Console.WriteLine(names.Count);
Console.WriteLine(ages.TryGetValue("Chris", out var age) ? age : -1);
Console.WriteLine(ages["Chris"]);`,
  hint: 'Reading a key that does not exist is not the same as writing it.',
  answer: [
    'Prints `3` and `-1`. The last line throws a `KeyNotFoundException`.',
    'A `List<T>` is an ordered collection that can grow. Access is by position.',
    'A `Dictionary<TKey, TValue>` finds a value by its key, fast. Keys are unique.',
    'Writing `ages["Ben"] = 25` adds or replaces. Reading a missing key throws: use `TryGetValue` or `ContainsKey`.',
  ],
} satisfies Question;
