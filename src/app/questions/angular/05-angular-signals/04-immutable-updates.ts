import { Question } from '../../../core/question';

export default {
  slug: 'immutable-updates',
  title: 'Updating arrays in signals',
  kind: 'angular',
  question: 'Both buttons add an item. Which one updates the counter, and why?',
  code: `@Component({
  template: \`<button (click)="push()">push</button> <button (click)="update()">update</button>
    <p>{{ count() }} items: {{ items() }}</p>\`,
})
class App {
  items = signal(['a']);
  count = computed(() => this.items().length);
  push() { this.items().push('b'); }
  update() { this.items.update((list) => [...list, 'c']); }
}`,
  hint: 'A signal notifies only when it gets a new value. Is the same array a new value?',
  answer: [
    '`push` changes the array inside the signal. The signal still holds the same array, so nobody is notified.',
    '`update` with a new array changes the reference. The signal notifies `count` and the template.',
    'The list in the view can show the pushed item while the counter is still old. That is a real bug to find.',
    'Rule: treat values in signals as immutable. Create a new array or object for every change.',
  ],
} satisfies Question;
