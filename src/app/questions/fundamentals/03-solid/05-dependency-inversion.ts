import { Question } from '../../../core/question';

export default {
  slug: 'dependency-inversion',
  title: 'D: dependency inversion',
  kind: 'ts',
  question:
    'How would you test `OrderService` without a real database? What must change to switch to another database?',
  code: `class MySqlDatabase {
  save(text: string) { console.log('MySQL: ' + text); }
}
class OrderService {
  private database = new MySqlDatabase();
  placeOrder(item: string) { this.database.save('order ' + item); }
}
new OrderService().placeOrder('book');`,
  hint: 'Who decides which database is used? Could somebody else decide?',
  answer: [
    'Prints `MySQL: order book`. The service creates its own database, so it is glued to MySQL.',
    'Dependency inversion: depend on an abstraction (an interface), not on a concrete class.',
    'Fix: `interface Database { save(text: string): void }` and pass it in through the constructor.',
    'Now a test can pass a fake database. Passing dependencies in is called dependency injection.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `new OrderService().PlaceOrder("book");

class MySqlDatabase { public void Save(string text) => Console.WriteLine("MySQL: " + text); }

class OrderService
{
    private readonly MySqlDatabase database = new();
    public void PlaceOrder(string item) => database.Save("order " + item);
}`,
      answer: [
        'Prints `MySQL: order book`. The service creates its own database, so it is glued to MySQL.',
        'Dependency inversion: depend on an abstraction (an interface), not on a concrete class.',
        'Fix: `interface IDatabase { void Save(string text); }` and pass it in through the constructor.',
        'Now a test can pass a fake database. In ASP.NET Core the dependency injection container passes it in for us.',
      ],
    },
  ],
} satisfies Question;
