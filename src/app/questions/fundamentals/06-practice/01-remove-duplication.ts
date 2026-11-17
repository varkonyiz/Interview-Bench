import { Question } from '../../../core/question';

export default {
  slug: 'remove-duplication',
  title: 'Remove the duplication',
  kind: 'ts',
  question: 'Refactor this code so that the rules exist only once. The output must stay the same.',
  code: `function validateUser(name: string, email: string): string[] {
  const errors: string[] = [];
  if (name.trim().length === 0) errors.push('name is required');
  if (name.trim().length > 20) errors.push('name is too long');
  if (email.trim().length === 0) errors.push('email is required');
  if (email.trim().length > 20) errors.push('email is too long');
  return errors;
}
console.log(validateUser('', 'a-very-long-address@example.com'));
// expected: ['name is required', 'email is too long']`,
  hint: 'Which part is the same for both fields, and which part differs?',
  answer: [
    'Watch for: running the code first, small steps, running again after each step.',
    'Watch for: good names for the new function and its parameters.',
    'Follow-up: a third field should allow 50 characters. How easy is that now?',
  ],
  solution: `function validateText(label: string, value: string, max = 20): string[] {
  const length = value.trim().length;
  if (length === 0) return [label + ' is required'];
  if (length > max) return [label + ' is too long'];
  return [];
}

function validateUser(name: string, email: string): string[] {
  return [...validateText('name', name), ...validateText('email', email)];
}`,
  alternatives: [
    {
      kind: 'csharp',
      code: `List<string> ValidateUser(string name, string email)
{
    var errors = new List<string>();
    if (name.Trim().Length == 0) errors.Add("name is required");
    if (name.Trim().Length > 20) errors.Add("name is too long");
    if (email.Trim().Length == 0) errors.Add("email is required");
    if (email.Trim().Length > 20) errors.Add("email is too long");
    return errors;
}
Console.WriteLine(string.Join(", ", ValidateUser("", "a-very-long-address@example.com")));
// expected: name is required, email is too long`,
      solution: `List<string> ValidateText(string label, string value, int max = 20)
{
    var length = value.Trim().Length;
    if (length == 0) return [label + " is required"];
    if (length > max) return [label + " is too long"];
    return [];
}

List<string> ValidateUser(string name, string email) =>
    [.. ValidateText("name", name), .. ValidateText("email", email)];`,
    },
  ],
} satisfies Question;
