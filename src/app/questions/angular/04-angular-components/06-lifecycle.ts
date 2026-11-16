import { Question } from '../../../core/question';

export default {
  slug: 'lifecycle',
  title: 'Lifecycle',
  kind: 'angular',
  question:
    'In which order does the console show the messages? Press Run a second time and look again.',
  code: `@Component({ template: \`<p>Hello</p>\` })
class App implements OnInit, OnDestroy {
  constructor() {
    console.log('constructor');
    afterNextRender(() => console.log('rendered'));
  }
  ngOnInit() { console.log('ngOnInit'); }
  ngOnDestroy() { console.log('ngOnDestroy'); }
}`,
  hint: 'Running again removes the old component first.',
  answer: [
    'Prints `constructor`, `ngOnInit`, `rendered`.',
    'The constructor creates the class. `ngOnInit` runs once, after the inputs have their first values.',
    '`afterNextRender` runs when the DOM is ready: the place for code that needs real elements.',
    '`ngOnDestroy` runs when the component is removed: clean up timers and subscriptions here.',
  ],
} satisfies Question;
