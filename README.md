# Portfolio — Antoine Dupret

Bilingual (FR/EN) portfolio built with Vue 3 + TypeScript + Vite, auto-deployed to GitHub Pages: <https://onyxaleroy.github.io>

## Getting started

```bash
cd frontend/portfolio
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + anonymization check + production build
npm run preview  # serve the production build
```

Push to `main` and the GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and publishes `dist/` to the `gh-pages` branch.

## Pages

| Route | Content |
|---|---|
| `/` | One-page home: hero, about, journey (experience + education), featured projects, skills, contact |
| `/projects` | All projects, filterable by type (`?kind=pro\|perso\|school`) and technology (`?tech=Symfony`) |
| `/projects/:slug` | Project detail |
| `/cv` | Printable resume generated from the same data (Print → Save as PDF) |

## Content

All content lives in `frontend/portfolio/src/data/` and is typed by `src/types/content.ts`. Translatable fields are `{ "fr": ..., "en": ... }` objects; UI labels are in `src/i18n/ui.ts`.

| File | What |
|---|---|
| `profile.json` | Name, title, tagline, bio, contact links |
| `experience.json` | Jobs; `projects` lists the slugs of projects delivered there |
| `education.json` | Degrees |
| `projects.json` | Projects (`kind`: `pro`, `perso` or `school`; `featured` puts it on the home page) |
| `repos.json` | Smaller repositories listed compactly under the projects |
| `skills.json` | Skill groups; each skill links to the projects whose `stack` contains its name or one of its `aliases` |

Entries with `"todo": true` are shown (dimmed) in `npm run dev` only, never in production: fill them in and remove the flag.

To add a screenshot to a project, put the file in `public/images/projects/` and set `"image": "/images/projects/<file>"`. Without one, a cover is generated from the project's stack.

## Anonymization of client projects

Professional projects are client work: describe the domain generically ("public administration — higher education"), never the client, product, internal hostnames or colleagues, and publish no screenshots. `scripts/check-anonymization.mjs` scans `src/`, `public/` and the built `dist/` for known confidential names and **fails the build** if one appears. Add new names to its `FORBIDDEN` list when you start a new assignment.
