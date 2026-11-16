import { Section } from '../../../core/question';
import q01 from './01-class-and-object';
import q02 from './02-encapsulation';
import q03 from './03-inheritance-and-polymorphism';
import q04 from './04-interfaces';
import q05 from './05-composition';

export default {
  slug: 'object-oriented',
  title: 'Object-oriented programming',
  questions: [q01, q02, q03, q04, q05],
} satisfies Section;
