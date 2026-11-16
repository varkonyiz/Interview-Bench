// Loaded on demand: the Angular compiler (JIT) and every API the samples may use.
import '@angular/compiler';
import * as common from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import * as http from '@angular/common/http';
import * as core from '@angular/core';
import * as interop from '@angular/core/rxjs-interop';
import * as forms from '@angular/forms';
import * as signalForms from '@angular/forms/signals';
import * as router from '@angular/router';
import { createApplication } from '@angular/platform-browser';
import * as rxjs from 'rxjs';
import { Sandbox } from './sandbox';

/** Samples may write real imports... */
const MODULES: Record<string, object> = {
  '@angular/common': common,
  '@angular/common/http': http,
  '@angular/core': core,
  '@angular/core/rxjs-interop': interop,
  '@angular/forms': forms,
  '@angular/forms/signals': signalForms,
  '@angular/router': router,
  rxjs,
  'rxjs/operators': rxjs,
};

/** ...but to keep them short, all of these are also available without importing. */
const GLOBALS: Record<string, unknown> = {};
for (const module of [rxjs, common, http, forms, interop, signalForms, router, core]) {
  for (const [name, value] of Object.entries(module)) {
    if (/^[A-Za-z_$][\w$]*$/.test(name)) GLOBALS[name] = value;
  }
}

export interface Sample {
  /** The root component: the class named `App`, if there is one. */
  app: core.Type<unknown> | null;
  /** The constant named `routes`, if there is one. */
  routes: router.Routes | null;
}

/** Runs a compiled sample and returns what it declared. */
export function evaluate(js: string, sandbox: Sandbox): Sample {
  const require = (name: string) => {
    if (!MODULES[name])
      throw new Error(`Cannot import '${name}'. Available: ${Object.keys(MODULES).join(', ')}`);
    return MODULES[name];
  };
  const scope = { ...GLOBALS, __ngCore: core, require, exports: {} };
  const result = `return {
    app: typeof App === 'function' ? App : null,
    routes: typeof routes === 'object' ? routes : null,
  };`;
  return sandbox.run(`${js}\n${result}`, scope) as Sample;
}

/**
 * Starts the sample as its own small Angular application inside `hostElement`, so it gets fresh
 * services and its own router. Returns a function that removes it again.
 */
export async function mount(
  sample: Sample,
  hostElement: HTMLElement,
  handleError: (error: unknown) => void,
): Promise<() => void> {
  if (!sample.app) return () => {};
  const app = await createApplication({
    providers: [
      http.provideHttpClient(),
      { provide: core.ErrorHandler, useValue: { handleError } },
      // The router of a sample keeps its URL in memory, so the address bar stays untouched.
      sample.routes
        ? [
            router.provideRouter(sample.routes, router.withComponentInputBinding()),
            provideLocationMocks(),
          ]
        : [],
    ],
  });
  const unmount = () => {
    app.destroy();
    hostElement.remove();
  };
  try {
    app.bootstrap(sample.app, hostElement);
  } catch (error) {
    unmount();
    throw error;
  }
  return unmount;
}
