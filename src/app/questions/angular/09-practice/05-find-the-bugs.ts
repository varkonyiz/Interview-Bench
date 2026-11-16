import { Question } from '../../../core/question';

export default {
  slug: 'find-the-bugs',
  title: 'Find the bugs',
  kind: 'angular',
  question:
    'This shopping list should show the items and how many there are. Add two items: what is wrong? Fix it.',
  code: `@Component({
  template: \`<input #box placeholder="New item" />
    <button (click)="add(box.value)">Add</button>
    <p>{{ items.length }} items</p>
    @for (item of items(); track item) { <li>{{ item }}</li> }\`,
})
class App {
  items = signal<string[]>([]);

  add(item: string) {
    this.items().push(item);
  }
}`,
  hint: 'There are two bugs: one in the template, one in `add`. How do we read a signal? How do we change it?',
  answer: [
    'Bug 1: `items.length` reads the length of the signal function, not of the array. It must be `items().length`.',
    'Bug 2: `push` mutates the array, so the signal does not notify. Use `update` with a new array.',
    'Watch for: does the candidate observe and explain the behaviour before changing code?',
    'Extras: ignore empty input, clear the input after adding, duplicates break `track item`.',
  ],
  solution: `<p>{{ items().length }} items</p>

add(item: string) {
  this.items.update((list) => [...list, item]);
}`,
} satisfies Question;
