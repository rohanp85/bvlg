# Brahm Varchas website

Marketing and catalogue website for Brahm Varchas, built from the Figma file
`LSwtaNTItZ5GEMg7Li9acT` ("BV Development"). Learner accounts, checkout, payments, enrolment and
course delivery stay in the Vacademy LMS.

- Next.js 16.4 (App Router, Cache Components), React 19, TypeScript (strict)
- CSS Modules + design tokens as CSS variables (`src/app/globals.css`), no CSS framework
- Self-hosted fonts: Lato 2.0 (incl. Medium/SemiBold) and Noto Sans Devanagari

## First-time setup

```bash
npm install
node scripts/fetch-figma-assets.mjs   # downloads the 72 design assets into public/figma/
cp .env.example .env.local            # then fill in what you have
npm run dev                           # http://localhost:3000
```

`fetch-figma-assets.mjs` must run on a machine that can reach www.figma.com. The asset links in
`scripts/figma-assets.json` were issued on 12 Oct 2026 and expire about a week later. After that,
re-export the assets from Figma (same file names) into `public/figma/`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (also type-checks) |
| `npm run start` | Serve the production build (`PORT` env, default 3000) |
| `npm run lint` | ESLint |

## Project layout

```
src/
  app/                 routes (Home, API route handlers), global tokens
  components/
    ui/                Button (4 variants), Eyebrow
    layout/            Header, MegaMenu, LanguageToggle, Footer, ChetanLauncher, StreamIcon
    course/            CourseCard
    home/              the 11 Home sections
  content/             CMS-shaped seed content (streams, navigation, Home copy)
  lib/lms/             Vacademy integration boundary (unconfigured; see docs/lms-integration.md)
  fonts/               self-hosted woff2 files
scripts/               Figma asset manifest + downloader
docs/                  audit, Figma inventory, build/QA report, LMS integration notes
```

## Deploying to a Hostinger VPS

The site needs a Node.js server (route handlers, image optimisation, cached LMS data), so deploy it
as a Node app, not a static export.

```bash
# on the VPS (Node 20.9+ / 22 LTS)
git clone <repo> bv-website && cd bv-website
npm ci
node scripts/fetch-figma-assets.mjs     # or copy public/figma/ from a machine that already has it
cp .env.example .env.production && nano .env.production
npm run build
npx pm2 start npm --name bv-website -- start   # listens on PORT (default 3000)
```

Put Nginx in front (TLS via Let's Encrypt) and proxy to `127.0.0.1:3000`.
