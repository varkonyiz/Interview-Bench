import { Question } from '../../../core/question';

export default {
  slug: 'todo-list',
  title: 'Build a todo list',
  kind: 'angular',
  question:
    'Clicking a todo should toggle `done`. Show how many todos are still open. If there is time: add new todos.',
  code: `interface Todo { id: number; title: string; done: boolean; }

@Component({
  template: \`@for (todo of todos(); track todo.id) {
      <li [class.done]="todo.done">{{ todo.title }}</li>
    }\`,
})
class App {
  todos = signal<Todo[]>([
    { id: 1, title: 'Learn signals', done: true },
    { id: 2, title: 'Build a todo list', done: false },
  ]);
}`,
  hint: 'Toggle with `todos.update(...)` and `map`. The open count is a `computed`.',
  answer: [
    'Watch for: immutable update (`map` and a new object), not `todo.done = !todo.done`.',
    'Watch for: `computed` for the open count, and a sensible `track`.',
    'Follow-ups: extract a `TodoItem` component with `input` and `output`. Where would we save the todos?',
  ],
  solution: `@Component({
  template: \`<p>{{ open() }} open</p>
    @for (todo of todos(); track todo.id) {
      <li [class.done]="todo.done" (click)="toggle(todo.id)">{{ todo.title }}</li>
    }\`,
})
class App {
  todos = signal<Todo[]>([/* ... */]);
  open = computed(() => this.todos().filter((todo) => !todo.done).length);

  toggle(id: number) {
    this.todos.update((list) =>
      list.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)),
    );
  }
}`,
} satisfies Question;
