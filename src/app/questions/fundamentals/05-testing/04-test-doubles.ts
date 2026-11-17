import { Question } from '../../../core/question';

export default {
  slug: 'test-doubles',
  title: 'Fakes and mocks',
  kind: 'ts',
  question: 'The greeting depends on the time of day. How can the tests pass at any time?',
  code: `const check = (name: string, ok: boolean) => console.log(ok ? '✅' : '❌', name);
type Clock = { hour(): number };
const greeting = (clock: Clock) => (clock.hour() < 12 ? 'Good morning' : 'Good afternoon');

const realClock: Clock = { hour: () => new Date().getHours() };
const fakeClock = (hour: number): Clock => ({ hour: () => hour });

check('morning', greeting(fakeClock(9)) === 'Good morning');
check('afternoon', greeting(fakeClock(15)) === 'Good afternoon');
console.log('right now:', greeting(realClock));`,
  hint: 'The function does not ask the system for the time. It asks whatever we give it.',
  answer: [
    'The clock is passed in, so a test can pass a fake one with a fixed time.',
    'A test double replaces a real dependency: time, database, network, payment provider.',
    'Tests become fast and repeatable: same result at night, offline, on every machine.',
    'This only works because of dependency injection. Code that calls `new Date()` inside is hard to test.',
    'Words: a fake or stub returns prepared answers; a mock also checks how it was called.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `void Check(string name, bool ok) => Console.WriteLine((ok ? "✅ " : "❌ ") + name);
string Greeting(IClock clock) => clock.Hour < 12 ? "Good morning" : "Good afternoon";

Check("morning", Greeting(new FakeClock(9)) == "Good morning");
Check("afternoon", Greeting(new FakeClock(15)) == "Good afternoon");
Console.WriteLine("right now: " + Greeting(new SystemClock()));

interface IClock { int Hour { get; } }
class SystemClock : IClock { public int Hour => DateTime.Now.Hour; }
class FakeClock(int hour) : IClock { public int Hour => hour; }`,
      answer: [
        'The clock is passed in, so a test can pass a fake one with a fixed time.',
        'A test double replaces a real dependency: time, database, network, payment provider.',
        'Tests become fast and repeatable: same result at night, offline, on every machine.',
        'This only works because of dependency injection. Code that reads `DateTime.Now` inside is hard to test. .NET has `TimeProvider` for exactly this.',
        'Words: a fake or stub returns prepared answers; a mock also checks how it was called (e.g. with Moq or NSubstitute).',
      ],
    },
  ],
} satisfies Question;
