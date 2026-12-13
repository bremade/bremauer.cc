import { DOCUMENT, Injectable, computed, inject, signal } from "@angular/core";
import { readStorage, writeStorage } from "@bremauer/shared/util/storage/storage";

export type Theme = "light" | "dark";

/** Also read by the inline script in src/index.html; keep both in sync. */
export const THEME_STORAGE_KEY = "portfolio-theme";

@Injectable({ providedIn: "root" })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly theme = signal<Theme>(this.initialTheme());

  readonly current = this.theme.asReadonly();
  readonly isDark = computed(() => this.theme() === "dark");

  set(theme: Theme): void {
    this.theme.set(theme);
    this.document.documentElement.setAttribute("data-theme", theme);
    writeStorage(THEME_STORAGE_KEY, theme);
  }

  toggle(): void {
    this.set(this.isDark() ? "light" : "dark");
  }

  private initialTheme(): Theme {
    const stored = readStorage(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
    const prefersDark = this.document.defaultView?.matchMedia?.(
      "(prefers-color-scheme: dark)",
    ).matches;
    return prefersDark ? "dark" : "light";
  }
}
