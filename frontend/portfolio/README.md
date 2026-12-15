# Portfolio app

Vue 3 + TypeScript + Vite single-page app. See the [root README](../../README.md) for commands, content files and deployment.

Code layout:

- `src/data/` — content (JSON) and typed accessors (`index.ts`)
- `src/types/content.ts` — content types
- `src/i18n/ui.ts`, `src/composables/useLocale.ts` — FR/EN interface labels and locale handling
- `src/composables/` — theme, SEO (title/meta per route), reveal-on-scroll directive
- `src/components/`, `src/pages/` — UI
- `src/styles/` — design tokens and base styles
- `scripts/` — sitemap generation and anonymization check, run by `npm run build`
