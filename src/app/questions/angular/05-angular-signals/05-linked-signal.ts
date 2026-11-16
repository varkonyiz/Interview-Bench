import { Question } from '../../../core/question';

export default {
  slug: 'linked-signal',
  title: 'linkedSignal',
  kind: 'angular',
  level: 'junior',
  question:
    'Select "L", then switch the sizes. What happens to the selection? Why not use `computed` here?',
  code: `@Component({
  template: \`@for (size of sizes(); track size) { <button (click)="selected.set(size)">{{ size }}</button> }
    <p>Selected: {{ selected() }}</p>
    <button (click)="sizes.set(['38', '40', '42'])">Switch to shoe sizes</button>\`,
})
class App {
  sizes = signal(['S', 'M', 'L']);
  selected = linkedSignal(() => this.sizes()[0]);
}`,
  hint: 'We need a value that the user can set, but that also resets itself.',
  answer: [
    '`linkedSignal` is a writable signal with a default that is calculated from other signals.',
    'The user can `set()` it. When `sizes` changes, it resets to the first size.',
    '`computed` is read-only, so the user could not select anything.',
    'Without it we would need an `effect` that resets the selection. Not recommended.',
  ],
} satisfies Question;
