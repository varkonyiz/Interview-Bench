import { Question } from '../../../core/question';

export default {
  slug: 'let-and-switch',
  title: '@let and @switch',
  kind: 'angular',
  question: 'What does `@let` do? Change `stock` to 3 and then to 20: what will be shown?',
  code: `@Component({
  template: \`@let total = price() * amount();
    <p>{{ amount() }} × {{ price() }} = {{ total }} €</p>
    @switch (stock()) {
      @case (0) { <p>Sold out</p> }
      @case (1) @case (2) @case (3) { <p>Only a few left</p> }
      @default { <p>In stock</p> }
    }\`,
})
class App { price = signal(25); amount = signal(2); stock = signal(0); }`,
  hint: '`@let` is a variable that lives in the template.',
  answer: [
    '`@let` declares a read-only template variable. It stays up to date when the signals change.',
    'Use it to avoid repeating an expression. Real logic still belongs in the class, e.g. in a `computed`.',
    '`@switch` renders the matching `@case`, or `@default`. There is no fall-through.',
    'Several `@case` in a row share one block. This is a recent addition.',
  ],
} satisfies Question;
