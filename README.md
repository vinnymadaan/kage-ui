# Kage UI

A small React + TypeScript component library and visual playground inspired by Ninja Arashi’s moonlit silhouettes, cold teal light, and restrained crimson. The game images are references for atmosphere; this project uses original CSS art and does not bundle game assets.

## Start

```sh
npm install
npm run dev
```

`npm run build` creates a production build in `dist/`.

## Components

- **Navigation and page structure:** `SiteNav`, `Hero`, `SectionHeading`, `SiteFooter`, `Container`, `Grid`, `BentoGrid`, `BentoItem`, `SplitSection`, `Marquee`.
- **Cards and content:** `ProjectCard`, `FeatureCard`, `StatCard`, `QuoteCard`, `PriceCard`, `ArticleCard`.
- **Feedback and status:** `ProgressMeter`, `NinjaLoader`, `Skeleton`, `Reveal`.
- **Game UI:** `GameHUD`, `GameTile`, `CooldownSlot`, `KunaiIcon`.
- **Atmosphere and motion:** `BlossomField`, `SwordSlashCursor`, `KunaiCursor` (compatibility alias), `NinjaAtmosphere`, `CursorGlow`.

The atmosphere components are opt-in. `BlossomField` accepts a petal count, `SwordSlashCursor` accepts an enable flag and density, and `NinjaAtmosphere` combines both. The cursor effect uses one soft sword silhouette and a continuous trail that smoothly follows pointer direction. Effects turn off for coarse pointers or reduced motion; blossom and cursor layers never capture pointer input. `Reveal` keeps content visible when reduced motion is requested.

Import the pieces you need from `src/components.tsx` and include `src/styles.css` once. Props and defaults are defined beside each component. `src/App.tsx` is a live catalogue of layouts, cards, loading states, HUD elements, and atmosphere effects.

## Theme tokens

Core CSS custom properties are defined in `src/styles.css`: `--ink`, `--ink-raised`, `--ink-soft`, `--text`, `--muted`, `--teal`, `--teal-deep`, `--red`, and `--line`. Override them in a project theme to carry the signature into new work.
