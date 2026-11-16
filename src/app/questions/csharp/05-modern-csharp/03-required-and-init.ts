import { Question } from '../../../core/question';

export default {
  slug: 'required-and-init',
  title: 'required and init',
  kind: 'csharp',
  question:
    'What do `required` and `init` guarantee? Uncomment line 2, then line 3: what does the compiler say?',
  code: `var user = new User { Name = "Anna" };
// user.Name = "Ben";
// var empty = new User();
Console.WriteLine(user);

record User
{
    public required string Name { get; init; }
    public string Role { get; init; } = "guest";
}`,
  hint: 'One keyword is about creating the object, the other about changing it later.',
  answer: [
    'Prints `User { Name = Anna, Role = guest }`.',
    '`init` allows setting the property only while the object is created. Line 2 is a compile error.',
    '`required` forces the caller to set it. Line 3 is a compile error.',
    'Together: an object that is always complete and never changes, without writing a constructor.',
  ],
} satisfies Question;
