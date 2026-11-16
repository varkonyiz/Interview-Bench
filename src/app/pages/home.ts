import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATALOG } from '../core/catalog';
import { SECTIONS } from '../questions';

@Component({
  imports: [RouterLink],
  template: `<h1>Angular &amp; TypeScript interview</h1>
    <p class="lead">
      {{ total }} short questions in the recommended order. Read the code, say what you expect, then
      run it.
    </p>
    <a class="button primary" [routerLink]="first.link">Start with question {{ first.number }}</a>

    @for (group of groups; track group.section.slug) {
      <section>
        <h2>
          {{ $index + 1 }}. {{ group.section.title }}
          @if (group.section.practice) {
            <span class="badge">practice</span>
          }
        </h2>
        <ol class="toc">
          @for (entry of group.entries; track entry.position) {
            <li>
              <a [routerLink]="entry.link">
                <span class="num">{{ entry.number }}</span> {{ entry.question.title }}
                @if (entry.question.kind === 'angular') {
                  <span class="badge ng">Angular</span>
                }
                @if (entry.question.level) {
                  <span class="badge">{{ entry.question.level }}</span>
                }
              </a>
            </li>
          }
        </ol>
      </section>
    }`,
})
export class Home {
  protected readonly total = CATALOG.length;
  protected readonly first = CATALOG[0];
  protected readonly groups = SECTIONS.map((section) => ({
    section,
    entries: CATALOG.filter((entry) => entry.section === section),
  }));
}
