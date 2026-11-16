import { Question } from '../../../core/question';

export default {
  slug: 'defer',
  title: '@defer',
  kind: 'angular',
  level: 'junior',
  question:
    'What will we see before and after clicking? Why would we want to load a part of the page later?',
  code: `@Component({
  template: \`@defer (on interaction) {
      <p>📊 The big chart is here.</p>
    } @placeholder {
      <button>Show chart</button>
    } @loading (minimum 1s) {
      <p>Loading…</p>
    }\`,
})
class App {}`,
  hint: 'Think of a heavy component that most visitors never open.',
  answer: [
    '`@placeholder` is shown first. After the click `@loading` appears, then the content.',
    'In a real build, the components inside `@defer` go into a separate file that is downloaded only when needed.',
    'The first page load gets smaller and faster.',
    'Other triggers: `on viewport`, `on idle`, `on timer(2s)`, `when condition`.',
  ],
} satisfies Question;
