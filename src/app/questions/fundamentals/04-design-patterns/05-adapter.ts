import { Question } from '../../../core/question';

export default {
  slug: 'adapter',
  title: 'Adapter',
  kind: 'ts',
  level: 'junior',
  question:
    'Our code wants a `Printer`, but we only have an `OldPrinter`. What does the adapter do?',
  code: `class OldPrinter {
  printText(text: string, copies: number) { console.log(text.repeat(copies)); }
}
interface Printer { print(text: string): void; }

class PrinterAdapter implements Printer {
  constructor(private old: OldPrinter) {}
  print(text: string) { this.old.printText(text, 1); }
}
new PrinterAdapter(new OldPrinter()).print('hello');`,
  hint: 'Think of a travel adapter for a power plug.',
  answer: [
    'Prints `hello`. The adapter translates: it offers the interface we want and calls the class we have.',
    'Neither our code nor the old class has to change.',
    'Typical use: wrapping a third-party library, so the rest of the app does not depend on it directly.',
    'Follow-up: what do we gain when the library is replaced one day?',
  ],
} satisfies Question;
