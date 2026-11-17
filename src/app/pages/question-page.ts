import {
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  untracked,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { catalogOf } from '../core/catalog';
import { LANGUAGE_LABELS, LanguagePreference, languagesOf, versionOf } from '../core/language';
import { QuestionKind } from '../core/question';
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
  readonly track = input.required<string>();
  readonly section = input.required<string>();
  readonly slug = input.required<string>();

  protected readonly runner = inject(Runner);
  protected readonly catalog = computed(() => catalogOf(this.track()));
  private readonly preview = viewChild<ElementRef<HTMLElement>>('preview');

  protected readonly entry = computed(() =>
    this.catalog().find(
      (e) => e.section.slug === this.section() && e.question.slug === this.slug(),
    ),
  );
  protected readonly previous = computed(() => this.catalog()[(this.entry()?.position ?? 0) - 2]);
  protected readonly next = computed(
    () => this.catalog()[this.entry()?.position ?? this.catalog().length],
  );

  private readonly preference = inject(LanguagePreference);
  protected readonly labels = LANGUAGE_LABELS;
  /** The languages of this question. Tabs are shown when there is more than one. */
  protected readonly languages = computed(() => {
    const question = this.entry()?.question;
    return question ? languagesOf(question) : [];
  });
  /** The question in the language chosen in the tabs. */
  protected readonly view = computed(() => {
    const question = this.entry()?.question;
    return question ? versionOf(question, this.preference.language()) : undefined;
  });

  /** Edited code of the other language tabs, so switching back and forth keeps the changes. */
  private readonly drafts = new Map<QuestionKind, string>();

  // These reset themselves whenever we move to another question or language.
  protected readonly code = linkedSignal(() => {
    const view = this.view();
    return view ? (untracked(() => this.drafts.get(view.kind)) ?? view.code) : '';
  });
  protected readonly hintShown = linkedSignal(() => (this.entry(), false));
  protected readonly answerShown = linkedSignal(() => (this.entry(), false));
  protected readonly language = computed(() => (this.view()?.kind === 'csharp' ? 'csharp' : 'ts'));
  protected readonly edited = computed(() => this.code() !== this.view()?.code);

  constructor() {
    effect(() => {
      this.entry();
      this.drafts.clear();
      this.runner.reset();
    });
    inject(DestroyRef).onDestroy(() => this.runner.reset());
  }

  protected run(): void {
    const view = this.view();
    if (view) this.runner.run(view.kind, this.code(), this.preview()?.nativeElement);
  }

  protected restore(): void {
    const view = this.view();
    if (view) this.drafts.delete(view.kind);
    this.code.set(view?.code ?? '');
    this.runner.reset();
  }

  protected switchLanguage(kind: QuestionKind): void {
    const view = this.view();
    if (!view || view.kind === kind) return;
    if (this.edited()) this.drafts.set(view.kind, this.code());
    else this.drafts.delete(view.kind);
    this.runner.reset();
    this.preference.select(kind);
  }
}
