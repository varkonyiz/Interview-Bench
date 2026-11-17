import { Component, computed, inject } from '@angular/core';
import { Logo } from '../ui/logo';
import { Startup } from './startup';

/** Shown in front of the app while the compilers are loaded and checked. */
@Component({
  selector: 'app-startup-screen',
  imports: [Logo],
  templateUrl: './startup-screen.html',
  styleUrl: './startup-screen.css',
  host: { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'startup-title' },
})
export class StartupScreen {
  protected readonly startup = inject(Startup);
  protected readonly percent = computed(() =>
    Math.round((this.startup.completed() / this.startup.checks.length) * 100),
  );
  protected readonly status = computed(() => {
    if (this.startup.ready()) return 'Ready. Have a good interview!';
    if (this.startup.running())
      return `Checking… ${this.startup.completed()} of ${this.startup.checks.length} ready`;
    const failed = this.startup.failed().length;
    return `${failed} part${failed > 1 ? 's do' : ' does'} not work yet.`;
  });
}
