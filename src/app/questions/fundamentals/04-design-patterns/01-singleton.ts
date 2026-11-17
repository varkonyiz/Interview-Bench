import { Question } from '../../../core/question';

export default {
  slug: 'singleton',
  title: 'Singleton',
  kind: 'ts',
  question:
    'How many `Config` objects can exist? What is printed, and what happens when you uncomment the commented line?',
  code: `class Config {
  private static instance?: Config;
  private constructor(public theme = 'light') {}
  static get() { return (Config.instance ??= new Config()); }
}
Config.get().theme = 'dark';
console.log(Config.get().theme, Config.get() === Config.get());
// new Config();`,
  hint: 'Look at the constructor: who is allowed to call it?',
  answer: [
    'Exactly one. The constructor is private, so only `Config.get()` can create it, and it does so once.',
    'Prints `dark true`. The commented line is a compile error.',
    'Use: one shared thing for the whole app, such as configuration or a connection pool.',
    'Downside: it is global state. Hidden dependencies make tests harder. Frameworks solve this with dependency injection.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `Config.Get().Theme = "dark";
Console.WriteLine($"{Config.Get().Theme} {Config.Get() == Config.Get()}");
// new Config();
class Config
{
    private static Config? instance;
    private Config() { }
    public string Theme { get; set; } = "light";
    public static Config Get() => instance ??= new Config();
}`,
      answer: [
        'Exactly one. The constructor is private, so only `Config.Get()` can create it, and it does so once.',
        'Prints `dark True`. The commented line is a compile error.',
        'Use: one shared thing for the whole app, such as configuration or a connection pool.',
        'Downside: it is global state. Hidden dependencies make tests harder. In .NET we usually register a singleton in the dependency injection container instead.',
      ],
    },
  ],
} satisfies Question;
