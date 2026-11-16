import { Section } from '../../../core/question';
import q01 from './01-single-responsibility';
import q02 from './02-open-closed';
import q03 from './03-liskov-substitution';
import q04 from './04-interface-segregation';
import q05 from './05-dependency-inversion';

export default {
  slug: 'solid',
  title: 'SOLID',
  questions: [q01, q02, q03, q04, q05],
} satisfies Section;
