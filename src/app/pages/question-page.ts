import {
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATALOG } from '../core/catalog';
import { Runner } from '../runner/runner';
import { CodeEditor } from '../ui/code-editor';
import { RichText } from '../ui/rich-text';

@Component({
  imports: [RouterLink, CodeEditor, RichText],
  templateUrl: './question-page.html',
  host: {
    '(window:error)': 'runner.reportError($event.error ?? $event.message)',
    '(window:unhandledrejection)': 'runner.reportError($event.reason)',
  },
})
export class QuestionPage {
  // Route parameters, bound by the router.
  readonly section = input.required<string>();
  readonly slug = input.required<string>();

  protected readonly runner = inject(Runner);
  protected readonly total = CATALOG.length;
  private readonly preview = viewChild<ElementRef<HTMLElement>>('preview');

  protected readonly entry = computed(() =>
    CATALOG.find((e) => e.section.slug === this.section() && e.question.slug === this.slug()),
  );
  protected readonly previous = computed(() => CATALOG[(this.entry()?.position ?? 0) - 2]);
  protected readonly next = computed(() => CATALOG[this.entry()?.position ?? CATALOG.length]);

  // These reset themselves whenever we move to another question.
  protected readonly code = linkedSignal(() => this.entry()?.question.code ?? '');
  protected readonly hintShown = linkedSignal(() => (this.entry(), false));
  protected readonly answerShown = linkedSignal(() => (this.entry(), false));
  protected readonly edited = computed(() => this.code() !== this.entry()?.question.code);

  constructor() {
    effect(() => {
      this.entry();
      this.runner.reset();
    });
    inject(DestroyRef).onDestroy(() => this.runner.reset());
  }

  protected run(): void {
    const question = this.entry()?.question;
    if (question) this.runner.run(question.kind, this.code(), this.preview()?.nativeElement);
  }

  protected restore(): void {
    this.code.set(this.entry()?.question.code ?? '');
    this.runner.reset();
  }
}
