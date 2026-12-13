# Tech stack

## Angular with prerendering

The site is mostly static: the only interactive parts are the theme and language toggles, two filters, a pager and the (currently disabled) contact form. What matters most is that the content is in the HTML for visitors and search engines. `@angular/ssr` renders the page once at build time, so production only needs to serve static files.

The app uses standalone components, signals and zoneless change detection. RxJS only shows up where Transloco requires it; `LanguageService` turns the language stream into a signal.

## Angular Material and CDK

Material provides accessible building blocks: button toggles for the filters, tooltips and form fields. The look comes almost entirely from the design tokens in `_tokens.scss`. From Material I keep the behavior, not the default style. The CDK supplies the focus trap for the skills info popup.

## Transloco instead of `@angular/localize`

`@angular/localize` produces one build per language, so switching languages means loading a different page. Transloco keeps translations as data and switches instantly, which fits a single page with a language toggle.

## Vitest and Storybook

Both run on Vite through the Analog plugins (`@analogjs/vitest-angular`, `@analogjs/storybook-angular`), so tests and stories compile Angular the same way. Tests run in jsdom. The `@bremauer/*` path alias is read from `tsconfig.json` via Vite's native `resolve.tsconfigPaths`.

## Not used

- **No state management library.** The data is one static service plus two small UI services.
- **No CSS framework.** Styling is Sass with design tokens.
- **No router.** It's one page with anchor links.
