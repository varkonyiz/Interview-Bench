import { Question } from '../../../core/question';

export default {
  slug: 'classes-and-properties',
  title: 'Classes and properties',
  kind: 'csharp',
  question:
    'What are the three members of `User`? What is printed, and what happens when you uncomment line 2?',
  code: `var user = new User("Anna") { Age = 17 };
// user.Name = "Ben";
user.Age++;
Console.WriteLine($"{user.Name} is {user.Age}, adult: {user.IsAdult}");

class User(string name) {
    public string Name { get; } = name;
    public int Age { get; set; }
    public bool IsAdult => Age >= 18;
}`,
  hint: 'Look at what is between the braces of each property: `get`, `set`, or neither.',
  answer: [
    'Prints `Anna is 18, adult: True`.',
    '`Name` has only `get`: it can be set when the object is created, never later. Line 2 is a compile error.',
    '`Age` has `get` and `set`. `IsAdult` is calculated on every read and stores nothing.',
    '`class User(string name)` is a primary constructor. `{ Age = 17 }` is an object initializer.',
    'Follow-up: why properties instead of public fields?',
  ],
} satisfies Question;
