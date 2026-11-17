import { Question } from '../../../core/question';

export default {
  slug: 'composition',
  title: 'Composition over inheritance',
  kind: 'ts',
  question:
    'How does `Car` get its abilities? What would the inheritance version look like, and what is its problem?',
  code: `class Engine { start() { return 'engine on'; } }
class Radio { play() { return 'music on'; } }

class Car {
  constructor(private engine: Engine, private radio?: Radio) {}
  start() { return [this.engine.start(), this.radio?.play() ?? 'silence'].join(', '); }
}
console.log(new Car(new Engine(), new Radio()).start());
console.log(new Car(new Engine()).start());`,
  hint: '"A car is an engine" or "a car has an engine"?',
  answer: [
    'Composition: an object is built from other objects ("has a"). Inheritance means "is a".',
    'Prints `engine on, music on` and `engine on, silence`.',
    'With inheritance we would need `CarWithRadio`, `ElectricCarWithRadio`, ... one class per combination.',
    'Rule of thumb: prefer composition. Use inheritance only for a real "is a" relation.',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `Console.WriteLine(new Car(new Engine(), new Radio()).Start());
Console.WriteLine(new Car(new Engine()).Start());

class Engine { public string Start() => "engine on"; }
class Radio { public string Play() => "music on"; }
class Car(Engine engine, Radio? radio = null)
{
    public string Start() => $"{engine.Start()}, {radio?.Play() ?? "silence"}";
}`,
    },
  ],
} satisfies Question;
