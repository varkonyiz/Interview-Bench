import { Track } from '../../core/question';
import csharpBasics from './01-csharp-basics';
import classesAndTypes from './02-classes-and-types';
import collectionsAndLinq from './03-collections-and-linq';
import csharpInPractice from './04-csharp-in-practice';
import modernCsharp from './05-modern-csharp';
import practice from './06-practice';

export default {
  slug: 'csharp',
  title: 'C#',
  description: 'C# and .NET basics, LINQ, async and modern language features.',
  // In the recommended order of the interview.
  sections: [
    csharpBasics,
    classesAndTypes,
    collectionsAndLinq,
    csharpInPractice,
    modernCsharp,
    practice,
  ],
} satisfies Track;
