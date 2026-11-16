import { Question } from '../../../core/question';

export default {
  slug: 'word-count',
  title: 'Count the words',
  kind: 'csharp',
  question:
    'Implement `CountWords`: it returns how often each word occurs. Ignore upper and lower case.',
  code: `Dictionary<string, int> CountWords(string text)
{
    // TODO
    return new Dictionary<string, int>();
}

foreach (var (word, count) in CountWords("the cat and The dog and the bird"))
    Console.WriteLine($"{word}: {count}");
// expected: the: 3, cat: 1, and: 2, dog: 1, bird: 1`,
  hint: "Start with `text.ToLower().Split(' ')`, then loop, or use `GroupBy`.",
  answer: [
    'Watch for: does the candidate start simple, run often, and read the output?',
    'Follow-ups: what about double spaces or punctuation? How to get the most frequent word?',
  ],
  solution: `Dictionary<string, int> CountWords(string text)
{
    var counts = new Dictionary<string, int>();
    foreach (var word in text.ToLower().Split(' '))
        counts[word] = counts.GetValueOrDefault(word) + 1;
    return counts;
}

// or with LINQ:
// text.ToLower().Split(' ').GroupBy(w => w).ToDictionary(g => g.Key, g => g.Count());`,
} satisfies Question;
