import { format } from './format';

export type LogLevel = 'log' | 'warn' | 'error';

export interface LogLine {
  level: LogLevel;
  text: string;
}

/** Everything one run may touch: its own console and timers that we can stop on the next run. */
export class Sandbox {
  private readonly timers = new Set<number>();
  private active = true;

  constructor(private readonly write: (line: LogLine) => void) {}

  readonly console = {
    log: (...args: unknown[]) => this.print('log', args),
    info: (...args: unknown[]) => this.print('log', args),
    debug: (...args: unknown[]) => this.print('log', args),
    warn: (...args: unknown[]) => this.print('warn', args),
    error: (...args: unknown[]) => this.print('error', args),
  };

  readonly setTimeout = (fn: (...args: unknown[]) => void, ms?: number, ...args: unknown[]) =>
    this.track(window.setTimeout(fn, ms, ...args));

  readonly setInterval = (fn: (...args: unknown[]) => void, ms?: number, ...args: unknown[]) =>
    this.track(window.setInterval(fn, ms, ...args));

  print(level: LogLevel, args: unknown[]): void {
    if (this.active) this.write({ level, text: args.map((arg) => format(arg)).join(' ') });
  }

  /**
   * Runs compiled JavaScript. `scope` holds extra variables the code can use.
   * With `async` the code may use `await` at the top level, and a promise is returned.
   */
  run(js: string, scope: Record<string, unknown> = {}, async = false): unknown {
    const all: Record<string, unknown> = {
      ...scope,
      console: this.console,
      setTimeout: this.setTimeout,
      setInterval: this.setInterval,
    };
    // The inner block lets the code declare names that also exist in the scope.
    const body = async ? `return (async () => {\n${js}\n})();` : `{\n${js}\n}`;
    return new Function(...Object.keys(all), `'use strict';\n${body}`)(...Object.values(all));
  }

  dispose(): void {
    this.active = false;
    for (const id of this.timers) {
      window.clearTimeout(id);
      window.clearInterval(id);
    }
  }

  private track(id: number): number {
    this.timers.add(id);
    return id;
  }
}
