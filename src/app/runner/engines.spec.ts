import { CRASH_ERROR, CSharpEngine, StoppedError } from './engines';

/** Plays the part of csharp/worker.js. The test decides what the "runtime" answers. */
class FakeWorker extends EventTarget {
  static all: FakeWorker[] = [];
  readonly posted: { type: string; id: number; code: string }[] = [];
  terminated = false;

  constructor() {
    super();
    FakeWorker.all.push(this);
  }

  postMessage(message: { type: string; id: number; code: string }): void {
    this.posted.push(message);
  }

  terminate(): void {
    this.terminated = true;
  }

  send(data: object): void {
    this.dispatchEvent(new MessageEvent('message', { data }));
  }

  crash(message: string): void {
    this.dispatchEvent(new ErrorEvent('error', { message, cancelable: true }));
  }
}

const createWorker = () => new FakeWorker() as unknown as Worker;
const lastWorker = () => FakeWorker.all[FakeWorker.all.length - 1];
const tick = () => new Promise((resolve) => setTimeout(resolve));

describe('CSharpEngine', () => {
  let engines: CSharpEngine[] = [];

  beforeEach(() => {
    FakeWorker.all = [];
    engines = [];
  });

  // A run left unfinished would be rejected later by its timeout, in the middle of another test file
  // (this failed the release on the slower CI machine). Every test must finish or stop its runs.
  afterEach(() => {
    expect(engines.filter((engine) => engine.running).length, 'runs left unfinished').toBe(0);
  });

  async function startedEngine(timeoutMs = 1000) {
    const engine = new CSharpEngine(createWorker, timeoutMs, 1000);
    engines.push(engine);
    const started = engine.start();
    lastWorker().send({ type: 'ready' });
    await started;
    return engine;
  }

  it('runs a program and streams its output', async () => {
    const engine = await startedEngine();
    const lines: string[] = [];
    const result = engine.run('Console.WriteLine(2);', (level, text) =>
      lines.push(`${level}: ${text}`),
    );
    await tick();
    const { id } = lastWorker().posted[0];
    lastWorker().send({ type: 'write', id, level: 'log', text: '2' });
    lastWorker().send({ type: 'result', id, json: '{"diagnostics":[],"ran":true}' });
    expect(await result).toEqual({ diagnostics: [], ran: true });
    expect(lines).toEqual(['log: 2']);
    expect(engine.running).toBe(false);
  });

  it('starts only one worker for several runs', async () => {
    const engine = await startedEngine();
    const runs = [engine.run('a', () => {}), engine.run('b', () => {})];
    await tick();
    expect(FakeWorker.all.length).toBe(1);
    expect(lastWorker().posted.map((m) => m.code)).toEqual(['a', 'b']);
    engine.stop();
    for (const run of runs) await expect(run).rejects.toBeInstanceOf(StoppedError);
  });

  it('replaces the worker after a program crashed the runtime', async () => {
    const engine = await startedEngine();
    const crashed = engine.run('int F() => F(); F();', () => {});
    await tick();
    const first = lastWorker();
    first.send({
      type: 'error',
      id: first.posted[0].id,
      message: 'Program terminated with exit(1)',
    });
    await expect(crashed).rejects.toThrow(CRASH_ERROR);
    expect(first.terminated).toBe(true);

    const next = engine.run('Console.WriteLine(1);', () => {});
    expect(FakeWorker.all.length).toBe(2);
    lastWorker().send({ type: 'ready' });
    await tick();
    lastWorker().send({
      type: 'result',
      id: lastWorker().posted[0].id,
      json: '{"diagnostics":[],"ran":true}',
    });
    expect((await next).ran).toBe(true);
  });

  it('stops a program that runs too long', async () => {
    const engine = await startedEngine(50);
    const endless = engine.run('while (true) { }', () => {});
    await expect(endless).rejects.toThrow('Stopped after');
    expect(lastWorker().terminated).toBe(true);
  });

  it('stops a running program on request', async () => {
    const engine = await startedEngine();
    const run = engine.run('await Task.Delay(10000);', () => {});
    await tick();
    engine.stop();
    await expect(run).rejects.toBeInstanceOf(StoppedError);
    expect(lastWorker().terminated).toBe(true);
  });

  it('reports a worker that cannot start, and tries again next time', async () => {
    const engine = new CSharpEngine(createWorker, 1000, 1000);
    const first = engine.start();
    lastWorker().crash('404 Not Found');
    await expect(first).rejects.toThrow('npm run build:csharp');

    const second = engine.start();
    expect(FakeWorker.all.length).toBe(2);
    lastWorker().send({ type: 'ready' });
    await expect(second).resolves.toBeUndefined();
  });

  it('reports a runtime that fails while starting', async () => {
    const engine = new CSharpEngine(createWorker, 1000, 1000);
    const start = engine.start();
    lastWorker().send({ type: 'failed', message: 'out of memory' });
    await expect(start).rejects.toThrow('out of memory');
  });

  it('gives up when the worker does not answer', async () => {
    const engine = new CSharpEngine(createWorker, 1000, 20);
    await expect(engine.start()).rejects.toThrow('no answer in time');
  });
});
