import { Question } from '../../../core/question';

export default {
  slug: 'async-await',
  title: 'Promises and async / await',
  kind: 'ts',
  question:
    'What does line 7 print, and what does TypeScript say about it? How do we get the name?',
  code: `const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

async function loadUser() {
  await wait(500);
  return { name: 'Anna' };
}
const user = loadUser();
console.log(user.name);
loadUser().then((u) => console.log(u.name));`,
  hint: 'What does an `async` function always return?',
  answer: [
    'An `async` function always returns a `Promise`. Here: `Promise<{ name: string }>`.',
    'Line 8 prints `undefined`. TypeScript catches the bug: a `Promise` has no `name`.',
    'Fix: `await loadUser()` inside an `async` function, or `.then(...)` as on line 9.',
    '`await` pauses only this function. The rest of the program keeps running.',
  ],
} satisfies Question;
