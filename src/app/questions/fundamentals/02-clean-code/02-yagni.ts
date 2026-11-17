import { Question } from '../../../core/question';

export default {
  slug: 'yagni',
  title: 'YAGNI: you are not going to need it',
  kind: 'ts',
  question:
    'The app calls this function in exactly one place. What do you think about the function?',
  code: `type Options = { currency?: string; cache?: Map<number, string>; plugins?: Function[] };
function formatPrice(price: number, options: Options = {}) {
  const cached = options.cache?.get(price);
  if (cached) return cached;
  let text = price.toFixed(2) + ' ' + (options.currency ?? 'EUR');
  for (const plugin of options.plugins ?? []) text = plugin(text);
  return text;
}
console.log(formatPrice(5)); // the only call in the whole app`,
  hint: 'Which lines are needed for the one call that exists?',
  answer: [
    'Prints `5.00 EUR`. One line of the function would be enough for that.',
    'YAGNI: do not build features "for later". Later often never comes, or needs something different.',
    'Unused flexibility still costs: it must be read, tested and maintained.',
    'Build the simple version now. Extend it when a real need shows up.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `Console.WriteLine(FormatPrice(5)); // the only call in the whole app

string FormatPrice(decimal price, string currency = "EUR",
    Dictionary<decimal, string>? cache = null, List<Func<string, string>>? plugins = null)
{
    if (cache?.TryGetValue(price, out var cached) == true) return cached;
    var text = price.ToString("F2") + " " + currency;
    foreach (var plugin in plugins ?? []) text = plugin(text);
    return text;
}`,
    },
  ],
} satisfies Question;
