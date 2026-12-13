import { ApplicationRef, DOCUMENT, inject } from "@angular/core";

/**
 * Returns a function that applies a state update inside a View Transition, so the
 * browser animates between the old and new DOM. Falls back to a plain update when
 * the API is unavailable. Call it in an injection context.
 */
export function injectViewTransition(): (update: () => void) => void {
  const appRef = inject(ApplicationRef);
  const document = inject(DOCUMENT);

  return (update) => {
    if (typeof document.startViewTransition !== "function") {
      update();
      return;
    }
    document.startViewTransition(() => {
      update();
      // Render synchronously so the browser snapshots the updated DOM.
      appRef.tick();
    });
  };
}
