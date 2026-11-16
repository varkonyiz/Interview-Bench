import { Question } from '../../../core/question';

export default {
  slug: 'service-inject',
  title: 'Services and dependency injection',
  kind: 'angular',
  question: 'What is a service for? Who creates the `Cart`, and how many of them exist?',
  code: `@Injectable({ providedIn: 'root' })
class Cart {
  items = signal<string[]>([]);
  add(item: string) { this.items.update((list) => [...list, item]); }
}
@Component({ template: \`<button (click)="cart.add('🍎')">Add</button> {{ cart.items().length }} items\` })
class App {
  cart = inject(Cart);
}`,
  hint: 'We never write `new Cart()`.',
  answer: [
    'A service holds logic and state that several components share: data loading, a cart, the logged-in user.',
    'We ask for it with `inject()`. Angular creates it on first use and gives everybody the same instance.',
    "`providedIn: 'root'` means one instance for the whole app (a singleton).",
    'Why: components stay small, and tests can replace the service with a fake.',
    'Older code injects through the constructor: `constructor(private cart: Cart) {}`.',
  ],
} satisfies Question;
