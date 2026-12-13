import { DOCUMENT, afterNextRender, inject, Injectable, type Signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { TranslocoService } from "@jsverse/transloco";
import { readStorage, writeStorage } from "@bremauer/shared/util/storage/storage";

export type Lang = "en" | "de";

export const LANG_STORAGE_KEY = "portfolio-lang";

/** Stored choice, else the browser language, else English (always English on the server). */
export function detectLang(): Lang {
  const stored = readStorage(LANG_STORAGE_KEY);
  if (stored === "en" || stored === "de") return stored;
  if (typeof window === "undefined") return "en";
  return window.navigator.language.slice(0, 2).toLowerCase() === "de" ? "de" : "en";
}

export function localeFor(lang: Lang): string {
  return lang === "de" ? "de-DE" : "en-US";
}

/** Switches between English and German, persists the choice and keeps `<html lang>` in sync. */
@Injectable({ providedIn: "root" })
export class LanguageService {
  private readonly transloco = inject(TranslocoService);
  private readonly document = inject(DOCUMENT);

  readonly lang = toSignal(this.transloco.langChanges$, {
    initialValue: this.transloco.getActiveLang(),
  }) as Signal<Lang>;

  constructor() {
    // The prerendered HTML is always English; correct the attribute once the client takes over.
    afterNextRender(() => this.syncDocumentLang(this.lang()));
  }

  toggle(): void {
    const next: Lang = this.lang() === "en" ? "de" : "en";
    this.transloco.setActiveLang(next);
    this.syncDocumentLang(next);
    writeStorage(LANG_STORAGE_KEY, next);
  }

  private syncDocumentLang(lang: Lang): void {
    this.document.documentElement.lang = lang;
  }
}
