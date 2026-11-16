import { Section } from '../../../core/question';
import q01 from './01-dry';
import q02 from './02-yagni';
import q03 from './03-kiss';

export default {
  slug: 'clean-code',
  title: 'Clean code principles',
  questions: [q01, q02, q03],
} satisfies Section;
