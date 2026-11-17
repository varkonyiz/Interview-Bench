import { Question } from '../../../core/question';

export default {
  slug: 'make-it-testable',
  title: 'Make it testable',
  kind: 'ts',
  question:
    'Write a test for "the tenth order is free". Why is that hard? Change the design so that it becomes easy.',
  code: `const check = (name: string, ok: boolean) => console.log(ok ? '✅' : '❌', name);

class OrderService {
  private database = { countOrders: () => Math.floor(Math.random() * 20) };

  priceFor(amount: number): number {
    const isTenth = (this.database.countOrders() + 1) % 10 === 0;
    return isTenth ? 0 : amount;
  }
}
console.log(new OrderService().priceFor(50));`,
  hint: 'The service creates its own database. What if it received one instead?',
  answer: [
    'The result depends on something we cannot control, so a test would pass only sometimes.',
    'Fix: pass the database in through the constructor (dependency injection) and use a fake in the test.',
    'Watch for: introducing a small interface instead of the concrete class.',
    'Follow-up: which SOLID principle is this? (dependency inversion)',
  ],
  solution: `interface OrderDatabase { countOrders(): number; }

class OrderService {
  constructor(private database: OrderDatabase) {}

  priceFor(amount: number): number {
    const isTenth = (this.database.countOrders() + 1) % 10 === 0;
    return isTenth ? 0 : amount;
  }
}

const withOrders = (count: number): OrderDatabase => ({ countOrders: () => count });
check('the tenth order is free', new OrderService(withOrders(9)).priceFor(50) === 0);
check('the fifth order is paid', new OrderService(withOrders(4)).priceFor(50) === 50);`,
  alternatives: [
    {
      kind: 'csharp',
      code: `void Check(string name, bool ok) => Console.WriteLine((ok ? "✅ " : "❌ ") + name);

Console.WriteLine(new OrderService().PriceFor(50));

class Database { public int CountOrders() => Random.Shared.Next(20); } // stands in for a real database

class OrderService
{
    private readonly Database database = new();
    public decimal PriceFor(decimal amount) => (database.CountOrders() + 1) % 10 == 0 ? 0 : amount;
}`,
      solution: `interface IOrderDatabase { int CountOrders(); }

class OrderService(IOrderDatabase database)
{
    public decimal PriceFor(decimal amount) => (database.CountOrders() + 1) % 10 == 0 ? 0 : amount;
}

class FakeDatabase(int count) : IOrderDatabase { public int CountOrders() => count; }

// Tests, above the classes:
Check("the tenth order is free", new OrderService(new FakeDatabase(9)).PriceFor(50) == 0);
Check("the fifth order is paid", new OrderService(new FakeDatabase(4)).PriceFor(50) == 50);`,
    },
  ],
} satisfies Question;
