import { csharp, loadTypeScript, readLib } from './engines';
import { Sandbox } from './sandbox';

// Each test loads one part of the runner and proves that it works with a tiny program.
// What they load stays in memory, so the first real run of a question is fast.

export async function testTypeScript(): Promise<void> {
  const [ts, { compileTypeScript }] = await Promise.all([loadTypeScript(), import('./compiler')]);
  const code = 'const total: number = 1 + 1;\nconsole.log(total);\nconst wrong: string = 1;';
  const { js, diagnostics } = await compileTypeScript(ts, code, readLib);
  if (diagnostics.length !== 1)
    throw new Error('The type check does not find a simple type error.');
  const lines: string[] = [];
  const sandbox = new Sandbox((line) => lines.push(line.text));
  try {
    await sandbox.run(js, {}, true);
  } finally {
    sandbox.dispose();
  }
  if (lines.join() !== '2')
    throw new Error(`Running TypeScript printed "${lines.join()}" instead of "2".`);
}

export async function testAngular(): Promise<void> {
  const [ts, { compileAngular }, { evaluate, mount }] = await Promise.all([
    loadTypeScript(),
    import('./compiler'),
    import('./angular-runtime'),
  ]);
  const { js, diagnostics } = compileAngular(
    ts,
    `@Component({ template: '<b>{{ count() * 2 }}</b>' }) class App { count = signal(21); }`,
  );
  if (diagnostics.length) throw new Error(diagnostics[0].message);
  const sandbox = new Sandbox(() => {});
  const box = document.createElement('div');
  box.hidden = true;
  document.body.append(box);
  try {
    let failure: unknown;
    const unmount = await mount(
      evaluate(js, sandbox),
      box.appendChild(document.createElement('div')),
      (error) => {
        failure = error;
      },
    );
    const text = box.textContent?.trim();
    unmount();
    if (failure) throw failure;
    if (text !== '42') throw new Error(`The Angular sample showed "${text}" instead of "42".`);
  } finally {
    box.remove();
    sandbox.dispose();
  }
}

export async function testCSharp(): Promise<void> {
  await csharp.start();
  const lines: string[] = [];
  const ok = await csharp.run('Console.WriteLine(1 + 1);', (_, text) => lines.push(text));
  if (!ok.ran || lines.join() !== '2')
    throw new Error(`Running C# printed "${lines.join()}" instead of "2".`);
  const broken = await csharp.run('int number = "two";', () => {});
  if (broken.ran || !broken.diagnostics.length)
    throw new Error('The C# compiler does not report a simple error.');
}
