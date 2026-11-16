import { Question } from '../../../core/question';

export default {
  slug: 'two-way-binding',
  title: 'Two-way binding',
  kind: 'angular',
  question: 'What does `[( )]` do? Which two bindings does it combine?',
  code: `@Component({
  imports: [FormsModule],
  template: \`<input [(ngModel)]="name" placeholder="Your name" />
    <button (click)="name.set('')">Clear</button>
    <p>Hello {{ name() || 'stranger' }}!</p>\`,
})
class App {
  name = signal('');
}`,
  hint: 'Look at the brackets: `[ ]` and `( )` together.',
  answer: [
    'Two-way binding: typing changes `name`, and changing `name` (the Clear button) changes the input.',
    'It is a property binding plus an event binding: `[ngModel]="name()"` and `(ngModelChange)="name.set($event)"`.',
    '`ngModel` comes from `FormsModule`, so it must be in `imports`.',
    'Our own components can support `[( )]` with `model()`.',
  ],
} satisfies Question;
