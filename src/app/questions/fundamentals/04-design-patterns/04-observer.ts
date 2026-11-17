import { Question } from '../../../core/question';

export default {
  slug: 'observer',
  title: 'Observer',
  kind: 'ts',
  question: 'Who reads which issue? What does the newsletter know about its readers?',
  code: `class Newsletter {
  private listeners: ((news: string) => void)[] = [];
  subscribe(listener: (news: string) => void) { this.listeners.push(listener); }
  publish(news: string) { this.listeners.forEach((listener) => listener(news)); }
}
const newsletter = new Newsletter();
newsletter.subscribe((news) => console.log('Anna reads: ' + news));
newsletter.publish('first issue');
newsletter.subscribe((news) => console.log('Ben reads: ' + news));
newsletter.publish('second issue');`,
  hint: 'Ben subscribes after the first issue was sent.',
  answer: [
    'Anna reads both issues, Ben only the second.',
    'Observer: one side publishes, any number of listeners react. The publisher does not know who they are.',
    'We use it every day: DOM events, `EventEmitter`, RxJS observables, signals.',
    'Follow-up: what is missing here? (unsubscribe; forgotten listeners are a classic memory leak)',
  ],
  alternatives: [
    {
      kind: 'csharp',
      code: `var newsletter = new Newsletter();
newsletter.Published += news => Console.WriteLine("Anna reads: " + news);
newsletter.Publish("first issue");
newsletter.Published += news => Console.WriteLine("Ben reads: " + news);
newsletter.Publish("second issue");
class Newsletter
{
    public event Action<string>? Published;
    public void Publish(string news) => Published?.Invoke(news);
}`,
      answer: [
        'Anna reads both issues, Ben only the second.',
        'Observer: one side publishes, any number of listeners react. The publisher does not know who they are.',
        'C# has the pattern built in: `event` and `+=`. We meet it in UI events, `INotifyPropertyChanged` and `IObservable<T>`.',
        'Follow-up: what is missing here? (unsubscribe with `-=`; forgotten handlers are a classic memory leak)',
      ],
    },
  ],
} satisfies Question;
