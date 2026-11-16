import { LogLine, Sandbox } from './sandbox';

describe('Sandbox', () => {
  let lines: LogLine[];
  let sandbox: Sandbox;

  beforeEach(() => {
    lines = [];
    sandbox = new Sandbox((line) => lines.push(line));
  });
  afterEach(() => vi.useRealTimers());

  it('captures console output', () => {
    sandbox.run(`console.log('a', 1, [2]); console.error('oops');`);
    expect(lines).toEqual([
      { level: 'log', text: 'a 1 [2]' },
      { level: 'error', text: 'oops' },
    ]);
  });

  it('gives the code extra variables, which it may shadow', () => {
    expect(sandbox.run('return value * 2;', { value: 21 })).toBe(42);
    expect(sandbox.run('const value = 1; return value;', { value: 21 })).toBe(1);
  });

  it('supports top-level await in async mode', async () => {
    await sandbox.run(`console.log(await Promise.resolve('later'));`, {}, true);
    expect(lines).toEqual([{ level: 'log', text: 'later' }]);
  });

  it('stops timers and output after dispose', () => {
    vi.useFakeTimers();
    sandbox.run(`setInterval(() => console.log('tick'), 100);`);
    vi.advanceTimersByTime(250);
    sandbox.dispose();
    vi.advanceTimersByTime(500);
    sandbox.console.log('ignored');
    expect(lines.map((line) => line.text)).toEqual(['tick', 'tick']);
  });
});
