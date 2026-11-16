import { Section } from '../../../core/question';
import q01 from './01-array-methods';
import q02 from './02-reference-and-copy';
import q03 from './03-closures';
import q04 from './04-this-and-arrows';
import q05 from './05-event-loop';
import q06 from './06-async-await';
import q07 from './07-async-errors';

export default {
  slug: 'javascript-in-practice',
  title: 'JavaScript in practice',
  questions: [q01, q02, q03, q04, q05, q06, q07],
} satisfies Section;
