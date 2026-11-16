import { Question } from '../../../core/question';

export default {
  slug: 'http-resource',
  title: 'httpResource',
  kind: 'angular',
  level: 'junior',
  question:
    'Compare with "Loading data with HttpClient". What is missing here, and when is the request sent?',
  code: `interface User { id: number; name: string; role: string; }
@Component({
  template: \`<button (click)="role.set('designer')">Designers</button> @if (users.isLoading()) { Loading… }
    @for (user of visible(); track user.id) { <li>{{ user.name }} ({{ user.role }})</li> }\`,
})
class App {
  role = signal('developer');
  users = httpResource<User[]>(() => 'data/users.json', { defaultValue: [] });
  visible = computed(() => this.users.value().filter((user) => user.role === this.role()));
}`,
  hint: 'Look for `subscribe`.',
  answer: [
    'There is no `subscribe` and no click to start it: the request is sent as soon as the resource is created.',
    'The result is a signal, so `computed` can filter it. `defaultValue` avoids `undefined` while loading.',
    'If the URL function reads a signal, a change of this signal sends a new request.',
    'Use it for reading data (GET). For saving data we still call `HttpClient` directly.',
  ],
} satisfies Question;
