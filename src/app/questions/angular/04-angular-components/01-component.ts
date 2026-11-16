import { Question } from '../../../core/question';

export default {
  slug: 'component',
  title: 'A component',
  kind: 'angular',
  question: 'What are the parts of this component? What will it show?',
  code: `@Component({
  selector: 'app-hello',
  template: \`<h3>Hello {{ name }}!</h3>
    <p>{{ name.length }} letters, {{ 2 + 2 }} sides</p>\`,
})
class App {
  name = 'Angular';
}`,
  hint: '`{{ }}` evaluates an expression and shows the result as text.',
  answer: [
    'A component is a class (data and logic) plus a template (HTML), connected by `@Component`.',
    '`selector` is the tag name to use the component in other templates: `<app-hello />`.',
    '`{{ }}` is interpolation. It can read class members and do simple expressions.',
    'Components are standalone by default: no `NgModule` is needed.',
    'In this tool the Angular APIs are available without writing the `import` lines.',
  ],
} satisfies Question;
