import { Track } from '../../core/question';
import objectOriented from './01-object-oriented';
import cleanCode from './02-clean-code';
import solid from './03-solid';
import designPatterns from './04-design-patterns';
import testing from './05-testing';
import practice from './06-practice';

export default {
  slug: 'fundamentals',
  title: 'Software development basics',
  description: 'OOP, clean code, SOLID, design patterns and testing, in TypeScript or C#.',
  // In the recommended order of the interview.
  sections: [objectOriented, cleanCode, solid, designPatterns, testing, practice],
} satisfies Track;
