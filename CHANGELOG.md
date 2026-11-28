# Change Log

All notable changes to the "Jerry's Pixel Icons" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [Unreleased]

### Added

- Essential folders pack: build output, coverage, tests, mocks, `.github`, `.husky`,
  `.storybook`, modules, features, guards, pipes, migrations, images, fonts, logs,
  vendor, packages, Docker, Kubernetes, infra, cache and more (closed and open).
- Tooling and CI pack: Jest, Cypress, Storybook stories, Webpack, Rollup, Babel,
  Turborepo, Nx, Stylelint, PostCSS, commitlint, Vercel, Netlify, GitHub Actions,
  GitLab CI, Jenkins, Dependabot, CODEOWNERS, Firebase, AWS, Nginx, Makefile,
  EditorConfig, Compose and lock files.
- Languages and media pack: GIF, CSV, logs, MDX, Protobuf, SQLite, binaries,
  certificates, TeX, Elixir, Haskell, Clojure, Julia, Perl, Nix, WASM, Vim, pytest,
  Composer, Gems, Cargo, Gradle, Maven, requirements, 3D models and JSON5, plus more
  image, audio and video extensions.
- Language ID fallbacks, so files without a known name or extension (for example
  `Dockerfile.dev` or shebang scripts) get the icon of their detected language.
- Workspace root folder icon.
- Light-theme artwork: icons with pale outlines get a darker-outline variant that
  VS Code uses with light colour themes. The gallery shows it in light mode.
- Gallery news now highlights only the latest announcement, with a collapsible
  history of the rest; new sample projects (tooling and CI, languages and media) and
  light-mode artwork in the sample explorer, lookup and news.
- `pnpm run build-art` / `build-light` tooling and catalog fields `languageIds`,
  `lightIcon` and `defaults.rootFolder`.
- NestJS pixel-art icon colors for 16 file roles, Nest CLI config names, and a
  NestJS sample project and pack filter in the gallery.
- Gallery filename and folder lookup with matching-rule explanations and a link
  to request missing associations.
- Interactive 16 px sample explorer for frontend, Python and infrastructure,
  and a gallery news section linking to individual icons.
- Development Tools pack: Biome, Ruff, uv, Just, Dev Containers and Renovate,
  including closed and open `.devcontainer` folder icons.
- Downloadable before/after artwork sheets on pull requests that change SVGs.

### Changed

- `dist`, `build`, `out` and `release` folders now have their own icon instead of `bin`.
- `docker-compose.yml` uses the Compose icon instead of the Docker one.
- Use a live Visual Studio Marketplace version badge in the README.

## [0.4.0] - 2026-11-05

### Fixed

- Correct routing associations to reference the existing `router` icon.
- Replace unsupported wildcard mappings with exact filenames and compound extensions.
- Add expanded icons for the `views`, `contents`, and `example` folder aliases.
- Remove redundant case-insensitive filename aliases without changing their behavior.
- Replace TypeScript scaffold tasks that referenced a nonexistent `src` directory.

### Added

- Manual release preparation with automatic version increments and reviewable PRs.
- Approval-gated Marketplace publishing of tested VSIX artifacts using OIDC,
  followed by public package hash verification.

- Refreshed existing file and folder pixel artwork from the `add` branch.
- Exact `go.mod` and `go.sum` associations maintained in the canonical catalog.

- Ten native pixel-art SVGs: PDF, compressed archives, fonts, Jupyter Notebook,
  Angular, Nuxt, Vitest, Playwright, Kubernetes and Terraform.
- Specific file/extension associations for the new pack, preserving generic
  JSON/YAML/TypeScript mappings and unrelated existing icons.
- Artwork attribution/license notices distributed with the gallery and VSIX.

- A same-repository static icon gallery, generated from the canonical catalog,
  with search, type filters, sorting, open-folder previews, light/dark appearance,
  association details, original SVG downloads and URL-persisted search state.
- Optional catalog presentation labels and search tags without changing theme output.
- Standalone gallery build/local-preview commands and desktop/mobile browser tests.
- Gallery build artifacts and Chromium browser checks in CI.
- Gated GitHub Pages deployment from `master` after the complete test matrix and
  browser checks, with job-scoped permissions and a protected deployment environment.
- Post-deployment HTTP verification of every published gallery file against the
  tested commit, with bounded concurrency, timeouts and CDN-propagation retries.
- Regression tests for publication guards, permissions and stale/missing public assets.
- Pages activation, deployment troubleshooting and optional custom-domain documentation.

- Static theme validation and regression tests for associations, SVG XML, and folder states.
- Automatic linting, validation, and tests before packaging.
- A single source catalog and editor schema, with deterministic theme generation
  and a read-only stale-output check.
- Automatic closed/open folder definitions and aliases from one catalog entry.
- GitHub Actions validation and VSIX packaging checks on Node.js 22 and 24, with
  downloadable build artifacts and no automatic Marketplace publication.
- Verification of actual VSIX contents against the source theme and icon files.
- A contributor guide covering palette references, logical grid, SVG export,
  naming, catalog edits, and manual visual checks.
- An icon-request issue form and a pull-request checklist.

### Changed

- The generated theme normalizes case-insensitive association names and sorts
  output deterministically, preserving all existing icon definitions and mappings.
- Pin the development package manager to pnpm 12.15.0.

## [0.3.0] - 2026-02-04

- Historical version recorded by repository commit `515ab8e` (`v0.3.0`). This entry
  records repository history; a Marketplace publication date has not been verified.
