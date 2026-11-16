import { Question } from '../../../core/question';

export default {
  slug: 'load-in-parallel',
  title: 'Make it faster',
  kind: 'ts',
  level: 'junior',
  question:
    'Loading three users takes 1.5 seconds. Make it take about 0.5 seconds, with the same output.',
  code: `const loadUser = (id: number) =>
  new Promise<string>((done) => setTimeout(() => done('user ' + id), 500));

async function main() {
  const start = Date.now();
  const users: string[] = [];
  for (const id of [1, 2, 3]) {
    users.push(await loadUser(id));
  }
  console.log(users, Math.round((Date.now() - start) / 100) / 10 + ' s');
}
main();`,
  hint: 'The requests do not depend on each other. Start all of them before waiting.',
  answer: [
    'The loop waits for each request before it starts the next one.',
    'Watch for: can the candidate explain why it is slow before changing the code?',
    'Follow-up: what happens when one request fails?',
  ],
  solution: `const users = await Promise.all([1, 2, 3].map((id) => loadUser(id)));`,
} satisfies Question;
