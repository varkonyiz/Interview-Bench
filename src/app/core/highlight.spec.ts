import { highlight } from './highlight';

describe('highlight', () => {
  it('marks keywords, strings, numbers, comments and decorators', () => {
    expect(highlight('const a = 1;')).toBe(
      '<span class="tok-k">const</span> a = <span class="tok-n">1</span>;',
    );
    expect(highlight(`'hi' // note`)).toBe(
      `<span class="tok-s">'hi'</span> <span class="tok-c">// note</span>`,
    );
    expect(highlight('@Component()')).toBe('<span class="tok-d">@Component</span>()');
  });

  it('does not highlight inside strings and comments', () => {
    expect(highlight(`'const 1'`)).toBe(`<span class="tok-s">'const 1'</span>`);
    expect(highlight('// let it be')).toBe('<span class="tok-c">// let it be</span>');
  });

  it('knows the keywords of each language', () => {
    expect(highlight('foreach', 'csharp')).toBe('<span class="tok-k">foreach</span>');
    expect(highlight('foreach', 'ts')).toBe('foreach');
  });

  it('escapes HTML', () => {
    expect(highlight('a < b && `<p>`')).toBe(
      'a &lt; b &amp;&amp; <span class="tok-s">`&lt;p&gt;`</span>',
    );
  });
});
