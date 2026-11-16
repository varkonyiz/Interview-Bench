import { Question } from '../../../core/question';

export default {
  slug: 'control-flow',
  title: 'Control flow: @if and @for',
  kind: 'angular',
  question:
    'What will be rendered? Why does `@for` need `track`? Then empty the array and run again.',
  code: `@Component({
  template: \`@for (todo of todos; track todo.id) {
      <li [class.done]="todo.done">{{ $index + 1 }}. {{ todo.title }}</li>
    } @empty { <li>Nothing to do</li> }
    @if (todos.length > 1) { <p>Busy day!</p> } @else { <p>Easy day</p> }\`,
})
class App {
  todos = [{ id: 1, title: 'Learn', done: true }, { id: 2, title: 'Build', done: false }];
}`,
  hint: '`track` tells Angular which item is which when the list changes.',
  answer: [
    'Shows two list items (the first with the CSS class `done`) and "Busy day!".',
    '`track` gives each item an identity. When the list changes, Angular reuses the DOM of known items.',
    '`@empty` renders when the list has no items. `$index` is one of the built-in variables.',
    '`@if`, `@for` and `@switch` replace the older `*ngIf`, `*ngFor` and `ngSwitch`. Nothing to import.',
  ],
} satisfies Question;
