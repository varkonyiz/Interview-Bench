import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { QuestionPage } from './pages/question-page';

export const routes: Routes = [
  { path: '', component: Home, title: 'Interview' },
  { path: 't/:track', component: Home, title: 'Interview' },
  { path: 'q/:track/:section/:slug', component: QuestionPage, title: 'Interview' },
  { path: '**', redirectTo: '' },
];
