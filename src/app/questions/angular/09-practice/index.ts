import { Section } from '../../../core/question';
import q01 from './01-word-count';
import q02 from './02-fix-the-types';
import q03 from './03-load-in-parallel';
import q04 from './04-counter';
import q05 from './05-find-the-bugs';
import q06 from './06-todo-list';
import q07 from './07-search-filter';

export default {
  slug: 'practice',
  title: 'Coding practice',
  practice: true,
  questions: [q01, q02, q03, q04, q05, q06, q07],
} satisfies Section;
