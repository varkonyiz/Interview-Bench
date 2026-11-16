import { Question } from '../../../core/question';

export default {
  slug: 'singleton',
  title: 'Singleton',
  kind: 'ts',
  question:
    'How many `Config` objects can exist? What is printed, and what happens when you uncomment the last line?',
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
    'Prints `dark true`. The last line is a compile error.',
    'Use: one shared thing for the whole app, such as configuration or a connection pool.',
    'Downside: it is global state. Hidden dependencies make tests harder. Frameworks solve this with dependency injection.',
  ],
} satisfies Question;
