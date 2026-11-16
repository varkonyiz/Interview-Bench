import { Question } from '../../../core/question';

export default {
  slug: 'change-detection',
  title: 'Change detection without zone.js',
  kind: 'angular',
  level: 'junior',
  question:
    'Click "plain later" and wait a second. Then click "signal later". What do you see, and why?',
  code: `@Component({
  template: \`<p>plain: {{ plain }} | signal: {{ sig() }}</p>
    <button (click)="later(true)">plain later</button>
    <button (click)="later(false)">signal later</button>\`,
})
class App {
  plain = 0;
  sig = signal(0);
  later(plain: boolean) { setTimeout(() => (plain ? this.plain++ : this.sig.update((v) => v + 1)), 1000); }
}`,
  hint: 'How can Angular know that a value changed inside a timer?',
  answer: [
    'The plain field changes, but the view does not update. Nothing told Angular about the change.',
    'Changing the signal notifies Angular. It renders the template again, and now the plain value shows up too.',
    'Modern Angular is zoneless: it renders after template events, signal changes, the `async` pipe or `markForCheck()`.',
    'Older apps used zone.js, which checked the whole app after every timer, click or request.',
    'Take-away: keep state that the template shows in signals.',
  ],
} satisfies Question;
