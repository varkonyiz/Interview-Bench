import { format } from './format';

describe('format', () => {
  it('prints primitives', () => {
    expect(format('text')).toBe('text');
    expect(format(42)).toBe('42');
    expect(format(undefined)).toBe('undefined');
    expect(format(null)).toBe('null');
  });

  it('prints arrays and objects, with quotes around nested strings', () => {
    expect(format([1, 'a', null])).toBe(`[1, 'a', null]`);
    expect(format({ id: 1, tags: ['x'] })).toBe(`{ id: 1, tags: ['x'] }`);
    expect(format({})).toBe('{}');
  });

  it('prints class names, errors, maps, sets and functions', () => {
    class Point {
      x = 1;
    }
    expect(format(new Point())).toBe('Point { x: 1 }');
    expect(format(new TypeError('bad'))).toBe('TypeError: bad');
    expect(format(new Map([['a', 1]]))).toBe(`Map(1) {'a' => 1}`);
    expect(format(new Set([1, 2]))).toBe('Set(2) {1, 2}');
    expect(format(function hello() {})).toBe('[Function hello]');
  });

  it('survives circular references', () => {
    const node: Record<string, unknown> = { name: 'a' };
    node['self'] = node;
    expect(format(node)).toBe(`{ name: 'a', self: [Circular] }`);
  });
});
