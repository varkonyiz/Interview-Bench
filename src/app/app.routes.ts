import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { QuestionPage } from './pages/question-page';

export const routes: Routes = [
  { path: '', component: Home, title: 'Interview Bench' },
  { path: 't/:track', component: Home, title: 'Interview Bench' },
  { path: 'q/:track/:section/:slug', component: QuestionPage, title: 'Interview Bench' },
  { path: '**', redirectTo: '' },
];
