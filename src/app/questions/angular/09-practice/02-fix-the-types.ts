import { Question } from '../../../core/question';

export default {
  slug: 'fix-the-types',
  title: 'Replace any with real types',
  kind: 'ts',
  question:
    'This code runs, but `any` hides a bug. Add proper types, then let TypeScript find the bug and fix it.',
  code: `const products: any[] = [
  { name: 'Keyboard', price: 40, tags: ['office'] },
  { name: 'Monitor', price: 180 },
];

function describe(product: any): string {
  return product.title + ' costs ' + product.price + ' € ' + product.tags.join(', ');
}

console.log(products.map(describe));
// expected: ['Keyboard costs 40 € office', 'Monitor costs 180 € ']`,
  hint: 'Write an `interface Product` first. Is every property always there?',
  answer: [
    'Two bugs: `title` does not exist (it is `name`), and `tags` is missing on the monitor, which crashes.',
    'Watch for: an interface with an optional `tags?: string[]`, then `?.` and `??` to handle it.',
    'Follow-up: would you rather make `tags` required and use an empty array?',
  ],
  solution: `interface Product {
  name: string;
  price: number;
  tags?: string[];
}

function describe(product: Product): string {
  const tags = product.tags?.join(', ') ?? '';
  return product.name + ' costs ' + product.price + ' € ' + tags;
}`,
} satisfies Question;
