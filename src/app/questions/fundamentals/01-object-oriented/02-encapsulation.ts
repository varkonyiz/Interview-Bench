import { Question } from '../../../core/question';

export default {
  slug: 'encapsulation',
  title: 'Encapsulation',
  kind: 'ts',
  question: 'Why is the balance hidden? What happens when you uncomment line 9, or deposit -5?',
  code: `class Account {
  #balance = 0;
  get balance() { return this.#balance; }
  deposit(amount: number) { if (amount <= 0) throw new Error('Must be positive'); this.#balance += amount; }
}
const account = new Account();
account.deposit(50);
console.log(account.balance);
// account.balance = 1_000_000;`,
  hint: 'Who is allowed to change the balance, and through which door?',
  answer: [
    'Encapsulation: an object hides its data and offers methods to work with it.',
    'The balance can only change through `deposit`, so the rule "must be positive" cannot be skipped.',
    'Line 9 is an error: `balance` has only a getter. A negative deposit throws.',
    'Benefit: the object is always in a valid state, and we can change the inside without breaking callers.',
  ],
} satisfies Question;
