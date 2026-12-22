import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Startup } from './startup/startup';
import { StartupScreen } from './startup/startup-screen';
import { Logo } from './ui/logo';

@Component({
  imports: [RouterLink, RouterOutlet, StartupScreen, Logo],
  selector: 'app-root',
  template: `<header class="topbar" [inert]="!startup.dismissed()">
      <a routerLink="/"><app-logo /> Interview Bench</a>
    </header>
    <main [inert]="!startup.dismissed()"><router-outlet /></main>
    @if (!startup.dismissed()) {
      <app-startup-screen animate.leave="fade-out" />
    }`,
})
export class App {
  protected readonly startup = inject(Startup);

  constructor() {
    this.startup.run();
  }
}
