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
- **Ninja motifs:** `NinjaMask`, `Shuriken`, `Katana`, `BrushStroke`, `ToriiGate`, `PaperLantern`, `HankoStamp`.
- **Background materials:** `SeigaihaPattern`, `AsanohaPattern`, `ShojiTexture`, `SumiBackdrop`, `WashiPaper`.
- **Atmosphere and motion:** `BlossomField`, `NinjaAtmosphere`, `SmokeTrailCursor`, `CursorGlow`.

The theme uses Void `#090909`, Charcoal `#171717`, Blood `#8E151B`, Washi `#C8BDAA`, and Stone `#77766E` as its core palette. Typography uses Noto Sans JP and Zen Kaku Gothic New for Japanese and body copy, Barlow Condensed and Oswald for display hierarchy, and Cormorant Garamond for editorial accents.

The atmosphere components are opt-in. `BlossomField` accepts a petal count, and `NinjaAtmosphere` provides a configurable blossom layer. `SmokeTrailCursor` emits fading smoke puffs as the pointer moves and briefly increases density over links, buttons, and form controls. Effects turn off for coarse pointers or reduced motion and never capture pointer input. `Reveal` keeps content visible when reduced motion is requested.

Import the pieces you need from `src/components.tsx` and include `src/styles.css` once. Props and defaults are defined beside each component. `src/App.tsx` is a live catalogue of layouts, cards, loading states, HUD elements, and atmosphere effects.

## Theme tokens

Core CSS custom properties are defined in `src/styles.css`: `--ink`, `--ink-raised`, `--ink-soft`, `--text`, `--muted`, `--teal`, `--teal-deep`, `--red`, and `--line`. Override them in a project theme to carry the signature into new work.
