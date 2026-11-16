import { Component, computed, effect, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catalogOf } from '../core/catalog';
import { TRACKS } from '../questions';

const STORAGE_KEY = 'interview-track';

/** The track opened last time, so the front page starts where we left. */
function rememberedTrack(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

@Component({
  imports: [RouterLink],
  template: `<h1>Interview questions</h1>
    <nav class="tracks" aria-label="Interview">
      @for (item of tracks; track item.slug) {
        <a
          class="track"
          [class.active]="item === current()"
          [attr.aria-current]="item === current() ? 'page' : null"
          [routerLink]="['/t', item.slug]"
        >
          <strong>{{ item.title }}</strong>
          <span>{{ item.description }}</span>
        </a>
      }
    </nav>

    <p class="lead">
      {{ entries().length }} short questions in the recommended order. Read the code, say what you
      expect, then run it.
    </p>
    @if (entries()[0]; as first) {
      <a class="button primary" [routerLink]="first.link">Start with question {{ first.number }}</a>
    }

    @for (section of current().sections; track section.slug) {
      <section>
        <h2>
          {{ $index + 1 }}. {{ section.title }}
          @if (section.practice) {
            <span class="badge">practice</span>
          }
        </h2>
        <ol class="toc">
          @for (entry of entries(); track entry.position) {
            @if (entry.section === section) {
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
          }
        </ol>
      </section>
    }`,
})
export class Home {
  /** Route parameter. Without it we show the track that was open last time. */
  readonly track = input<string>();

  protected readonly tracks = TRACKS;
  protected readonly current = computed(() => {
    const slug = this.track() ?? rememberedTrack();
    return TRACKS.find((track) => track.slug === slug) ?? TRACKS[0];
  });
  protected readonly entries = computed(() => catalogOf(this.current().slug));

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, this.current().slug);
      } catch {
        // Storage can be blocked. The selector still works, it just forgets.
      }
    });
  }
}
