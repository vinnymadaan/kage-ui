# Kage UI

A small React + TypeScript component library and visual playground inspired by Ninja Arashi’s moonlit silhouettes, cold teal light, and restrained crimson. The game images are references for atmosphere; this project uses original CSS art and does not bundle game assets.

## Start

```sh
npm install
npm run dev
```

`npm run build` creates a production build in `dist/`.

## Components

- `SiteNav` — responsive primary navigation with configurable links and action.
- `Hero` — editorial hero with configurable copy and calls to action.
- `SectionHeading` — indexed section title and optional supporting copy.
- `Container` and `Grid` — shared responsive layout primitives.
- `ProjectCard` — linked project tile with three palette treatments.
- `Reveal` — one-time viewport reveal that respects reduced motion.
- `CursorGlow` — non-interactive desktop pointer atmosphere, disabled for coarse pointers and reduced motion.
- `SiteFooter` — brand, contact link, and configurable navigation.

Import the pieces you need from `src/components.tsx` and include `src/styles.css` once. Props and defaults are defined beside each component. All content remains in the document when motion is disabled.

## Theme tokens

Core CSS custom properties are defined in `src/styles.css`: `--ink`, `--ink-raised`, `--ink-soft`, `--text`, `--muted`, `--teal`, `--teal-deep`, `--red`, and `--line`. Override them in a project theme to carry the signature into new work.
