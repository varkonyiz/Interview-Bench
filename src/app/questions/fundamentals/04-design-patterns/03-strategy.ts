import { Question } from '../../../core/question';

export default {
  slug: 'strategy',
  title: 'Strategy',
  kind: 'ts',
  question: 'How does `checkout` calculate the price? How would you add a new discount?',
  code: `type Discount = (price: number) => number;
const none: Discount = (price) => price;
const student: Discount = (price) => price * 0.8;
const blackFriday: Discount = (price) => price / 2;

function checkout(price: number, discount: Discount) {
  return 'pay ' + discount(price);
}
console.log(checkout(100, none), checkout(100, student), checkout(100, blackFriday));`,
  hint: 'The rule is passed in from outside.',
  answer: [
    'Prints `pay 100 pay 80 pay 50`.',
    'Strategy: an algorithm that can be exchanged. `checkout` does not know which discount it gets.',
    'A new discount is one new function. `checkout` stays as it is (open/closed).',
    'It replaces long `if / else` or `switch` chains. In classic OOP each strategy is a class with one method.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `Func<double, double> none = price => price;
Func<double, double> student = price => price * 0.8;
Func<double, double> blackFriday = price => price / 2;

string Checkout(double price, Func<double, double> discount) => "pay " + discount(price);

Console.WriteLine($"{Checkout(100, none)} {Checkout(100, student)} {Checkout(100, blackFriday)}");`,
      question: 'How does `Checkout` calculate the price? How would you add a new discount?',
      answer: [
        'Prints `pay 100 pay 80 pay 50`.',
        'Strategy: an algorithm that can be exchanged. `Checkout` does not know which discount it gets.',
        'A new discount is one new lambda. `Checkout` stays as it is (open/closed).',
        'It replaces long `if / else` or `switch` chains. In classic OOP each strategy is a class implementing an interface such as `IDiscount`.',
      ],
    },
  ],
} satisfies Question;
