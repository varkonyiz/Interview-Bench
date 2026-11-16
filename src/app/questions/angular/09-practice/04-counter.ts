import { Question } from '../../../core/question';

export default {
  slug: 'counter',
  title: 'Build a counter',
  kind: 'angular',
  question:
    'Add a "−" and a "Reset" button. The counter must not go below 0. Show "even" or "odd" next to the number.',
  code: `@Component({
  template: \`<button (click)="add()">+</button>
    <strong>{{ count() }}</strong>\`,
})
class App {
  count = signal(0);

  add() {
    this.count.update((value) => value + 1);
  }
}`,
  hint: 'Use `computed` for "even / odd" and `[disabled]` for the "−" button.',
  answer: [
    'Watch for: `computed` for derived values instead of a second signal that is set by hand.',
    'Watch for: where is the "not below 0" rule? In the method, with a disabled button, or both?',
    'Follow-up: move the counter into its own component with a `step` input.',
  ],
  solution: `@Component({
  template: \`<button (click)="change(-1)" [disabled]="count() === 0">−</button>
    <strong>{{ count() }}</strong> ({{ parity() }})
    <button (click)="change(1)">+</button>
    <button (click)="count.set(0)">Reset</button>\`,
})
class App {
  count = signal(0);
  parity = computed(() => (this.count() % 2 === 0 ? 'even' : 'odd'));

  change(by: number) {
    this.count.update((value) => Math.max(0, value + by));
  }
}`,
} satisfies Question;
