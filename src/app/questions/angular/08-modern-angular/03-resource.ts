import { Question } from '../../../core/question';

export default {
  slug: 'resource',
  title: 'resource: async data as a signal',
  kind: 'angular',
  level: 'junior',
  question: 'What happens when we click "Next"? Which code starts the loading?',
  code: `const fakeApi = (id: number) => new Promise<string>((done) => setTimeout(() => done('User #' + id), 800));
@Component({
  template: \`<button (click)="id.update(next)">Next</button>
    <p>{{ user.isLoading() ? 'Loading…' : user.value() }}</p>\`,
})
class App {
  id = signal(1);
  next = (id: number) => id + 1;
  user = resource({ params: () => this.id(), loader: ({ params }) => fakeApi(params) });
}`,
  hint: 'Nobody calls the loader directly. It follows a signal.',
  answer: [
    'A resource loads async data and offers it as signals: `value()`, `isLoading()`, `error()`.',
    'When a signal read in `params` changes, the loader runs again. An outdated response is ignored.',
    'No manual subscribe, no loading flag, no race conditions to handle.',
    "For HTTP there is `httpResource(() => '/api/users/' + id())`, built on `HttpClient`.",
  ],
} satisfies Question;
