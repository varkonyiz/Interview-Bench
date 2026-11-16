import { Question } from '../../../core/question';

export default {
  slug: 'pipes',
  title: 'Pipes',
  kind: 'angular',
  question: 'What does the `|` do in a template? What will the three lines show?',
  code: `@Component({
  imports: [UpperCasePipe, DatePipe, CurrencyPipe],
  template: \`<p>{{ name | uppercase }}</p>
    <p>{{ today | date: 'yyyy-MM-dd' }}</p>
    <p>{{ price | currency: 'EUR' }}</p>\`,
})
class App {
  name = 'anna'; today = new Date(); price = 1234.5;
}`,
  hint: 'A pipe transforms a value only for displaying it.',
  answer: [
    'A pipe formats a value in the template. The value in the class does not change.',
    'Shows `ANNA`, today as `2026-01-31`, and `€1,234.50`.',
    'Arguments come after a colon. Pipes can be chained: `{{ name | slice: 0 : 2 | uppercase }}`.',
    'Follow-up: how do we write our own pipe? (`@Pipe` and a `transform` method)',
  ],
} satisfies Question;
