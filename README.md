# bremauer.cc

[![CI](https://github.com/bremade/bremauer.cc/actions/workflows/build.yml/badge.svg)](https://github.com/bremade/bremauer.cc/actions/workflows/build.yml)

Source of my personal website, [bremauer.cc](https://bremauer.cc): a one-page CV with skills, career timeline, projects and articles, in English and German.

Built with Angular 21, prerendered at build time and served as static files.

| Light                                                                                 | Dark                                                                                |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| ![Light theme](docs/screenshots/light.png)                                            | ![Dark theme](docs/screenshots/dark.png)                                            |
| <img src="docs/screenshots/mobile-light.png" alt="Light theme on mobile" width="220"> | <img src="docs/screenshots/mobile-dark.png" alt="Dark theme on mobile" width="220"> |

Component stories: [bremade.github.io/bremauer.cc](https://bremade.github.io/bremauer.cc/)

## Stack

- Angular 21: standalone components, signals, zoneless change detection
- `@angular/ssr` for build-time prerendering
- Angular Material and CDK, styled with custom design tokens
- Transloco for the EN/DE switch
- Vitest, Playwright with axe, Storybook, ESLint, Prettier, Husky
- GitHub Actions for CI, releases (release-please) and deployment

## Getting started

Requires Node 26 (see `.nvmrc`) and pnpm.

```bash
pnpm install
pnpm dev              # http://localhost:4200
```

| Command                | What it does                                             |
| ---------------------- | -------------------------------------------------------- |
| `pnpm build`           | Production build, prerendered to `dist/`                 |
| `pnpm preview`         | Serves the build locally on port 4000                    |
| `pnpm test`            | Unit tests (`pnpm test:watch` for watch mode)            |
| `pnpm test:coverage`   | Unit tests with coverage report in `coverage/`           |
| `pnpm e2e`             | Playwright tests on desktop and mobile projects          |
| `pnpm images`          | Regenerates the screenshots and the social preview image |
| `pnpm storybook`       | Component stories on port 6006                           |
| `pnpm build-storybook` | Static Storybook build                                   |
| `pnpm lint`            | ESLint                                                   |
| `pnpm format`          | Prettier                                                 |

A pre-commit hook runs ESLint and Prettier on staged files.

## Project structure

```
src/app/domains/
├── portfolio/
│   ├── data-access/   content (skills, projects, timeline…) and types
│   └── feature/       one component per page section, plus header and footer
└── shared/
    ├── ui/            presentational components (cards, section header)
    └── util/          theme, language, icons, view transitions
src/assets/i18n/       English and German texts
public/                static files, including the card artwork
```

More detail in [docs/architecture.md](./docs/architecture.md), [docs/tech-stack.md](./docs/tech-stack.md) and [docs/testing.md](./docs/testing.md).

## Deployment

`pnpm build` writes the finished site to `dist/bremauer-cc/browser/`. The `deploy.yml` workflow builds a release tag and uploads that folder to the web server over SSH.

## Contact

[contact@bremauer.cc](mailto:contact@bremauer.cc), or via the links on [bremauer.cc](https://bremauer.cc).

## License

Copyright (c) 2026 Jan Bremauer. All rights reserved. This repository is public for viewing only; see [LICENSE](./LICENSE).
