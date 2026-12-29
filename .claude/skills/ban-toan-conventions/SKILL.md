---
name: ban-toan-conventions
description: Conventions of the ban-toan-app repo (Vite SPA + Vercel serverless API + Postgres + MoMo): where code lives, how tests are written and run, the atomic quota pattern, payment rules, and the vi/en text helper. Use before writing or reviewing code in this repo; it overrides the generic ECC skills when they differ.
---

# ban-toan-app conventions

The other skills, agents and rules in `.claude/` come from ECC and are generic. Where they disagree with this file, **this file wins**.

## Stack (what is and is not here)

- **Vite 8 single-page app**, React 19, TypeScript. No Next.js, no server components, no `"use client"`, no SSR, no Jest, no MSW, no Playwright.
- **API:** `api/*.ts` are thin Vercel functions; the logic is in `server/{chat,pay,db,http}`. Handlers take an injected env (`ChatEnv`, pay env) so tests can fake the model, clock and stores.
- **Database:** Postgres (Supabase in production). Tests run on PGlite; CI also runs `test:postgres` against real Postgres 16.
- **Lint:** `oxlint` (`react/rules-of-hooks` is an error). **Types:** `tsc -b`.

## Commands

| Task | Command |
|---|---|
| Everything CI runs | `npm run check` (lint + test + build) |
| API / payment / tutor tests | `npm run test:server` |
| Maths-content tests (needs `pip install -r scripts/requirements.txt` for SymPy) | `npm run test:content` |
| React component tests | `npm run test:ui` (Vitest) |
| Postgres suites only | `npm run test:postgres` |

## Tests: pick the right kind

- **Server and content logic:** plain `tsx scripts/<name>.test.ts` scripts. Add the file to the matching list in `package.json` (`test:server` or `test:content`), or it never runs in CI.
- **React components:** Vitest + React Testing Library, `*.test.tsx` next to the component. Use `src/test/render.tsx`:
  - `renderAt(path, ui)` renders inside the router.
  - `fakeServer({ "POST /api/x": () => ({ body }) })` replaces `fetch`; an unlisted request fails the test. `sent(key)` returns the JSON bodies sent.
  - `src/test/setup.ts` clears storage and resets the store after every test.
- Test behaviour a learner sees (text, buttons, saved state), not implementation. Do not chase a coverage percentage: only the Premium upgrade, tutor chat and exam pages have component tests so far.
- A new bug fix needs a test that fails without the fix. For races, fire the requests in parallel (see the quota tests in `scripts/chat.test.ts`, `check.test.ts`, `db.test.ts`).

## Text and language

- UI text is Vietnamese first, English second: `t(lang, "tiếng Việt", "English")` from `src/lib/text.ts`, with `lang = useLang()` from `src/ui/useLang.ts`. Never add a string in one language only.
- Learner state lives in `localStorage` key `ban-toan` through `src/lib/store.ts`; read and write it through the store, not `localStorage` directly.
- Imports use explicit `.ts` / `.tsx` extensions.

## Server rules that must not regress

- **Limits are claimed atomically.** Use `Quota.claim(limits, now)` to check and record in one step, and `Quota.release(keys, claimedAt)` to give a turn back when the work fails (a failed marking costs nothing). Never "check, await, then add": parallel requests overrun it. The Postgres version takes `pg_advisory_xact_lock` per key.
- **Payments (MoMo):** verify the IPN signature with a timing-safe compare; compare the paid amount with the amount stored for the order; `markPaid` must be idempotent; refuse IPNs when MoMo is not configured with a real secret. Admin endpoints need a bearer token compared in constant time.
- **Secrets:** only `VITE_*` values may reach the browser, and those must be public by design (support email, Supabase URL, Supabase anon key). The Supabase table `ban_toan_drill` is written with the anon key, so its row-level security (not in this repo) is a real control.
- **Raw HTML:** the five `dangerouslySetInnerHTML` uses are safe only because input is KaTeX-escaped or passed through `sanitizeSvg`. Any new one needs the same.

## Build

- `vite.config.ts` uses `build.rolldownOptions` and `output.codeSplitting.groups` (the Rollup names are deprecated in Vite 8).
- Heavy libraries (elk, pdf, mermaid, cytoscape, katex) are lazy chunks kept out of the offline cache on purpose. The "chunks larger than 500 kB" warning is expected; do not "fix" it by loading them eagerly.
