import { Section } from '../../../core/question';
import q01 from './01-literal-types';
import q02 from './02-generics';
import q03 from './03-utility-types';
import q04 from './04-classes';
import q05 from './05-structural-typing';
import q06 from './06-keyof';

export default {
  slug: 'typescript-types',
  title: 'TypeScript types',
  questions: [q01, q02, q03, q04, q05, q06],
} satisfies Section;
