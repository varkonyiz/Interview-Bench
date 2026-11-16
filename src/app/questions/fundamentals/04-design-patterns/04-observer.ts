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
} satisfies Question;
