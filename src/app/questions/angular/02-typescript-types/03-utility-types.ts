import { Question } from '../../../core/question';

export default {
  slug: 'utility-types',
  title: 'Utility types',
  kind: 'ts',
  question:
    'What do `Omit`, `Partial` and `Readonly` do? What is printed, and what happens when you uncomment line 7?',
  code: `interface Todo { id: number; title: string; done: boolean; }
type NewTodo = Omit<Todo, 'id'>;

const draft: NewTodo = { title: 'Learn TS', done: false };
const patch: Partial<Todo> = { done: true };
const saved: Readonly<Todo> = { id: 1, ...draft, ...patch };
// saved.done = false;
console.log(saved);`,
  hint: 'Each one builds a new type from `Todo`. In a spread, later values win.',
  answer: [
    "`Omit<Todo, 'id'>` is `Todo` without `id`: useful for data that is not saved yet.",
    '`Partial<Todo>` makes every property optional: useful for updates.',
    '`Readonly<Todo>` forbids assigning to properties. Line 7 is a type error only; at runtime it would work.',
    "Prints `{ id: 1, title: 'Learn TS', done: true }`. Also good to know: `Pick` and `Record`.",
  ],
} satisfies Question;
