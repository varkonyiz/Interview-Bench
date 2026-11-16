import { Section } from '../../../core/question';
import q01 from './01-word-count';
import q02 from './02-fix-the-nulls';
import q03 from './03-orders-report';
import q04 from './04-bank-account';
import q05 from './05-load-in-parallel';

export default {
  slug: 'practice',
  title: 'Coding practice',
  practice: true,
  questions: [q01, q02, q03, q04, q05],
} satisfies Section;
