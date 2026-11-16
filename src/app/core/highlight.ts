export type Language = 'ts' | 'csharp';

const KEYWORDS: Record<Language, string> = {
  ts: 'abstract|as|async|await|break|case|catch|class|const|constructor|continue|default|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|set|static|switch|this|throw|try|type|typeof|var|while|true|false|null|undefined',
  csharp:
    'abstract|as|async|await|base|bool|break|case|catch|char|class|const|continue|decimal|default|do|double|else|enum|false|field|finally|float|for|foreach|get|if|in|init|int|interface|internal|is|long|namespace|new|null|object|out|override|private|protected|public|readonly|record|ref|required|return|sealed|set|static|string|struct|switch|this|throw|true|try|using|var|virtual|void|when|while|with',
};

const tokens = (keywords: string) =>
  new RegExp(
    [
      '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)', // 1 comment
      '(`(?:\\\\[\\s\\S]|[^`\\\\])*`|\'(?:\\\\.|[^\'\\\\\\n])*\'|"(?:\\\\.|[^"\\\\\\n])*")', // 2 string
      '(@[A-Za-z_]\\w*)', // 3 decorator
      `\\b(${keywords})\\b`, // 4 keyword
      '\\b(\\d[\\d_.]*)\\b', // 5 number
    ].join('|'),
    'g',
  );

const TOKENS: Record<Language, RegExp> = {
  ts: tokens(KEYWORDS.ts),
  csharp: tokens(KEYWORDS.csharp),
};

const CLASSES = ['', 'c', 's', 'd', 'k', 'n'];

export function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Tiny highlighter: returns HTML with `<span class="tok-x">` tokens. */
export function highlight(code: string, language: Language = 'ts'): string {
  let html = '';
  let last = 0;
  for (const match of code.matchAll(TOKENS[language])) {
    const group = match.findIndex((value, i) => i > 0 && value !== undefined);
    html += escapeHtml(code.slice(last, match.index));
    html += `<span class="tok-${CLASSES[group]}">${escapeHtml(match[0])}</span>`;
    last = match.index + match[0].length;
  }
  return html + escapeHtml(code.slice(last));
}
