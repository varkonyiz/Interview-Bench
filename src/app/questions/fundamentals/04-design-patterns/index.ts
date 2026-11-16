import { Section } from '../../../core/question';
import q01 from './01-singleton';
import q02 from './02-factory';
import q03 from './03-strategy';
import q04 from './04-observer';
import q05 from './05-adapter';

export default {
  slug: 'design-patterns',
  title: 'Design patterns',
  questions: [q01, q02, q03, q04, q05],
} satisfies Section;
