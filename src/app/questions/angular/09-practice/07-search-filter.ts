import { Question } from '../../../core/question';

export default {
  slug: 'search-filter',
  title: 'Filter a list',
  kind: 'angular',
  level: 'junior',
  question:
    'Add a search box: show only the users whose name contains the text. Show "No users found" when the list is empty.',
  code: `interface User { id: number; name: string; role: string; }

@Component({
  template: \`@for (user of users.value(); track user.id) {
      <li>{{ user.name }} – {{ user.role }}</li>
    }\`,
})
class App {
  users = httpResource<User[]>(() => 'data/users.json', { defaultValue: [] });
}`,
  hint: 'Keep the search text in a signal. The visible list is a `computed` of the users and the text.',
  answer: [
    'Watch for: a `search` signal plus a `computed` list. No copy of the list that is updated by hand.',
    'Watch for: `@empty`, and ignoring upper and lower case.',
    'Follow-ups: what if the list had 100 000 users? What if the server did the filtering?',
  ],
  solution: `@Component({
  imports: [FormsModule],
  template: \`<input [(ngModel)]="search" placeholder="Search" />
    @for (user of visible(); track user.id) {
      <li>{{ user.name }} – {{ user.role }}</li>
    } @empty { <li>No users found</li> }\`,
})
class App {
  users = httpResource<User[]>(() => 'data/users.json', { defaultValue: [] });
  search = signal('');
  visible = computed(() => {
    const text = this.search().toLowerCase();
    return this.users.value().filter((user) => user.name.toLowerCase().includes(text));
  });
}`,
} satisfies Question;
