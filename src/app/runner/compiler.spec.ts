import ts from 'typescript';
import { compileAngular, compileTypeScript } from './compiler';

// The browser fetches the lib files; here we read them from the typescript package.
const readLib = async (name: string) => {
  const text = ts.sys.readFile(`node_modules/typescript/lib/${name}`);
  if (text === undefined) throw new Error(`Missing ${name}`);
  return text;
};

describe('compileTypeScript', () => {
  it('removes the types and reports no errors for valid code', async () => {
    const { js, diagnostics } = await compileTypeScript(
      ts,
      'const name: string = "Anna";\nconsole.log(name);',
      readLib,
    );
    expect(diagnostics).toEqual([]);
    expect(js).toContain('const name = "Anna";');
    expect(js).not.toContain('export');
  });

  it('reports type errors with their line, and still returns JavaScript', async () => {
    const { js, diagnostics } = await compileTypeScript(
      ts,
      'let count = 1;\ncount = "two";',
      readLib,
    );
    expect(diagnostics).toEqual([
      { line: 2, message: `Type 'string' is not assignable to type 'number'.` },
    ]);
    expect(js).toContain('count = "two";');
  });

  it('checks strictly: null must be handled', async () => {
    const { diagnostics } = await compileTypeScript(
      ts,
      'const a: string | null = null as string | null;\na.length;',
      readLib,
    );
    expect(diagnostics.map((d) => d.message)).toEqual([`'a' is possibly 'null'.`]);
  });
});

describe('compileAngular', () => {
  it('compiles decorators and reports syntax errors', () => {
    expect(compileAngular(ts, `@Component({ template: '' }) class App {}`).js).toContain(
      '__decorate',
    );
    expect(compileAngular(ts, 'class {').diagnostics.length).toBeGreaterThan(0);
  });

  it('declares signal inputs, outputs and models for the JIT compiler', () => {
    const { js } = compileAngular(
      ts,
      `class Child {
        label = input.required<string>();
        size = input(1);
        liked = output<string>();
        value = model(0);
        plain = signal(0);
      }`,
    );
    expect(js).toContain(`__ngCore.Input({ isSignal: true, alias: "label", required: true })`);
    expect(js).toContain(`__ngCore.Input({ isSignal: true, alias: "size", required: false })`);
    expect(js).toContain(`__ngCore.Output("liked")`);
    expect(js).toContain(`__ngCore.Output("valueChange")`);
    expect(js).not.toContain(`"plain"`);
  });
});
