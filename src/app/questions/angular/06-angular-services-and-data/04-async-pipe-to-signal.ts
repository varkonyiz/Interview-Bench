import { Question } from '../../../core/question';

export default {
  slug: 'async-pipe-to-signal',
  title: 'Observables in the template',
  kind: 'angular',
  question: 'Nobody calls `subscribe` here. Who does it? What is the first value on each line?',
  code: `@Component({
  imports: [AsyncPipe],
  template: \`<p>async pipe: {{ seconds$ | async }}</p>
    <p>toSignal: {{ seconds() }}</p>\`,
})
class App {
  seconds$ = interval(1000);
  seconds = toSignal(this.seconds$, { initialValue: -1 });
}`,
  hint: 'An observable may have no value yet. A signal always has a value.',
  answer: [
    'The `async` pipe and `toSignal` subscribe for us, and unsubscribe when the component is destroyed.',
    'Before the first value the `async` pipe gives `null` (an empty line). `toSignal` gives the `initialValue`.',
    'Both tell Angular to update the view when a new value arrives.',
    'There are two subscriptions here, so two timers. `toObservable()` converts in the other direction.',
  ],
} satisfies Question;
