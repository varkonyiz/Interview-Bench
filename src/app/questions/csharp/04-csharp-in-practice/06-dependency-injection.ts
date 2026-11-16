import { Question } from '../../../core/question';

export default {
  slug: 'dependency-injection',
  title: 'Dependency injection',
  kind: 'csharp',
  level: 'junior',
  question: 'Why does `Greeter` get an `IClock` instead of calling `DateTime.Now` itself?',
  code: `var greeter = new Greeter(new FakeClock());
Console.WriteLine(greeter.Greet());

interface IClock { int Hour { get; } }
class SystemClock : IClock { public int Hour => DateTime.Now.Hour; }
class FakeClock : IClock { public int Hour => 9; }

class Greeter(IClock clock) {
    public string Greet() => clock.Hour < 12 ? "Good morning" : "Good afternoon";
}`,
  hint: 'How would you test "Good afternoon" at nine in the morning?',
  answer: [
    'Prints `Good morning`, at any time of the day.',
    '`Greeter` does not create what it needs. It gets it from outside: this is dependency injection.',
    'It depends on the interface only, so a test can pass a fake clock and production the real one.',
    'In ASP.NET Core the container does the `new` for us: `builder.Services.AddScoped<IClock, SystemClock>()`.',
    'Follow-up: what is the difference between singleton, scoped and transient?',
  ],
} satisfies Question;
