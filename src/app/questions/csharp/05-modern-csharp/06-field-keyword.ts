import { Question } from '../../../core/question';

export default {
  slug: 'field-keyword',
  title: 'Properties with logic: the field keyword',
  kind: 'csharp',
  level: 'junior',
  question:
    'What does the setter do? What is `field`, and what did we have to write before it existed?',
  code: `var product = new Product { Name = "  Laptop ", Price = -5 };
Console.WriteLine($"[{product.Name}] costs {product.Price}");

class Product
{
    public string Name { get; set => field = value.Trim(); } = "";
    public decimal Price { get; set => field = Math.Max(0, value); }
}`,
  hint: 'Every auto-property has a hidden variable that stores its value.',
  answer: [
    'Prints `[Laptop] costs 0`.',
    'A setter can check or clean the incoming `value` before storing it.',
    '`field` (C# 14) is the hidden backing field that the compiler creates for the property.',
    'Before, we had to declare it by hand: `private string _name = "";` and write both `get` and `set`.',
  ],
} satisfies Question;
