# `.claude/` — Claude Code tooling for ban-toan-app

Instruction files for Claude Code. Nothing here is built, bundled or deployed; deleting the folder cannot affect the app.

## What is here

| Folder | Contents |
|---|---|
| `skills/ban-toan-conventions` | **Written for this repo.** Stack, test setup, quota/payment rules. Read first; it overrides the rest. |
| `skills/*` (other 18) | Generic skills adapted from ECC (React, TypeScript, Vite, Postgres, API design, security, TDD, verification, accessibility, e2e, error handling, git). |
| `agents/` | `react-reviewer`, `typescript-reviewer`, `react-build-resolver`, `build-error-resolver`, `security-reviewer`, `database-reviewer`, `planner`. |
| `commands/` | `/react-review`, `/react-test`, `/build-fix`, `/ecc-plan`, `/ecc-code-review` (prefixed so they do not clash with the built-in `/plan` and `/code-review`). |
| `rules/react/` | React rules, loaded only when `.tsx` / `.jsx` files are involved. |

## Origin

Copied from [everything-claude-code](https://github.com/affaan-m/everything-claude-code) v2.2.3 (MIT, see `ECC-LICENSE`), keeping about 37 files out of roughly 70 agents and 300 skills. Changes made on top:

- "MUST BE USED" / "PROACTIVELY" wording removed from agent descriptions.
- Links and references to parts of ECC that were not copied (`tdd-guide`, `/prp-*`, `/plan-canvas`, the package-manager script, …) removed or pointed at what exists.
- Rules point at `ban-toan-conventions` instead of the missing `typescript/` and `common/` rule sets.
- Descriptions that mentioned Next.js or Jest as the default now say this is a Vite + Vitest repo.

## Known gaps

- Several generic skills (`react-patterns`, `react-performance`, `frontend-patterns`, and the rules) still contain Next.js / server-component sections that do not apply here. They are harmless; the conventions skill says what applies.
- The skills suggest 80% coverage. This repo does not measure it.

## Maintaining

- **Add a repo rule:** put it in `skills/ban-toan-conventions/SKILL.md`, not in an ECC file, so updates from upstream stay easy to diff.
- **Update from upstream:** compare against the ECC repo at the version above; do not re-run its installer (it pulls in far more than is kept here).
- **Remove:** delete this folder.
