import { Question } from '../../../core/question';

export default {
  slug: 'bdd',
  title: 'BDD: behaviour-driven development',
  kind: 'ts',
  question: 'Read only the comments. Who could have written them? What is the structure?',
  code: `const check = (name: string, ok: boolean) => console.log(ok ? '✅' : '❌', name);
// Given a cart with two books for 10 € each
const cart = { prices: [10, 10], coupon: '' };
// When the customer uses the coupon "HALF"
cart.coupon = 'HALF';
const sum = cart.prices.reduce((total, price) => total + price, 0);
const total = cart.coupon === 'HALF' ? sum / 2 : sum;
// Then the total is 10 €
check('the total is 10 €', total === 10);`,
  hint: 'Given, when, then.',
  answer: [
    'BDD describes behaviour in the language of the user: given a situation, when something happens, then we expect a result.',
    'Product owners, testers and developers can write and read these scenarios together.',
    'The scenarios become automated tests. Tools: Cucumber, SpecFlow, or just well named tests.',
    'TDD asks "does the code work?" BDD asks "does the software do what the user needs?"',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `void Check(string name, bool ok) => Console.WriteLine((ok ? "✅ " : "❌ ") + name);
// Given a cart with two books for 10 € each
var prices = new List<decimal> { 10, 10 };
var coupon = "";
// When the customer uses the coupon "HALF"
coupon = "HALF";
var total = coupon == "HALF" ? prices.Sum() / 2 : prices.Sum();
// Then the total is 10 €
Check("the total is 10 €", total == 10);`,
      answer: [
        'BDD describes behaviour in the language of the user: given a situation, when something happens, then we expect a result.',
        'Product owners, testers and developers can write and read these scenarios together.',
        'The scenarios become automated tests. Tools: Reqnroll (formerly SpecFlow), or just well named tests.',
        'TDD asks "does the code work?" BDD asks "does the software do what the user needs?"',
      ],
    },
  ],
} satisfies Question;
