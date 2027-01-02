---
name: build-deploy-vercel
description: Build, test, and deploy the Bàn Toán web app to Vercel. Covers full CI flow: lint, content tests, UI tests, SEO build, production build, and deployment verification. Use when asked to build, deploy, or verify a Vercel release.
---

# Build and Deploy on Vercel

In Windows PowerShell, run the examples with `npm.cmd` and `npx.cmd` (for example, `npm.cmd run typecheck`). Keep the execution policy unchanged.

Builds the Bàn Toán React/Vite web app and deploys it to Vercel. The build runs TypeScript checks, Vite production build, SEO generation, security build, science routes test, and UI tests before pushing.

## 1. Pre-build checks

```bash
npm run typecheck     # TypeScript project references
npm run lint          # oxlint
npm run test:ui       # Vitest + React Testing Library
npm run test:content  # Math content checks (KaTeX, SymPy, Vietnamese)
```

## 2. Build for production

```bash
SEO_SITE_URL=https://ban-toan.vercel.app npm run build
```

This runs `tsc -b && vite build && tsx scripts/build-seo.ts && tsx scripts/security-build.ts && tsx scripts/science-routes.test.ts`.

Output goes to `dist/`. The build also copies `dist/404.html` from `index.html` for GitHub Pages fallback.

## 3. Deploy to Vercel

```bash
vercel --prod
```

Requires `DATABASE_URL` env var set in Vercel (SQLite doesn't persist on serverless). After deploy:

```bash
npm run db:migrate    # apply pending migrations on Postgres
npm run db:status     # verify migration versions
```

## 4. Function limit

Vercel Hobby plan allows **12 serverless functions per deployment**. The `api/` directory already has exactly 12 files. `scripts/check.test.ts` enforces this. Do not add more `api/` files without removing others.

## 5. Verify production

```bash
npm run preview       # local preview of production build
npm run test:seo      # SEO regression test
```

Production canonical URL: `https://ban-toan.vercel.app` (set in `scripts/seo-meta.ts` and `docs/operations/brand-seo.md`).
