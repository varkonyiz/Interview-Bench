import { Section } from '../../../core/question';
import q01 from './01-let-const';
import q02 from './02-type-inference';
import q03 from './03-interfaces';
import q04 from './04-union-narrowing';
import q05 from './05-any-unknown';
import q06 from './06-truthy-nullish';

export default {
  slug: 'typescript-basics',
  title: 'TypeScript basics',
  questions: [q01, q02, q03, q04, q05, q06],
} satisfies Section;
