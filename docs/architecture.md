# Architecture

## Rendering

The site is a single page. `ng build` prerenders it once to static HTML, so the content is in the response before any JavaScript runs. The browser then hydrates the page.

| File                           | Purpose                                                                       |
| ------------------------------ | ----------------------------------------------------------------------------- |
| `src/main.ts`                  | Browser bootstrap                                                             |
| `src/main.server.ts`           | Server bootstrap used for prerendering; forwards Angular's `BootstrapContext` |
| `src/app/app.config.ts`        | Shared providers: zoneless change detection, hydration, i18n                  |
| `src/app/app.config.server.ts` | Adds `provideServerRendering()` on top                                        |

`pnpm preview` serves the static output locally, the same files production serves.

There is no router. Every section is an anchor on the same page. Because of that, `angular.json` sets `discoverRoutes: false` and lists the one route in `src/routes.txt`.

All sections render eagerly. Wrapping them in `@defer` would prerender only the placeholders.

## Folder structure

```
src/app/domains/
├── portfolio/
│   ├── data-access/   PortfolioData and types
│   └── feature/       one folder per page section, plus layout/ (header, footer)
└── shared/
    ├── ui/            presentational components
    └── util/          services and helpers
```

Feature components inject `PortfolioData` and pass data down. Components in `shared/ui` only take inputs and never inject feature services, which keeps them reusable and easy to show in Storybook.

Conventions:

- Selector prefix `app-`, enforced by ESLint.
- Components use `OnPush` and signals.
- Specs (`*.spec.ts`) and stories (`*.stories.ts`) sit next to the file they cover.
- Imports use the `@bremauer/*` alias for `src/app/domains/*`.

## Content

All content lives in `PortfolioData` (`portfolio/data-access/portfolio.data.ts`): skills, certificates, timeline, projects and articles. Visible text is not stored there but in the translation files. Each entry's `id` is also its translation key, for example `journey.<id>.role`.

The card artwork is plain SVG files in `public/art/`, rendered with `<img>`.

## Theming

The theme is a `data-theme="light|dark"` attribute on `<html>`:

1. An inline script in `src/index.html` sets it before the first paint, from `localStorage` or the system preference.
2. `ThemeService` holds the current theme as a signal and handles the toggle.
3. `src/styles/_tokens.scss` defines the colors as CSS custom properties for both themes, including overrides for Material components.

## i18n

Transloco handles English and German (`shared/util/translation/`).

- **Loading:** `StaticTranslocoLoader` returns the bundled JSON files from `src/assets/i18n/` synchronously, so the first render is already translated. Tests and Storybook need no HTTP mocking.
- **Initial language:** a stored choice, otherwise the browser language, otherwise English.
- **Keys:** `section.field`, e.g. `hero.bio`. List entries use their id: `skills.items.<id>.sub`, `projects.items.<id>.desc`.
- **`<html lang>`:** `LanguageService` keeps it in sync with the active language.

The prerendered HTML is always English, because the server has no stored preference. German visitors see the switch right after hydration.

To add a language:

1. Add it to `availableLangs` in `i18n.providers.ts`.
2. Add the JSON file.
3. Extend the `Lang` type and the loader.
4. Replace the two-way toggle in the header with a picker.

## Icons

`IconService` registers all icons with Material's icon registry at startup. UI icons come from Lucide, brand logos from Simple Icons, and `mat-icon` uses them by name.

The registry needs trusted HTML, so the service calls `bypassSecurityTrustHtml`. That is safe only because every icon is a build-time constant. Never pass data from users or an API through it.

## Filter animations

The skill and project filters wrap their state change in `injectViewTransition()`. In browsers with the View Transitions API, the active pill slides to its new position and the cards crossfade. Other browsers update instantly.
