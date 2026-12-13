# Testing

Unit tests run with Vitest in jsdom: `pnpm test` runs once, `pnpm test:watch` keeps watching. `src/test-setup.ts` sets up Angular's zoneless test environment.

Specs create the class under test inside an injection context instead of rendering a fixture, since they test logic (signals, validators, services) rather than markup:

```ts
TestBed.configureTestingModule({ providers: [provideI18n()] });
const component = TestBed.runInInjectionContext(() => new SkillsComponent());
```

## What's covered

| Spec                        | Covers                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------- |
| `theme.service.spec.ts`     | Default theme, persisting, toggling                                                   |
| `language.service.spec.ts`  | Initial language, toggling, persisting, `<html lang>`                                 |
| `i18n.spec.ts`              | English and German have the same keys and no empty values                             |
| `skills.component.spec.ts`  | Comfort Zone list, category filter, paging                                            |
| `contact.component.spec.ts` | Tomorrow's weekday in both languages, the weekday validator, form disabled by default |

The contact specs fix the system clock with `vi.setSystemTime`, so the weekday tests behave the same on any day and at midnight.

`pnpm test:coverage` writes a coverage report to `coverage/`. CI uploads it as an artifact.

## End-to-end and accessibility tests

Playwright tests in `e2e/` run against the production build (`pnpm build`, then `pnpm e2e`). They start `pnpm preview` themselves.

- `smoke.spec.ts`: all sections render; theme and language toggles work and persist; skill and project filters; the proficiency popup traps focus and closes with Escape.
- `a11y.spec.ts`: axe finds no serious or critical violations, in both themes.
- `layout.spec.ts`: the page does not scroll horizontally, at the default viewport and at 360px.

Two Playwright projects run every spec: `chromium` (Desktop Chrome) and `mobile` (Pixel 7, Chromium-based, so no extra browser install). The mobile menu test sets its own 390px viewport, so it runs unchanged in both.

## Not covered yet

- Visual regression tests.
