import { Question } from '../../../core/question';

export default {
  slug: 'service-decorator',
  title: '@Service',
  kind: 'angular',
  question: 'Both components inject `Theme`. What happens when we click the button in one of them?',
  code: `@Service()
class Theme {
  dark = signal(false);
  toggle() { this.dark.update((dark) => !dark); }
}
@Component({ selector: 'app-toggle', template: \`<button (click)="theme.toggle()">Toggle</button>\` })
class Toggle { theme = inject(Theme); }
@Component({ imports: [Toggle], template: \`<app-toggle /> Dark mode: {{ theme.dark() }}\` })
class App { theme = inject(Theme); }`,
  hint: 'How many `Theme` objects exist?',
  answer: [
    "`@Service()` is the short form of `@Injectable({ providedIn: 'root' })`, new in Angular 22.",
    'Both components get the same instance, so the text updates when the other component changes the signal.',
    'A service with signals is the simplest way to share state between components.',
    'Follow-up: what if every component should get its own instance? (`providers` of the component)',
  ],
} satisfies Question;
