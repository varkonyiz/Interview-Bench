import { Question } from '../../../core/question';

export default {
  slug: 'unsubscribe',
  title: 'Unsubscribing',
  kind: 'angular',
  question: 'How many ticks are printed? What would happen in a component that never unsubscribes?',
  code: `const subscription = interval(500).subscribe((n) => console.log('tick', n));

setTimeout(() => {
  subscription.unsubscribe();
  console.log('stopped');
}, 1800);`,
  hint: '`interval` never completes by itself.',
  answer: [
    'Prints `tick 0`, `tick 1`, `tick 2`, then `stopped`.',
    'Without unsubscribing, the stream keeps running after the component is gone: a memory leak.',
    'In components, let Angular do it: the `async` pipe, `toSignal()` or `takeUntilDestroyed()`.',
    'Streams that complete by themselves, like an `HttpClient` request, need no unsubscribe.',
  ],
} satisfies Question;
