import { Question } from '../../../core/question';

export default {
  slug: 'async-await',
  title: 'async and await',
  kind: 'csharp',
  question: 'In which order are the lines printed? How long do the last two calls take together?',
  code: `async Task<string> LoadAsync(string name) {
    await Task.Delay(500);
    return "Hello " + name;
}
var task = LoadAsync("Anna");
Console.WriteLine("started");
Console.WriteLine(await task);
var both = await Task.WhenAll(LoadAsync("Ben"), LoadAsync("Chris"));
Console.WriteLine(string.Join(", ", both));`,
  hint: 'Calling an async method starts the work. `await` waits for the result.',
  answer: [
    'Prints `started`, `Hello Anna`, then `Hello Ben, Hello Chris`.',
    'An async method returns a `Task<T>` immediately. The work continues in the background.',
    '`await` waits without blocking the thread. A web server can handle other requests meanwhile.',
    '`Task.WhenAll` waits for tasks that run at the same time: about 0.5 seconds, not 1.',
    'Follow-up: why are `.Result` and `.Wait()` dangerous?',
  ],
} satisfies Question;
