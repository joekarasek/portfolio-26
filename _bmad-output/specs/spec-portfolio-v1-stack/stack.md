# Stack — Portfolio v1

Implementation choices for the first iteration. Downstream build skills treat these as fixed unless the spec is updated.

## Runtime & build

| Layer | Choice | Notes |
|---|---|---|
| UI | React 18+ | Component model for the single page |
| Language | TypeScript | Typed components and content structures |
| Bundler / dev server | Vite | Fast local dev and production build |

## Tooling

| Concern | Choice | Ruled out |
|---|---|---|
| Lint | oxlint | eslint |
| Format | oxfmt | prettier |

## Styling

| Concern | Choice |
|---|---|
| Preprocessor | SCSS |
| Class naming | BEM (`block__element--modifier`) |
| Design tokens | CSS custom properties — a small variable layer (color, spacing, typography scale) consumed by SCSS rules |

Styles stay functional, not decorative: enough structure to keep spacing and type consistent; no visual design pass in v1.
