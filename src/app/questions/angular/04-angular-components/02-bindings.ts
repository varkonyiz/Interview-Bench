import { Question } from '../../../core/question';

export default {
  slug: 'bindings',
  title: 'Property and event binding',
  kind: 'angular',
  question:
    'What is the difference between `[ ]` and `( )` in the template? What happens when you type and click?',
  code: `@Component({
  template: \`<input [value]="name" (input)="name = $any($event.target).value" />
    <button [disabled]="!name" (click)="greet()">Greet</button>
    <p>{{ message }}</p>\`,
})
class App {
  name = '';
  message = '';
  greet() { this.message = 'Hi ' + this.name + '!'; }
}`,
  hint: 'One sends data into the element, the other one listens to the element.',
  answer: [
    '`[property]="expression"` sets a property of the element: data flows from the class to the view.',
    '`(event)="statement"` runs code when the event happens: from the view to the class.',
    '`$event` is the event object. The button is disabled while `name` is empty.',
    'Follow-up: what is different between `[value]="name"` and `value="name"`?',
  ],
} satisfies Question;
