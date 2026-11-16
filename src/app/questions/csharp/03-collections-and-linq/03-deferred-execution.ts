import { Question } from '../../../core/question';

export default {
  slug: 'deferred-execution',
  title: 'LINQ runs later',
  kind: 'csharp',
  level: 'junior',
  question:
    'Both queries are the same, but we add a number afterwards. What do the two counts print?',
  code: `var numbers = new List<int> { 1, 2, 3 };

var query = numbers.Where(n => n > 1);
var list = numbers.Where(n => n > 1).ToList();

numbers.Add(4);

Console.WriteLine(query.Count());
Console.WriteLine(list.Count);`,
  hint: '`Where` does not filter anything yet. It only describes what to do.',
  answer: [
    'Prints `3` and `2`.',
    'A LINQ query runs when somebody reads it: `foreach`, `Count()`, `ToList()`. This is deferred execution.',
    '`query` runs on line 8 and sees the new number. `list` is a snapshot from line 4.',
    'Careful: reading `query` twice runs it twice. With a database this means two requests.',
  ],
} satisfies Question;
