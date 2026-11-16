const KEYWORDS =
  'abstract|as|async|await|break|case|catch|class|const|constructor|continue|default|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|set|static|switch|this|throw|try|type|typeof|var|while|true|false|null|undefined';

const TOKEN = new RegExp(
  [
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)', // 1 comment
    '(`(?:\\\\[\\s\\S]|[^`\\\\])*`|\'(?:\\\\.|[^\'\\\\\\n])*\'|"(?:\\\\.|[^"\\\\\\n])*")', // 2 string
    '(@[A-Za-z_]\\w*)', // 3 decorator
    `\\b(${KEYWORDS})\\b`, // 4 keyword
    '\\b(\\d[\\d_.]*)\\b', // 5 number
  ].join('|'),
  'g',
);

const CLASSES = ['', 'c', 's', 'd', 'k', 'n'];

export function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Tiny TypeScript highlighter: returns HTML with `<span class="tok-x">` tokens. */
export function highlight(code: string): string {
  let html = '';
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    const group = match.findIndex((value, i) => i > 0 && value !== undefined);
    html += escapeHtml(code.slice(last, match.index));
    html += `<span class="tok-${CLASSES[group]}">${escapeHtml(match[0])}</span>`;
    last = match.index + match[0].length;
  }
  return html + escapeHtml(code.slice(last));
}
