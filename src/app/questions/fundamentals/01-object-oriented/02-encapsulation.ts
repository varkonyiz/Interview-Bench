import { Question } from '../../../core/question';

export default {
  slug: 'encapsulation',
  title: 'Encapsulation',
  kind: 'ts',
  question:
    'Why is the balance hidden? What happens when you uncomment the commented line, or deposit -5?',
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
    'The commented line is an error: `balance` has only a getter. A negative deposit throws.',
    'Benefit: the object is always in a valid state, and we can change the inside without breaking callers.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `var account = new Account();
account.Deposit(50);
Console.WriteLine(account.Balance);
// account.Balance = 1_000_000;

class Account
{
    public decimal Balance { get; private set; }
    public void Deposit(decimal amount) { if (amount <= 0) throw new ArgumentException("Must be positive"); Balance += amount; }
}`,
      answer: [
        'Encapsulation: an object hides its data and offers methods to work with it.',
        'The balance can only change through `Deposit`, so the rule "must be positive" cannot be skipped.',
        'The commented line is a compile error: the setter of `Balance` is private. A negative deposit throws.',
        'Benefit: the object is always in a valid state, and we can change the inside without breaking callers.',
      ],
    },
  ],
} satisfies Question;
