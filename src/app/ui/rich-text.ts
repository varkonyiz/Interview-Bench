import { Component, computed, input } from '@angular/core';

/** Renders text where `backticks` mark inline code. */
@Component({
  selector: 'app-rich-text',
  template: `@for (part of parts(); track $index) {
    @if ($odd) {
      <code>{{ part }}</code>
    } @else {
      {{ part }}
    }
  }`,
})
export class RichText {
  readonly text = input.required<string>();
  protected readonly parts = computed(() => this.text().split('`'));
}
