/**
 * `localStorage` in the browser, `null` on the server or when storage is blocked.
 * Node 26 ships its own `localStorage`, so the `window` check keeps SSR away from it.
 */
function browserStorage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function readStorage(key: string): string | null {
  try {
    return browserStorage()?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    browserStorage()?.setItem(key, value);
  } catch {
    // Quota exceeded or storage blocked; the value just isn't persisted.
  }
}
