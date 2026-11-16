import { Question } from '../../../core/question';

export default {
  slug: 'bank-account',
  title: 'Design a small class',
  kind: 'csharp',
  question:
    'Add `Deposit` and `Withdraw`. The balance must never be negative, and nobody may set it from outside.',
  code: `var account = new BankAccount();
account.Deposit(100);
account.Withdraw(30);
Console.WriteLine(account.Balance); // expected: 70

account.Withdraw(500); // expected: an exception with a clear message

class BankAccount
{
    public decimal Balance { get; set; }
}`,
  hint: 'Make the setter private. What should happen for a negative amount, or for too little money?',
  answer: [
    'Watch for: `private set`, validation of the arguments, and a fitting exception type.',
    'Watch for: does the candidate think about negative amounts without being asked?',
    'Follow-ups: how would you test this class? Why `decimal` and not `double` for money?',
  ],
  solution: `class BankAccount
{
    public decimal Balance { get; private set; }

    public void Deposit(decimal amount)
    {
        if (amount <= 0) throw new ArgumentOutOfRangeException(nameof(amount), "Amount must be positive.");
        Balance += amount;
    }

    public void Withdraw(decimal amount)
    {
        if (amount <= 0) throw new ArgumentOutOfRangeException(nameof(amount), "Amount must be positive.");
        if (amount > Balance) throw new InvalidOperationException("Not enough money.");
        Balance -= amount;
    }
}`,
} satisfies Question;
