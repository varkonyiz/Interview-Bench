import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-root',
  template: `<header class="topbar"><a routerLink="/">Angular interview</a></header>
    <main><router-outlet /></main>`,
})
export class App {}
