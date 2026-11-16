import { Question } from '../../../core/question';

export default {
  slug: 'reactive-forms',
  title: 'Reactive forms and validation',
  kind: 'angular',
  question:
    'Type an e-mail address. What does `errors` show at each step? Where are the validation rules defined?',
  code: `@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  template: \`<input [formControl]="email" placeholder="E-mail" />
    <p>valid: {{ email.valid }} | touched: {{ email.touched }}</p>
    <p>errors: {{ email.errors | json }}</p>\`,
})
class App {
  email = new FormControl('', [Validators.required, Validators.email]);
}`,
  hint: 'The form model lives in the class. The template only connects to it.',
  answer: [
    'A `FormControl` holds the value and state of one field: `valid`, `touched`, `dirty`, `errors`.',
    'Empty: `{ "required": true }`. Half an address: `{ "email": true }`. Valid: `null`.',
    '`touched` becomes true when the field loses focus. Use it to show errors not too early.',
    'Several controls are grouped with `FormGroup`. Rules live in the class, so they are easy to test.',
  ],
} satisfies Question;
