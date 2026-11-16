import { Question } from '../../../core/question';

export default {
  slug: 'type-inference',
  title: 'Type inference and annotations',
  kind: 'ts',
  question:
    'Which types does TypeScript see for `age`, `label` and the result of `double`? What happens when you uncomment line 4?',
  code: `let age = 30;
let label: string | number = 'thirty';
label = 30;
// age = 'thirty';
function double(n: number) {
  return n * 2;
}
console.log(double(age), typeof label);`,
  hint: 'TypeScript reads the type from the first value, when you do not write one.',
  answer: [
    '`age` is inferred as `number`, so we do not need to write the type.',
    '`label` has a union type: it can hold a string or a number.',
    'The return type of `double` is inferred as `number`. Parameters are not inferred, they need a type.',
    'Prints `60 number`: `typeof` is a runtime check, and at runtime `label` holds a number.',
  ],
} satisfies Question;
