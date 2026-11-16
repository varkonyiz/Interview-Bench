import { Question } from '../../../core/question';

export default {
  slug: 'signal-forms',
  title: 'Signal forms',
  kind: 'angular',
  level: 'junior',
  question:
    'Where does this form keep its data? Compare it with the reactive form of the previous question.',
  code: `@Component({
  imports: [FormField],
  template: \`<input [formField]="userForm.email" placeholder="E-mail" />
    <p>valid: {{ userForm.email().valid() }} | model: {{ user().email }}</p>\`,
})
class App {
  user = signal({ email: '' });
  userForm = form(this.user, (path) => { required(path.email); email(path.email); });
}`,
  hint: 'The data is a normal signal. The form is a view on it.',
  answer: [
    'The data lives in our own signal `user`. `form()` adds state and validation around it.',
    'Typing writes into the signal; setting the signal updates the input.',
    'Rules are functions in a schema: `required(path.email)`. Field state is read as signals: `valid()`, `touched()`, `errors()`.',
    'Everything is typed from the model: `userForm.emial` is a compile error.',
    'Signal forms are the newest way to build forms. Existing apps mostly use reactive forms.',
  ],
} satisfies Question;
