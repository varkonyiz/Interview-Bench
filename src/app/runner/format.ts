/** Formats a value like the browser console would, as readable text. */
export function format(value: unknown, nested = false, seen = new Set<unknown>()): string {
  if (typeof value === 'string') return nested ? `'${value}'` : value;
  if (typeof value === 'bigint') return `${value}n`;
  if (typeof value === 'function') return value.name ? `[Function ${value.name}]` : '[Function]';
  if (typeof value !== 'object' || value === null) return String(value);
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  if (value instanceof Date) return isNaN(+value) ? 'Invalid Date' : value.toISOString();
  if (value instanceof Promise) return 'Promise { … }';
  if (seen.has(value)) return '[Circular]';
  seen.add(value);
  const inner = (v: unknown) => format(v, true, seen);
  let text: string;
  if (Array.isArray(value)) {
    text = `[${value.map(inner).join(', ')}]`;
  } else if (value instanceof Map) {
    text = `Map(${value.size}) {${[...value].map(([k, v]) => `${inner(k)} => ${inner(v)}`).join(', ')}}`;
  } else if (value instanceof Set) {
    text = `Set(${value.size}) {${[...value].map(inner).join(', ')}}`;
  } else {
    const name = value.constructor?.name;
    const prefix = name && name !== 'Object' ? `${name} ` : '';
    const props = Object.entries(value).map(([k, v]) => `${k}: ${inner(v)}`);
    text = props.length ? `${prefix}{ ${props.join(', ')} }` : `${prefix}{}`;
  }
  seen.delete(value);
  return text;
}
