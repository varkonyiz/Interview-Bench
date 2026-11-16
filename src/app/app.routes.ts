import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { QuestionPage } from './pages/question-page';

export const routes: Routes = [
  { path: '', component: Home, title: 'Angular interview' },
  { path: 'q/:section/:slug', component: QuestionPage, title: 'Angular interview' },
  { path: '**', redirectTo: '' },
];
