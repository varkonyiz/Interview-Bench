import { Question } from '../../../core/question';

export default {
  slug: 'literal-types',
  title: 'Literal types',
  kind: 'ts',
  question: 'What does TypeScript report here, and what is printed? How would you fix it?',
  code: `type Status = 'loading' | 'success' | 'error';

function icon(status: Status): string {
  switch (status) {
    case 'loading': return '⏳';
    case 'success': return '✅';
  }
}
console.log(icon('error'));
// icon('done');`,
  hint: 'Count the cases in the type and the cases in the `switch`.',
  answer: [
    "`Status` allows exactly three strings. `icon('done')` is a type error, and the editor can autocomplete the values.",
    'The `error` case is missing, so the function can end without a return. TypeScript reports this.',
    'At runtime it prints `undefined`, although the return type says `string`.',
    'Fix: add the missing `case`. Follow-up: why prefer a union of strings over an `enum`?',
  ],
} satisfies Question;
