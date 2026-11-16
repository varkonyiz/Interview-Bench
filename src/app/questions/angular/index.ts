import { Track } from '../../core/question';
import typescriptBasics from './01-typescript-basics';
import typescriptTypes from './02-typescript-types';
import javascriptInPractice from './03-javascript-in-practice';
import angularComponents from './04-angular-components';
import angularSignals from './05-angular-signals';
import angularServicesAndData from './06-angular-services-and-data';
import angularForms from './07-angular-forms';
import modernAngular from './08-modern-angular';
import practice from './09-practice';

export default {
  slug: 'angular',
  title: 'Angular & TypeScript',
  description: 'TypeScript, JavaScript and Angular 22 with signals.',
  // In the recommended order of the interview.
  sections: [
    typescriptBasics,
    typescriptTypes,
    javascriptInPractice,
    angularComponents,
    angularSignals,
    angularServicesAndData,
    angularForms,
    modernAngular,
    practice,
  ],
} satisfies Track;
