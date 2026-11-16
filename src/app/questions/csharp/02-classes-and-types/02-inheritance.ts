import { Question } from '../../../core/question';

export default {
  slug: 'inheritance',
  title: 'Inheritance: virtual and override',
  kind: 'csharp',
  question: 'The variable has the type `Animal`, the object is a `Dog`. Which methods are called?',
  code: `Animal pet = new Dog();
Console.WriteLine($"{pet.Speak()} {pet.Name()}");
class Animal {
    public virtual string Speak() => "...";
    public string Name() => "Animal";
}
class Dog : Animal {
    public override string Speak() => "Woof";
    public new string Name() => "Dog";
}`,
  hint: 'Only one of the two methods is `virtual`.',
  answer: [
    'Prints `Woof Animal`.',
    '`virtual` + `override`: the type of the object decides at runtime. This is polymorphism.',
    '`Name` is not virtual: the type of the variable decides at compile time. `new` only hides the method.',
    'Hiding with `new` is almost always a mistake. Follow-up: what are `abstract` and `sealed` for?',
  ],
} satisfies Question;
