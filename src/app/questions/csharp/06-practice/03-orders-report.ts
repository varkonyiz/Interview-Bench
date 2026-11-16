import { Question } from '../../../core/question';

export default {
  slug: 'orders-report',
  title: 'A report with LINQ',
  kind: 'csharp',
  question: 'Print the total amount per customer, highest total first.',
  code: `List<Order> orders =
[
    new("Anna", 40), new("Ben", 15), new("Anna", 25), new("Chris", 70), new("Ben", 10),
];

// TODO: one line per customer
// expected:
// Chris: 70
// Anna: 65
// Ben: 25

record Order(string Customer, decimal Amount);`,
  hint: '`GroupBy` the customer, `Sum` the amounts of each group, then `OrderByDescending`.',
  answer: [
    'Watch for: building the query step by step and printing in between.',
    'A loop with a dictionary is a fine first solution. Then ask for the LINQ version.',
    'Follow-up: how would this look in SQL?',
  ],
  solution: `var report = orders
    .GroupBy(order => order.Customer)
    .Select(group => new { Customer = group.Key, Total = group.Sum(order => order.Amount) })
    .OrderByDescending(row => row.Total);

foreach (var row in report)
    Console.WriteLine($"{row.Customer}: {row.Total}");`,
} satisfies Question;
