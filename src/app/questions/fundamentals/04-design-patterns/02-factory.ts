import { Question } from '../../../core/question';

export default {
  slug: 'factory',
  title: 'Factory',
  kind: 'ts',
  question:
    'Who decides which class is created? What does the caller know about `Email` and `Sms`?',
  code: `interface Notifier { send(message: string): string; }
class Email implements Notifier { send(message: string) { return 'email: ' + message; } }
class Sms implements Notifier { send(message: string) { return 'sms: ' + message; } }

function createNotifier(channel: 'email' | 'sms'): Notifier {
  return channel === 'email' ? new Email() : new Sms();
}
console.log(createNotifier('sms').send('hello'));`,
  hint: 'The caller never writes `new`.',
  answer: [
    'Prints `sms: hello`.',
    'A factory hides which class is created. The caller only knows the interface `Notifier`.',
    'The decision lives in one place. A new channel means a new class and one more line in the factory.',
    'Use it when creating an object needs a decision or some setup.',
  ],
} satisfies Question;
