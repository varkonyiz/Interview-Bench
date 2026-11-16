import { Section } from '../../../core/question';
import q01 from './01-service-inject';
import q02 from './02-observables';
import q03 from './03-unsubscribe';
import q04 from './04-async-pipe-to-signal';
import q05 from './05-http-client';

export default {
  slug: 'angular-services-and-data',
  title: 'Angular services and data',
  questions: [q01, q02, q03, q04, q05],
} satisfies Section;
