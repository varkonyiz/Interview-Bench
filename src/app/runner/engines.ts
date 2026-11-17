import type * as TS from 'typescript';
import type { Diagnostic } from './compiler';
import type { LogLevel } from './sandbox';

/** Reads a TypeScript `lib.*.d.ts` file, which the type checker needs. */
export async function readLib(name: string): Promise<string> {
  const response = await fetch(new URL(`ts-lib/${name}`, document.baseURI));
  if (!response.ok) throw new Error(`Cannot load ${name}`);
  return response.text();
}

let typescript: Promise<typeof TS> | undefined;

/** The TypeScript compiler is big (about 9 MB), so it is a separate file, loaded once. */
export function loadTypeScript(): Promise<typeof TS> {
  return (typescript ??= new Promise<typeof TS>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL('ts-lib/typescript.js', document.baseURI).href;
    script.onload = () => resolve((globalThis as unknown as { ts: typeof TS }).ts);
    script.onerror = () => {
      typescript = undefined;
      script.remove();
      reject(
        new Error('Cannot load the TypeScript compiler. Check the connection and reload the page.'),
      );
    };
    document.head.append(script);
  }));
}

export interface CSharpResult {
  diagnostics: Diagnostic[];
  /** False when the code did not compile. */
  ran: boolean;
}

type WriteLine = (level: LogLevel, text: string) => void;

interface PendingRun {
  write: WriteLine;
  resolve: (result: CSharpResult) => void;
  reject: (error: Error) => void;
  timer: ReturnType<typeof setTimeout>;
}

const LOAD_ERROR =
  'Cannot start the C# runner. If it is not built yet, run "npm run build:csharp". ' +
  'If the app was updated while this page was open, reload the page.';

export const CRASH_ERROR =
  'The program stopped the .NET runtime, for example with endless recursion (stack overflow) ' +
  'or Environment.Exit. The C# runner restarts for the next run.';

/** Thrown into a run that was stopped on purpose, e.g. with the Reset button. */
export class StoppedError extends Error {
  constructor() {
    super('Stopped');
  }
}

/**
 * The C# compiler and the .NET runtime, running in a Web Worker (csharp/worker.js).
 *
 * The worker keeps the page safe: an endless loop cannot freeze it, and a program that crashes the
 * runtime only crashes the worker. The engine then starts a fresh worker for the next run.
 */
export class CSharpEngine {
  private worker?: Worker;
  private starting?: Promise<Worker>;
  private readonly pending = new Map<number, PendingRun>();
  private nextId = 0;

  constructor(
    private readonly createWorker = () =>
      new Worker(new URL('csharp/worker.js', document.baseURI), { type: 'module' }),
    /** A program that runs longer than this is stopped. */
    private readonly timeoutMs = 30_000,
    private readonly startTimeoutMs = 120_000,
  ) {}

  /** True while a program runs. */
  get running(): boolean {
    return this.pending.size > 0;
  }

  /** Starts the runtime, unless it is already running. */
  async start(): Promise<void> {
    await this.boot();
  }

  /** Compiles and runs a program. Console output arrives through `write` while it runs. */
  async run(code: string, write: WriteLine): Promise<CSharpResult> {
    const worker = await this.boot();
    const id = ++this.nextId;
    return new Promise<CSharpResult>((resolve, reject) => {
      const seconds = Math.round(this.timeoutMs / 1000);
      const timer = setTimeout(
        () =>
          this.stop(
            new Error(
              `Stopped after ${seconds} s: the program did not finish. Is there an endless loop?`,
            ),
          ),
        this.timeoutMs,
      );
      this.pending.set(id, { write, resolve, reject, timer });
      worker.postMessage({ type: 'run', id, code });
    });
  }

  /** Stops the worker and every running program. The next run starts a fresh one. */
  stop(reason: Error = new StoppedError()): void {
    this.worker?.terminate();
    this.worker = undefined;
    this.starting = undefined;
    for (const run of this.pending.values()) {
      clearTimeout(run.timer);
      run.reject(reason);
    }
    this.pending.clear();
  }

  private boot(): Promise<Worker> {
    return (this.starting ??= new Promise<Worker>((resolve, reject) => {
      let ready = false;
      const worker = this.createWorker();
      this.worker = worker;
      const fail = (detail: string) => {
        clearTimeout(timer);
        if (this.worker === worker) this.stop();
        reject(new Error(`${LOAD_ERROR} (${detail})`));
      };
      const timer = setTimeout(() => fail('no answer in time'), this.startTimeoutMs);

      worker.addEventListener('message', ({ data }: MessageEvent) => {
        if (this.worker !== worker) return;
        if (data?.type === 'ready') {
          ready = true;
          clearTimeout(timer);
          resolve(worker);
        } else if (data?.type === 'failed') {
          fail(data.message);
        } else {
          this.receive(data);
        }
      });
      worker.addEventListener('error', (event: ErrorEvent) => {
        event.preventDefault();
        if (this.worker !== worker) return;
        if (ready) this.stop(new Error(CRASH_ERROR));
        else fail(event.message || 'the worker did not load');
      });
    }));
  }

  private receive(data: {
    type?: string;
    id?: number;
    level?: LogLevel;
    text?: string;
    json?: string;
  }): void {
    const run = data.id === undefined ? undefined : this.pending.get(data.id);
    if (!run) return;
    if (data.type === 'write') {
      run.write(data.level ?? 'log', data.text ?? '');
      return;
    }
    clearTimeout(run.timer);
    this.pending.delete(data.id!);
    if (data.type === 'result') {
      run.resolve(JSON.parse(data.json ?? '{}') as CSharpResult);
    } else {
      // The runtime is dead after this (e.g. "Program terminated with exit(1)"): start fresh next time.
      run.reject(new Error(CRASH_ERROR));
      this.stop(new Error(CRASH_ERROR));
    }
  }
}

/** The one C# engine of the page. */
export const csharp = new CSharpEngine();
