import { Question } from '../../../core/question';

export default {
  slug: 'dry',
  title: 'DRY: do not repeat yourself',
  kind: 'ts',
  question:
    'The three results should use the same tax. What is printed? What is the problem with this code?',
  code: `function bookPrice(price: number) { return Math.round(price * 1.27 * 100) / 100; }
function foodPrice(price: number) { return Math.round(price * 1.27 * 100) / 100; }
function toyPrice(price: number) { return Math.round(price * 1.72 * 100) / 100; }

console.log(bookPrice(10), foodPrice(10), toyPrice(10));`,
  hint: 'Imagine the tax changes next year. How many places do you edit?',
  answer: [
    'Prints `12.7 12.7 17.2`. The copied code has a typo in one place: `1.72`.',
    'DRY: every piece of knowledge should live in one place. Here the tax rate and the rounding live in three.',
    'Fix: one function `withTax(price)` and one constant `TAX_RATE`.',
    'Careful: code that only looks similar by accident is not duplication. Do not merge it too early.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `decimal BookPrice(decimal price) => Math.Round(price * 1.27m, 2);
decimal FoodPrice(decimal price) => Math.Round(price * 1.27m, 2);
decimal ToyPrice(decimal price) => Math.Round(price * 1.72m, 2);

Console.WriteLine($"{BookPrice(10)} {FoodPrice(10)} {ToyPrice(10)}");`,
      answer: [
        'Prints `12.70 12.70 17.20`. The copied code has a typo in one place: `1.72`.',
        'DRY: every piece of knowledge should live in one place. Here the tax rate and the rounding live in three.',
        'Fix: one method `WithTax(price)` and one constant `TaxRate`.',
        'Careful: code that only looks similar by accident is not duplication. Do not merge it too early.',
      ],
    },
  ],
} satisfies Question;
