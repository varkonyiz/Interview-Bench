import { Question } from '../../../core/question';

export default {
  slug: 'replace-the-if-chain',
  title: 'Replace the if chain',
  kind: 'ts',
  question:
    'A new country is added every month. Change the code so that adding a country does not touch `shippingCost`.',
  code: `function shippingCost(country: string, weight: number): number {
  if (country === 'HU') return 5 + weight * 1;
  if (country === 'DE') return 8 + weight * 1.5;
  if (country === 'US') return 20 + weight * 3;
  throw new Error('We do not ship to ' + country);
}

console.log(shippingCost('HU', 2), shippingCost('DE', 2), shippingCost('US', 2));
// expected: 7 11 26`,
  hint: 'What differs between the countries? Could that be data instead of code?',
  answer: [
    'Watch for: seeing that only two numbers differ, so a lookup table is enough.',
    'A strategy per country (a function or class) is right when the rules really differ.',
    'Follow-ups: which principle is this? (open/closed) Where could the table come from later?',
  ],
  solution: `const RATES: Record<string, { base: number; perKg: number }> = {
  HU: { base: 5, perKg: 1 },
  DE: { base: 8, perKg: 1.5 },
  US: { base: 20, perKg: 3 },
};

function shippingCost(country: string, weight: number): number {
  const rate = RATES[country];
  if (!rate) throw new Error('We do not ship to ' + country);
  return rate.base + weight * rate.perKg;
}`,
  alternatives: [
    {
      kind: 'csharp',
      code: `double ShippingCost(string country, double weight)
{
    if (country == "HU") return 5 + weight * 1;
    if (country == "DE") return 8 + weight * 1.5;
    if (country == "US") return 20 + weight * 3;
    throw new ArgumentException("We do not ship to " + country);
}

Console.WriteLine($"{ShippingCost("HU", 2)} {ShippingCost("DE", 2)} {ShippingCost("US", 2)}");
// expected: 7 11 26`,
      question:
        'A new country is added every month. Change the code so that adding a country does not touch `ShippingCost`.',
      solution: `var rates = new Dictionary<string, (double Base, double PerKg)>
{
    ["HU"] = (5, 1),
    ["DE"] = (8, 1.5),
    ["US"] = (20, 3),
};

double ShippingCost(string country, double weight) =>
    rates.TryGetValue(country, out var rate)
        ? rate.Base + weight * rate.PerKg
        : throw new ArgumentException("We do not ship to " + country);`,
    },
  ],
} satisfies Question;
