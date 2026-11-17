import { Question } from '../../../core/question';

export default {
  slug: 'interfaces',
  title: 'Interfaces and abstraction',
  kind: 'ts',
  question: 'What does `checkout` know about the logger? Why is that useful?',
  code: `interface Logger { log(message: string): void; }
class ConsoleLogger implements Logger { log(message: string) { console.log('LOG', message); } }
class SilentLogger implements Logger { log() {} }

function checkout(total: number, logger: Logger) {
  logger.log('Paid ' + total);
}
checkout(20, new ConsoleLogger());
checkout(30, new SilentLogger());`,
  hint: 'An interface says what something can do, not how.',
  answer: [
    'An interface is a contract: a list of methods without code.',
    '`checkout` only knows "it can log". It works with every class that keeps the contract.',
    'Prints `LOG Paid 20` only. The silent logger is handy in tests.',
    'Abstraction: we depend on what we need, not on a concrete class. Parts become replaceable.',
    'Follow-up: interface or abstract class? An abstract class can share code; an interface cannot.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `Checkout(20, new ConsoleLogger());
Checkout(30, new SilentLogger());

void Checkout(decimal total, ILogger logger) => logger.Log("Paid " + total);

interface ILogger { void Log(string message); }
class ConsoleLogger : ILogger { public void Log(string message) => Console.WriteLine("LOG " + message); }
class SilentLogger : ILogger { public void Log(string message) { } }`,
      question: 'What does `Checkout` know about the logger? Why is that useful?',
      answer: [
        'An interface is a contract: a list of methods without code.',
        '`Checkout` only knows "it can log". It works with every class that keeps the contract.',
        'Prints `LOG Paid 20` only. The silent logger is handy in tests.',
        'Abstraction: we depend on what we need, not on a concrete class. Parts become replaceable.',
        'Follow-up: interface or abstract class? An abstract class can hold state and share code; an interface describes abilities, and a class can have many of them.',
      ],
    },
  ],
} satisfies Question;
