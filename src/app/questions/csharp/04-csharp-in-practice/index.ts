import { Section } from '../../../core/question';
import q01 from './01-exceptions';
import q02 from './02-using-and-dispose';
import q03 from './03-async-await';
import q04 from './04-generics';
import q05 from './05-lambdas';
import q06 from './06-dependency-injection';

export default {
  slug: 'csharp-in-practice',
  title: 'C# in practice',
  questions: [q01, q02, q03, q04, q05, q06],
} satisfies Section;
