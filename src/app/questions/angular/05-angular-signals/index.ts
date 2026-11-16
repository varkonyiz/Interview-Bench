import { Section } from '../../../core/question';
import q01 from './01-signal-computed';
import q02 from './02-effect';
import q03 from './03-change-detection';
import q04 from './04-immutable-updates';
import q05 from './05-linked-signal';

export default {
  slug: 'angular-signals',
  title: 'Angular signals',
  questions: [q01, q02, q03, q04, q05],
} satisfies Section;
