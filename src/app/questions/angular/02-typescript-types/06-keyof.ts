import { Question } from '../../../core/question';

export default {
  slug: 'keyof',
  title: 'keyof and generic constraints',
  kind: 'ts',
  level: 'junior',
  question:
    'What does `K extends keyof T` mean? What is the type of `name`, and what happens when you uncomment the last line?',
  code: `const user = { id: 1, name: 'Anna' };

function get<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const name = get(user, 'name');
console.log(name.toUpperCase());
// get(user, 'age');`,
  hint: "For `user`, `keyof` gives the union `'id' | 'name'`.",
  answer: [
    '`keyof T` is the union of the property names of `T`. `K extends keyof T` allows only these names as `key`.',
    '`T[K]` is the type of that property, so `name` is a `string` and `toUpperCase()` is allowed.',
    'The last line is a type error: `age` is not a key of `user`.',
    'Prints `ANNA`.',
  ],
} satisfies Question;
