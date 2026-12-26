# Infinity Theme Playground

Local documentation site and test bench for the two packages in `../infinitylib`:

- `@infinitylib/infinity-theme`: design tokens and CSS component styles (`src/css/index.css`);
- `@infinitylib/infinity-theme-vue`: Vue wrappers (`src/index.ts`).

The site is a small Vue 3 + Vite application with hash based navigation. The
navbar switches between three sections, each with its own sidebar:

- **Components** (`#/components/`, `#/components/installation`,
  `#/components/<id>`): overview, installation, the base Elements family and
  the library components grouped by family.
- **Layout** (`#/layouts/`, `#/layouts/<id>`): the Infinity Theme Layout
  subsite, with its overview and the layout candidates.
- **Customization** (`#/customization/`, `#/customization/<topic>`): colors,
  typography, cascade layers and skins.

Code examples are highlighted with Shiki, using a theme built on the design
tokens so light and dark modes share one stylesheet.

## Run

```sh
bun install
bun run dev
```

Other commands: `bun run build` (type check and production build),
`bun run preview`, `bun run type-check`.

Requirements: Bun 1.4 or newer, and both packages present in `../infinitylib`
next to the `infinityapp` folder.

## How it works

No build of the libraries is needed. `vite.config.ts` and `tsconfig.json`
resolve both package names directly to their sources in `../infinitylib`:

- `@infinitylib/infinity-theme` points at
  `../infinitylib/infinity-theme/src/css/index.css`;
- `@infinitylib/infinity-theme-vue` points at
  `../infinitylib/infinity-theme-vue/src/index.ts`.

Editing a CSS file or a Vue wrapper in the libraries is picked up by Vite
immediately, and a newly exported wrapper can be imported without rebuilding
or publishing anything. If the playground folder moves, update the relative
paths in `vite.config.ts` and `tsconfig.json`.

## Code highlighting

Shiki (`shiki` and `@shikijs/langs`, version 4.6.0) highlights the snippets on
demand:

- `src/lib/code-theme.ts` describes the syntax theme with `--it-code-*`
  variables, so colours follow the active light or dark mode;
- `src/lib/highlight.ts` lazily loads the engine and the grammars (`vue`,
  `html`, `css`, `typescript`, `javascript`, `json`, `bash`);
- `src/components/docs/CodeBlock.vue` renders a snippet and keeps plain text if
  a grammar cannot be loaded.

A snippet without a matching grammar, such as the folder tree on the
Installation page, stays plain and readable.

## Site structure

- `src/App.vue`: sticky `ItNavbar` with top links, `ItSidebar` grouped by
  family (drawer below 64rem), hash routing, page rendering, footer and theme
  persistence through `localStorage` (with a system preference fallback).
- `src/components/docs/OverviewPage.vue`: project overview and usage.
- `src/components/docs/InstallationPage.vue`: running the playground and using
  the packages in an application.
- `src/components/docs/LayoutsOverviewPage.vue`: landing page of the Infinity
  Theme Layout subsite (`#/layouts/`), with principles and candidate cards.
- `src/components/docs/CustomizationPage.vue`: renders a customization topic
  from `src/customization.ts`.
- `src/components/docs/ComponentPage.vue`: component header (title, summary,
  badge and component name), then the demo.
- `src/components/docs/DemoBlock.vue`: example group with a title, a
  description and stacked examples.
- `src/components/docs/DemoExample.vue`: one possibility of the component:
  label, optional note, preview zone containing only the component, and its
  highlighted Vue code below.
- `src/catalog.ts`: families and component entries, the single source for the
  sidebar and component pages.
- `src/demos/`: one demo component per catalog entry.

## Two layers of components

Every component carries a badge in the page header:

- **Lib**: imported from `@infinitylib/infinity-theme-vue` or styled by
  `@infinitylib/infinity-theme`. These are the library components, including
  the Elements family for bare HTML styles such as headings, paragraphs, links
  and tables.
- **App**: local components written in `src/components/it/`, styled in
  `src/styles/it/` with the same `it-*` classes, tokens and cascade layers. They
  are usable right away, without waiting for a library release, and can be
  promoted to the packages when their API is settled.

The sidebar changes with the active navbar section. In `Components`, the
library entries stay under their families (Elements, Actions, Forms, Display,
Feedback) with Getting started (Overview, Installation). In `Layout`, all App
components are
listed in their own sidebar, ordered as the future
`infinity-theme-layout` candidates under `#/layouts/<id>`. In `Customization`,
the sidebar lists the topics of `CUSTOMIZATION_TOPICS` from
`src/customization.ts`. `LAYOUT_ORDER` in `src/catalog.ts` controls the Layout
order and `LAYOUT_ENTRIES` is the filtered list used by the sidebar and the
Layout overview.

App components cover what the library does not ship yet:
`ItCard` (with `ItCardBody`, `ItCardTitle`, `ItCardActions`), `ItAccordion`,
`ItDialog`,
`ItConfirmDialog`, `ItErrorBanner`, `ItFooter`, `ItNavbar`,
`ItSidebar`, `ItToast`, `ItThemeToggle`,
`ItCopyField`, and the layout primitives `LContainer`, `LGrid`, `LFlex`.

## Add a component

1. **Local CSS**: create `src/styles/it/<name>.css` with `--it-*` tokens and
   `it-*` classes, then import it from `src/styles/it/index.css`.
2. **Local wrapper**: create `src/components/it/ItXxx.vue`, export it from
   `src/components/it/index.ts` and add shared types to
   `src/components/it/types.ts` when needed.
3. **Demo**: create `src/demos/XxxDemo.vue` with `DemoBlock` groups and one
   `DemoExample` per possibility (label, note, preview with only the component
   inside, and its `code` snippet).
4. **Catalog**: add an entry in `src/catalog.ts` with its family,
   `source: 'app'`, summary and demo, then append its id to `LAYOUT_ORDER` so
   it appears in the `Layout` section and is served under `#/layouts/<id>`.
   The sidebar link, the subsite card and the page are generated from it.
5. **Validate**: run `bun run build` in the playground, then the checks of the
   libraries when the component is promoted from `app` to `lib`.

For a library component, export it from `infinity-theme-vue/src/index.ts`, add
its demo and add a catalog entry with `source: 'lib'`.
