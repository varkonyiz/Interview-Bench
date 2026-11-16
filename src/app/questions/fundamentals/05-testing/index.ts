import { Section } from '../../../core/question';
import q01 from './01-unit-test';
import q02 from './02-tdd';
import q03 from './03-bdd';
import q04 from './04-test-doubles';
import q05 from './05-edge-cases';

export default {
  slug: 'testing',
  title: 'Testing',
  questions: [q01, q02, q03, q04, q05],
} satisfies Section;
