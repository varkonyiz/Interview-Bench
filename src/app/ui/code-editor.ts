import { Component, computed, input, model, output } from '@angular/core';
import { Language, highlight } from '../core/highlight';

/** A textarea on top of a highlighted copy of its text. No editor library needed. */
@Component({
  selector: 'app-code-editor',
  template: `<div class="sizer">
    <pre aria-hidden="true" [innerHTML]="html()"></pre>
    <textarea
      aria-label="Code"
      spellcheck="false"
      autocapitalize="off"
      autocomplete="off"
      [value]="code()"
      (input)="code.set($any($event.target).value)"
      (keydown)="onKeydown($event)"
    ></textarea>
  </div>`,
  styleUrl: './code-editor.css',
})
export class CodeEditor {
  readonly code = model.required<string>();
  readonly language = input<Language>('ts');
  /** Ctrl+Enter or Cmd+Enter. */
  readonly submitted = output<void>();

  protected readonly html = computed(() => highlight(this.code(), this.language()) + '\n');

  protected onKeydown(event: KeyboardEvent): void {
    const area = event.target as HTMLTextAreaElement;
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      this.submitted.emit();
    } else if (event.key === 'Tab' && !event.shiftKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      area.setRangeText('  ', area.selectionStart, area.selectionEnd, 'end');
      this.code.set(area.value);
    } else if (event.key === 'Escape') {
      area.blur(); // lets keyboard users leave the editor, because Tab indents
    }
  }
}
