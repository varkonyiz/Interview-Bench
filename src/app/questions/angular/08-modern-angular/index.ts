import { Section } from '../../../core/question';
import q01 from './01-let-and-switch';
import q02 from './02-defer';
import q03 from './03-resource';
import q04 from './04-http-resource';
import q05 from './05-service-decorator';

export default {
  slug: 'modern-angular',
  title: 'Modern Angular',
  questions: [q01, q02, q03, q04, q05],
} satisfies Section;
