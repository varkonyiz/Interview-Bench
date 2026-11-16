import { Question } from '../../../core/question';

export default {
  slug: 'load-in-parallel',
  title: 'Make it faster',
  kind: 'csharp',
  level: 'junior',
  question:
    'Loading three users takes 1.5 seconds. Make it take about 0.5 seconds, with the same output.',
  code: `async Task<string> LoadUserAsync(int id)
{
    await Task.Delay(500);
    return "user " + id;
}

var start = DateTime.Now;
var users = new List<string>();
foreach (var id in new[] { 1, 2, 3 })
    users.Add(await LoadUserAsync(id));

Console.WriteLine(string.Join(", ", users));
Console.WriteLine($"{(DateTime.Now - start).TotalSeconds:F1} s");`,
  hint: 'The requests do not depend on each other. Start all of them before waiting.',
  answer: [
    'The loop waits for each request before it starts the next one.',
    'Watch for: can the candidate explain why it is slow before changing the code?',
    'Follow-up: what happens when one request fails?',
  ],
  solution: `var users = await Task.WhenAll(new[] { 1, 2, 3 }.Select(LoadUserAsync));`,
} satisfies Question;
