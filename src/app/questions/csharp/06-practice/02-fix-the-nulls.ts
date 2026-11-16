import { Question } from '../../../core/question';

export default {
  slug: 'fix-the-nulls',
  title: 'Fix the null problems',
  kind: 'csharp',
  question:
    'The program crashes. Read the compiler warnings, then fix the code so that it prints one line per user.',
  code: `var users = new List<User> { new("Anna", "anna@example.com"), new("Ben", null) };

foreach (var user in users)
{
    string domain = user.Email.Split('@')[1];
    Console.WriteLine($"{user.Name}: {domain}");
}
// expected: "Anna: example.com" and "Ben: no email"

record User(string Name, string Email);`,
  hint: 'Can `Email` really never be null? Tell the compiler the truth in the record, then follow the warnings.',
  answer: [
    'The record claims that `Email` is never null, but `null` is passed. The warning on line 1 says so.',
    'Watch for: changing the type to `string?` first, then handling the new warning with `?.` and `??`.',
    'Not good: silencing the warning with `!`.',
  ],
  solution: `foreach (var user in users)
{
    string domain = user.Email?.Split('@')[1] ?? "no email";
    Console.WriteLine($"{user.Name}: {domain}");
}

record User(string Name, string? Email);`,
} satisfies Question;
