import { Component, computed, input, model, output, signal } from '@angular/core';
import { Language, highlight } from '../core/highlight';

/** A textarea on top of a highlighted copy of its text, with line numbers. No editor library needed. */
@Component({
  selector: 'app-code-editor',
  template: `<div class="frame">
    <div class="gutter" aria-hidden="true">
      @for (line of lines(); track line) {
        <span [class.current]="line === currentLine()">{{ line }}</span>
      }
    </div>
    <div class="sizer">
      <pre aria-hidden="true" [innerHTML]="html()"></pre>
      <textarea
        aria-label="Code"
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        [value]="code()"
        (input)="code.set($any($event.target).value); trackCursor($event)"
        (keydown)="onKeydown($event)"
        (keyup)="trackCursor($event)"
        (click)="trackCursor($event)"
        (focus)="trackCursor($event)"
        (blur)="currentLine.set(0)"
      ></textarea>
    </div>
  </div>`,
  styleUrl: './code-editor.css',
})
export class CodeEditor {
  readonly code = model.required<string>();
  readonly language = input<Language>('ts');
  /** Ctrl+Enter or Cmd+Enter. */
  readonly submitted = output<void>();

  protected readonly html = computed(() => highlight(this.code(), this.language()) + '\n');
  /** 1, 2, 3, … one number per line of code. */
  protected readonly lines = computed(() =>
    Array.from({ length: this.code().split('\n').length }, (_, index) => index + 1),
  );
  /** The line with the cursor, highlighted in the gutter. 0 when the editor has no focus. */
  protected readonly currentLine = signal(0);

  protected trackCursor(event: Event): void {
    const area = event.target as HTMLTextAreaElement;
    this.currentLine.set(area.value.slice(0, area.selectionStart).split('\n').length);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const area = event.target as HTMLTextAreaElement;
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      this.submitted.emit();
    } else if (event.key === 'Tab' && !event.shiftKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      area.setRangeText('  ', area.selectionStart, area.selectionEnd, 'end');
      this.code.set(area.value);
      this.trackCursor(event);
    } else if (event.key === 'Escape') {
      area.blur(); // lets keyboard users leave the editor, because Tab indents
    }
  }
}
