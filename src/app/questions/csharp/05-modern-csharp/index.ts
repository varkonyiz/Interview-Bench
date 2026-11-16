import { Section } from '../../../core/question';
import q01 from './01-pattern-matching';
import q02 from './02-collection-expressions';
import q03 from './03-required-and-init';
import q04 from './04-tuples';
import q05 from './05-extension-methods';
import q06 from './06-field-keyword';

export default {
  slug: 'modern-csharp',
  title: 'Modern C#',
  questions: [q01, q02, q03, q04, q05, q06],
} satisfies Section;
