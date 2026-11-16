import { Question } from '../../../core/question';

export default {
  slug: 'signal-computed',
  title: 'signal and computed',
  kind: 'angular',
  question: 'What is a signal? How do we read it and change it? When is `double` calculated again?',
  code: `@Component({
  template: \`<button (click)="add()">+1</button>
    <p>{{ count() }} × 2 = {{ double() }}</p>\`,
})
class App {
  count = signal(0);
  double = computed(() => this.count() * 2);
  add() { this.count.update((value) => value + 1); }
}`,
  hint: 'A signal is a value that tells its readers when it changes.',
  answer: [
    'A signal wraps a value. Read it by calling it: `count()`. Change it with `set()` or `update()`.',
    '`computed` derives a value from other signals. It is read-only.',
    'Angular tracks which signals `double` reads, and recalculates only when one of them changed and someone reads it.',
    'The template reads the signals too, so Angular knows exactly when to update the view.',
  ],
} satisfies Question;
