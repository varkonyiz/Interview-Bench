import { Injectable, computed, signal } from '@angular/core';
import { testAngular, testCSharp, testTypeScript } from '../runner/self-test';

export type CheckState = 'waiting' | 'running' | 'ok' | 'failed';

export interface CheckDefinition {
  title: string;
  /** What is loaded, shown under the title. */
  detail: string;
  /** Loads the part and proves that it works. Throws with a readable message when it does not. */
  test: () => Promise<void>;
}

export class Check {
  readonly state = signal<CheckState>('waiting');
  readonly error = signal('');
  readonly seconds = signal<number | null>(null);

  constructor(readonly definition: CheckDefinition) {}
}

export const CHECKS: CheckDefinition[] = [
  {
    title: 'TypeScript compiler',
    detail: 'Type check and run TypeScript (about 9 MB)',
    test: testTypeScript,
  },
  {
    title: 'Angular compiler',
    detail: 'Compile and show Angular components',
    test: testAngular,
  },
  {
    title: 'C# compiler and .NET runtime',
    detail: 'Compile and run C# (about 40 MB, fast after the first time)',
    test: testCSharp,
  },
];

/**
 * Prepares the page before the interview starts: loads every compiler once and runs a tiny program
 * with each, so that the first Run of a question is fast and a broken part shows up right away.
 */
@Injectable({ providedIn: 'root', useFactory: () => new Startup(CHECKS) })
export class Startup {
  readonly checks: Check[];
  /** True when the startup screen is closed. */
  readonly dismissed = signal(false);
  readonly completed = computed(() => this.checks.filter((check) => check.state() === 'ok').length);
  readonly failed = computed(() => this.checks.filter((check) => check.state() === 'failed'));
  readonly running = computed(() => this.checks.some((check) => check.state() === 'running'));
  readonly ready = computed(() => this.completed() === this.checks.length);

  constructor(
    definitions: CheckDefinition[],
    /** How long "Ready" is shown before the screen closes by itself. */
    private readonly closeDelayMs = 700,
  ) {
    this.checks = definitions.map((definition) => new Check(definition));
  }

  /** Runs every check that has not passed yet, all at the same time. */
  async run(): Promise<void> {
    const todo = this.checks.filter(
      (check) => check.state() === 'waiting' || check.state() === 'failed',
    );
    await Promise.all(todo.map((check) => this.runOne(check)));
    if (this.ready() && !this.dismissed()) setTimeout(() => this.dismiss(), this.closeDelayMs);
  }

  dismiss(): void {
    this.dismissed.set(true);
  }

  private async runOne(check: Check): Promise<void> {
    check.state.set('running');
    check.error.set('');
    check.seconds.set(null);
    const start = performance.now();
    try {
      await check.definition.test();
      check.state.set('ok');
    } catch (error) {
      console.error(error);
      check.error.set(error instanceof Error ? error.message : String(error));
      check.state.set('failed');
    }
    check.seconds.set(Math.round((performance.now() - start) / 100) / 10);
  }
}
