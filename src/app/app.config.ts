import { ApplicationConfig } from '@angular/core';
import { provideLocationMocks } from '@angular/common/testing';
import { provideRouter, withComponentInputBinding, withHashLocation } from '@angular/router';
import { routes } from './app.routes';

/** Pages that cannot change the address bar (like a sandboxed preview) set `window.__IN_MEMORY_ROUTING__ = true`. */
const inMemory = (globalThis as { __IN_MEMORY_ROUTING__?: boolean }).__IN_MEMORY_ROUTING__ === true;

export const appConfig: ApplicationConfig = {
  providers: [
    // Hash URLs (#/q/...) work on GitHub Pages without any server setup.
    provideRouter(routes, withComponentInputBinding(), ...(inMemory ? [] : [withHashLocation()])),
    ...(inMemory ? [provideLocationMocks()] : []),
  ],
};
