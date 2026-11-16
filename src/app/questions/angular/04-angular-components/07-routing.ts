import { Question } from '../../../core/question';

export default {
  slug: 'routing',
  title: 'Routing',
  kind: 'angular',
  question: 'What happens when we click the links? How does `User` get the `id`?',
  code: `@Component({ template: \`<p>Home page</p>\` }) class Home {}
@Component({ template: \`<p>User number {{ id() }}</p>\` }) class User { id = input<string>(); }
const routes: Routes = [{ path: '', component: Home }, { path: 'users/:id', component: User }];
@Component({
  imports: [RouterLink, RouterOutlet],
  template: \`<a routerLink="/">Home</a> | <a routerLink="/users/42">User 42</a> <router-outlet />\`,
})
class App {}`,
  hint: 'The router shows the matching component in the place of `<router-outlet />`.',
  answer: [
    'The router matches the URL against `routes` and renders the component into `<router-outlet />`.',
    '`routerLink` changes the URL without reloading the page. This is a single-page application.',
    '`:id` is a route parameter. With `withComponentInputBinding()` it arrives in the input with the same name.',
    'Follow-ups: lazy loading with `loadComponent`, guards, and a `**` route for "not found".',
  ],
} satisfies Question;
