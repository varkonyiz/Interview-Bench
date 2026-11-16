import { Question } from '../../../core/question';

export default {
  slug: 'input-output',
  title: 'Parent and child: input and output',
  kind: 'angular',
  question: 'How does data get into the `Like` component, and how does it get out again?',
  code: `@Component({ selector: 'app-like', template: \`<button (click)="liked.emit(label())">👍 {{ label() }}</button>\` })
class Like {
  label = input.required<string>();
  liked = output<string>();
}
@Component({
  imports: [Like],
  template: \`<app-like label="Signals" (liked)="last = $event" /> <p>Last like: {{ last }}</p>\`,
})
class App { last = 'none'; }`,
  hint: 'Remove `imports: [Like]` and run again.',
  answer: [
    '`input()` receives data from the parent. It is a signal, so we read it with `label()`.',
    '`output()` sends events to the parent. The parent listens with `(liked)` and reads the value from `$event`.',
    '`input.required` makes the build fail when the parent forgets to pass `label`.',
    'A component must list what its template uses in `imports`.',
    'Before signals this was written as `@Input()` and `@Output() liked = new EventEmitter()`.',
  ],
} satisfies Question;
