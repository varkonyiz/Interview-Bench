import { Question } from '../../../core/question';

export default {
  slug: 'async-errors',
  title: 'Errors in async code',
  kind: 'ts',
  level: 'junior',
  question: 'One of the two requests fails. What is printed?',
  code: `async function load(id: number) {
  if (id === 2) throw new Error('not found');
  return 'user ' + id;
}
async function main() {
  try { console.log(await Promise.all([load(1), load(2)])); }
  catch (error) { console.log('failed:', (error as Error).message); }
  finally { console.log('done'); }
}
main();`,
  hint: '`Promise.all` needs all promises to succeed.',
  answer: [
    'Prints `failed: not found` and `done`. The result of `load(1)` is lost.',
    'With `await`, a rejected promise is caught by a normal `try / catch`.',
    '`Promise.all` runs the calls in parallel and fails as soon as one fails.',
    'Follow-up: `Promise.allSettled` waits for all and reports each result.',
  ],
} satisfies Question;
