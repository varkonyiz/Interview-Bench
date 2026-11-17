import { CheckDefinition, Startup } from './startup';

const works = (title: string): CheckDefinition => ({ title, detail: '', test: async () => {} });

describe('Startup', () => {
  it('runs all checks and closes by itself when everything works', async () => {
    vi.useFakeTimers();
    try {
      const startup = new Startup([works('a'), works('b')], 100);
      await startup.run();
      expect(startup.completed()).toBe(2);
      expect(startup.ready()).toBe(true);
      expect(startup.checks.every((check) => check.seconds() !== null)).toBe(true);
      expect(startup.dismissed()).toBe(false);
      vi.advanceTimersByTime(100);
      expect(startup.dismissed()).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  it('shows a failing check with its message and stays open', async () => {
    const startup = new Startup(
      [
        works('a'),
        { title: 'b', detail: '', test: async () => Promise.reject(new Error('cannot load')) },
      ],
      0,
    );
    vi.spyOn(console, 'error').mockImplementation(() => {});
    await startup.run();
    expect(startup.ready()).toBe(false);
    expect(startup.failed().map((check) => check.error())).toEqual(['cannot load']);
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(startup.dismissed()).toBe(false);
  });

  it('runs only the failed checks again', async () => {
    let attempts = 0;
    let passing = 0;
    const flaky: CheckDefinition = {
      title: 'flaky',
      detail: '',
      test: async () => {
        if (++attempts === 1) throw new Error('first time fails');
      },
    };
    const counted: CheckDefinition = { title: 'ok', detail: '', test: async () => void passing++ };
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const startup = new Startup([counted, flaky], 0);
    await startup.run();
    expect(startup.failed().length).toBe(1);
    await startup.run();
    expect(startup.ready()).toBe(true);
    expect(passing).toBe(1);
    expect(attempts).toBe(2);
  });

  it('can be closed before the checks finish', () => {
    const startup = new Startup([{ title: 'slow', detail: '', test: () => new Promise(() => {}) }]);
    startup.run();
    expect(startup.running()).toBe(true);
    startup.dismiss();
    expect(startup.dismissed()).toBe(true);
  });
});
