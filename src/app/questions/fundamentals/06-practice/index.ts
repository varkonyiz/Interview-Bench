import { Section } from '../../../core/question';
import q01 from './01-remove-duplication';
import q02 from './02-replace-the-if-chain';
import q03 from './03-write-the-tests';
import q04 from './04-make-it-testable';

export default {
  slug: 'practice',
  title: 'Coding practice',
  practice: true,
  questions: [q01, q02, q03, q04],
} satisfies Section;
