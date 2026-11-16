import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding, withHashLocation } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  // Hash URLs (#/q/...) work on GitHub Pages without any server setup.
  providers: [provideRouter(routes, withHashLocation(), withComponentInputBinding())],
};
