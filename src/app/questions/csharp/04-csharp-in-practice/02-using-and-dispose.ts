import { Question } from '../../../core/question';

export default {
  slug: 'using-and-dispose',
  title: 'using and IDisposable',
  kind: 'csharp',
  question: 'In which order are the three lines printed? What is `using` good for?',
  code: `using (var file = new Resource("File"))
{
    Console.WriteLine("working");
}
Console.WriteLine("done");

class Resource(string name) : IDisposable
{
    public void Dispose() => Console.WriteLine($"{name} closed");
}`,
  hint: 'What must happen with a file or a database connection when we are finished?',
  answer: [
    'Prints `working`, `File closed`, `done`.',
    '`using` calls `Dispose()` at the end of the block, even when an exception is thrown.',
    'Use it for everything that holds a resource: files, streams, database connections, `HttpResponseMessage`.',
    'Short form: `using var file = ...;` disposes at the end of the current scope.',
    'The garbage collector frees memory, but it does not close files or connections in time.',
  ],
} satisfies Question;
