---
name: content-generate-math
description: Generate math lesson content, problems, solutions, and knowledge base entries for the Bàn Toán web app. Works with Rust content generator (content-rust/) and TypeScript content modules. Use when asked to create or regenerate math content without losing existing data.
---

# Generate Math Content

In Windows PowerShell, use `npm.cmd` and `npx.cmd`. Replace `<id>` with an actual identifier without angle brackets, or run the entire knowledge suite with `npx.cmd --offline tsx scripts/knowledge.test.ts`.

Generates math lesson content, practice problems, step-by-step solutions, and knowledge base entries for the Bàn Toán web app. Uses the Rust content generator in `content-rust/` and TypeScript content modules in `src/content/`.

## 1. Content structure

| Path | Purpose |
|---|---|
| `src/content/cards.ts` | Topic cards and Nhìn / Làm / Kết guides |
| `src/content/guides.ts` | Topic guide content |
| `src/content/<id>.ts` | Lesson exports `lesson` and `questions` |
| `src/content/knowledge/<id>.ts` | Knowledge base exports `<id>Knowledge` |
| `src/content/grades/lopNN.ts` | Grade-level lessons via `bai(...)` |
| `content-rust/Cargo.toml` | Rust content generator manifest |

## 2. Generate content with Rust

```bash
# Check content without writing
npm run content:check

# Write generated content
npm run content:generate
```

The Rust generator writes to `src/content/` and preserves existing content. Run `content:check` first to validate before writing.

## 3. Add a new topic sheet

1. Add card in `src/content/cards.ts` and guide in `src/content/guides.ts`
2. Write `src/content/<id>.ts` exporting `lesson` and `questions`
3. Register in `src/content/loadTopic.ts`
4. Set `status: "ready"` and provide `questions` count
5. Each question: 4 choices, 1 answer, 1 hint, 3 steps; distractors must be real confusions (sign errors, missing terms, wrong substitution)

## 4. Add knowledge base content

Write `src/content/knowledge/<id>.ts` exporting `<id>Knowledge`, register in `src/content/knowledge/index.ts`. Each entry includes:

- General overview
- 5–8 detailed sections (definition, theorem, formula, method, note, example)
- «cần nhớ» (remember) section
- Links to related topics
- SymPy checks for all numeric examples

## 5. Verify

```bash
npx tsx scripts/knowledge.test.ts <id>   # single knowledge entry
npm run test:content                      # full content suite
npm run typecheck                         # TypeScript check
```
