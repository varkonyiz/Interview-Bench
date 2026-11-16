import { Service, signal } from '@angular/core';
import { QuestionKind } from '../core/question';
import type * as TS from 'typescript';
import type { Diagnostic } from './compiler';
import { LogLevel, LogLine, Sandbox } from './sandbox';

const readLib = async (name: string) => {
  const response = await fetch(new URL(`ts-lib/${name}`, document.baseURI));
  if (!response.ok) throw new Error(`Cannot load ${name}`);
  return response.text();
};

let typescript: Promise<typeof TS> | undefined;

/** The TypeScript compiler is big, so it is a separate file that we load on the first run. */
function loadTypeScript(): Promise<typeof TS> {
  return (typescript ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL('ts-lib/typescript.js', document.baseURI).href;
    script.onload = () => resolve((globalThis as unknown as { ts: typeof TS }).ts);
    script.onerror = () => reject(new Error('Cannot load the TypeScript compiler'));
    document.head.append(script);
  }));
}

interface CSharpRunner {
  /** Returns JSON: `{ diagnostics, ran }`. Console output arrives through `write` while it runs. */
  Run(run: number, code: string): Promise<string>;
}

let csharp: Promise<CSharpRunner> | undefined;
let csharpRuns = 0;
const csharpOutput = new Map<number, Sandbox>();

/** The .NET runtime with the C# compiler. Built by `npm run build:csharp`, loaded on the first C# run. */
function loadCSharp(): Promise<CSharpRunner> {
  return (csharp ??= (async () => {
    try {
      const url = new URL('csharp/_framework/dotnet.js', document.baseURI).href;
      const { dotnet } = await import(/* @vite-ignore */ url);
      const { setModuleImports, getAssemblyExports, getConfig } = await dotnet.create();
      setModuleImports('host', {
        write: (run: number, level: LogLevel, text: string) =>
          csharpOutput.get(run)?.print(level, [text]),
      });
      return (await getAssemblyExports(getConfig().mainAssemblyName)).Runner;
    } catch (error) {
      csharp = undefined;
      console.error(error);
      throw new Error('Cannot load the C# runner. Build it once with: npm run build:csharp');
    }
  })());
}

/** Compiles and runs the code of a question, and collects everything there is to show. */
@Service()
export class Runner {
  private sandbox?: Sandbox;
  private unmount?: () => void;

  readonly busy = signal(false);
  /** `null` until the code has been run. */
  readonly lines = signal<LogLine[] | null>(null);
  readonly diagnostics = signal<Diagnostic[]>([]);
  readonly mounted = signal(false);

  async run(kind: QuestionKind, code: string, preview?: HTMLElement): Promise<void> {
    this.reset();
    this.busy.set(true);
    const sandbox = (this.sandbox = new Sandbox((line) =>
      this.lines.update((lines) => [...(lines ?? []), line]),
    ));
    try {
      if (kind === 'csharp') {
        const runner = await loadCSharp();
        if (this.sandbox !== sandbox) return;
        const run = ++csharpRuns;
        csharpOutput.set(run, sandbox);
        // The output arrives line by line while the program runs, so the console must be ready first.
        this.lines.set([]);
        const result = await runner.Run(run, code).finally(() => csharpOutput.delete(run));
        const { diagnostics, ran } = JSON.parse(result) as {
          diagnostics: Diagnostic[];
          ran: boolean;
        };
        if (this.sandbox !== sandbox) return;
        this.diagnostics.set(diagnostics);
        if (!ran) this.lines.set(null);
        return;
      }
      const { compileTypeScript, compileAngular } = await import('./compiler');
      const ts = await loadTypeScript();
      if (kind === 'ts') {
        const { js, diagnostics } = await compileTypeScript(ts, code, readLib);
        if (this.sandbox !== sandbox) return;
        this.diagnostics.set(diagnostics);
        this.lines.set([]);
        // Not awaited: the Run button should not stay busy while the code waits for timers.
        (sandbox.run(js, {}, true) as Promise<void>).catch((error) =>
          sandbox.print('error', [error]),
        );
      } else {
        const { evaluate, mount } = await import('./angular-runtime');
        const { js, diagnostics } = compileAngular(ts, code);
        if (this.sandbox !== sandbox) return;
        this.diagnostics.set(diagnostics);
        this.lines.set([]);
        const sample = evaluate(js, sandbox);
        if (sample.app && preview) {
          // Angular reports some template problems only with console.error.
          const original = console.error;
          console.error = (...args: unknown[]) => (sandbox.print('error', args), original(...args));
          try {
            const host = preview.appendChild(document.createElement('div'));
            const unmount = await mount(sample, host, (error) => sandbox.print('error', [error]));
            if (this.sandbox !== sandbox) return unmount();
            this.unmount = unmount;
            this.mounted.set(true);
          } finally {
            console.error = original;
          }
        }
      }
    } catch (error) {
      this.lines.update((lines) => lines ?? []);
      sandbox.print('error', [error]);
    } finally {
      this.busy.set(false);
    }
  }

  /** Stops the running sample and clears the output. */
  reset(): void {
    this.sandbox?.dispose();
    this.sandbox = undefined;
    try {
      this.unmount?.();
    } catch (error) {
      console.error(error);
    }
    this.unmount = undefined;
    this.mounted.set(false);
    this.lines.set(null);
    this.diagnostics.set([]);
  }

  /** Errors that happen later, in timers and promises. */
  reportError(error: unknown): void {
    this.sandbox?.print('error', [error]);
  }
}
