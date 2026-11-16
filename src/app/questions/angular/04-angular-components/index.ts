import { Section } from '../../../core/question';
import q01 from './01-component';
import q02 from './02-bindings';
import q03 from './03-control-flow';
import q04 from './04-input-output';
import q05 from './05-pipes';
import q06 from './06-lifecycle';
import q07 from './07-routing';

export default {
  slug: 'angular-components',
  title: 'Angular components',
  questions: [q01, q02, q03, q04, q05, q06, q07],
} satisfies Section;
