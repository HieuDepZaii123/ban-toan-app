---
name: ban-toan-conventions
description: Code conventions for the Bàn Toán repo (Vite SPA + Vercel serverless API + Postgres + MoMo): where code lives, which kind of test to write, the vi/en text helper, the atomic quota pattern, payment and raw-HTML rules. Use before writing or reviewing code here. For running the app see run-ban-toan; for the release flow see build-deploy-vercel.
---

# Bàn Toán conventions

## Stack, and what is not here

- **Vite 8 single-page app**, React 19, TypeScript. No Next.js, server components, `"use client"`, SSR, Jest, MSW or Playwright.
- **API:** `api/*.ts` are thin Vercel functions; the logic is in `server/{chat,pay,db,http}`. Handlers take an injected env (`ChatEnv`, the pay env) so tests can fake the model, the clock and the stores.
- **Database:** Postgres (Supabase in production). Tests run on PGlite; CI also runs `test:postgres` against real Postgres 16.
- **Lint:** `oxlint` (`react/rules-of-hooks` is an error). **Types:** `tsc -b`. Node >= 22.13.

## Pick the right kind of test

- **Server and content logic:** plain `tsx scripts/<name>.test.ts` scripts. Add the file to the matching list in `package.json` (`test:server`, `test:content`, `test:reasoning`, `test:offline`), or CI never runs it.
- **React components:** Vitest + React Testing Library + jsdom (`npm run test:ui`), `*.test.tsx` next to the component. Use `src/test/render.tsx`:
  - `renderAt(path, ui)` renders inside the router.
  - `fakeServer({ "POST /api/x": () => ({ body }) })` replaces `fetch`; a request with no matching key fails the test. `sent(key)` returns the JSON bodies sent to that route.
  - `src/test/setup.ts` clears storage and resets the store after every test, so tests do not leak state.
- Test what a learner sees (text, buttons, saved state), not implementation. Do not chase a coverage percentage.
- A bug fix needs a test that fails without the fix. For races, fire the requests in parallel (see the burst tests in `scripts/chat.test.ts`, `scripts/check.test.ts`, `scripts/db.test.ts`).
- Maths-content tests call SymPy: `pip install -r scripts/requirements.txt` first.

## Text and state

- UI text is Vietnamese first, English second: `t(lang, "tiếng Việt", "English")` from `src/lib/text.ts`, with `lang = useLang()` from `src/ui/useLang.ts`. Never add a string in only one language.
- Learner state is in `localStorage` key `ban-toan`, behind `src/lib/store.ts`. Read and write through the store, not `localStorage` directly.
- Imports use explicit `.ts` / `.tsx` extensions.

## Server rules that must not regress

- **Limits are claimed atomically.** `Quota.claim(limits, now)` checks and records in one step; `Quota.release(keys, claimedAt)` gives a turn back when the work fails (a failed marking costs nothing). Never "check, await, then add": parallel requests overrun the limit. The Postgres version takes `pg_advisory_xact_lock` per key.
- **Payments (MoMo):**
  - Verify the IPN signature with a timing-safe compare.
  - Compare the paid amount with the amount stored for the order.
  - Keep `markPaid` idempotent.
  - Refuse IPNs when MoMo is not configured with a real secret.
  - Admin endpoints need a bearer token compared in constant time.
- **Secrets:** only `VITE_*` values reach the browser, and those must be public by design (support email, Supabase URL, Supabase anon key). The `ban_toan_drill` table is written with the anon key, so its row-level security in Supabase (not in this repo) is a real control.
- **Raw HTML:** every `dangerouslySetInnerHTML` must receive KaTeX-escaped text or output of an allowlist sanitizer such as `sanitizeSvg` (`src/chat/diagram.ts`). A new use needs the same, plus a test with hostile input.

## Build

- `vite.config.ts` uses `build.rolldownOptions` and `output.codeSplitting.groups`; the Rollup names are deprecated in Vite 8.
- Heavy libraries (elk, pdf, mermaid, cytoscape, katex) are lazy chunks kept out of the offline cache on purpose. The "chunks larger than 500 kB" warning is expected; do not remove it by loading them eagerly.
- `npm run build` also runs the SEO build, the security build check and the science-route test; `npm run check` is lint + all tests + build, the same as CI.
