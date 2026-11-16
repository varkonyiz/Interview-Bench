import { Question } from '../../../core/question';

export default {
  slug: 'http-client',
  title: 'Loading data with HttpClient',
  kind: 'angular',
  question: 'When is the request sent? What does `http.get` return, and what is `<User[]>` for?',
  code: `interface User { id: number; name: string; }
@Component({
  template: \`<button (click)="load()">Load users</button>
    @for (user of users(); track user.id) { <li>{{ user.name }}</li> }\`,
})
class App {
  http = inject(HttpClient);
  users = signal<User[]>([]);
  load() { this.http.get<User[]>('data/users.json').subscribe((list) => this.users.set(list)); }
}`,
  hint: 'Remove `.subscribe(...)` and look at the Network tab.',
  answer: [
    '`http.get` returns an observable. The request is sent only when we subscribe.',
    '`<User[]>` tells TypeScript what we expect. It is not checked: the server can send anything.',
    'The response is parsed from JSON for us. The observable emits once and completes.',
    'Follow-ups: where do we handle errors? What should the user see while loading?',
    'Usually the call lives in a service, and the app needs `provideHttpClient()`.',
  ],
} satisfies Question;
