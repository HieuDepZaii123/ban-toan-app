/**
 * The tutor with no AI model at all (demo mode): which questions the app's own verified solvers and rules
 * answer, and whether those answers are right. Questions: the held-out drills and the reworded transfer set
 * from training/data. This measures correctness of the part of the tutor that runs without a model.
 * Usage: tsx scripts/tutor/no-model-eval.ts
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { handleChat, type ChatEnv } from "../../server/chat/handlers.ts";
import { createQuota } from "../../server/chat/limit.ts";
/** Numbers on the last two lines of a reply, where the app's solvers put the answer ("x = 3", "S = {4}"). */
function lastNumbers(reply: string): number[] {
  const tail = reply.trim().split("\n").filter((l) => l.trim()).slice(-2).join(" ").replace(/\\frac\{(-?\d+)\}\{(\d+)\}/g, "$1/$2");
  return [...tail.matchAll(/-?\d+(?:[.,]\d+)?(?:\/\d+)?/g)].map((m) => { const [a, b] = m[0].replace(",", ".").split("/"); return b ? Number(a) / Number(b) : Number(a); });
}

const load = (name: string) => readFileSync(fileURLToPath(new URL(`../../training/data/${name}`, import.meta.url)), "utf8").trim().split("\n").map((l) => JSON.parse(l));
const env: ChatEnv = { now: () => 1_700_000_000_000, mode: "demo", complete: async () => "", premium: async () => true, quota: createQuota(), freeDaily: 9999, premiumDaily: 9999, windowLimit: 9999, windowMs: 600_000 };
const near = (a: number, b: number) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)) || (Math.abs(a - b) <= 0.005 && Math.abs(b) > 1);

let n = 0;

export async function noModel(items: { q: string; key: number }[]) {
  let answered = 0, right = 0;
  for (const it of items) {
    const res = await handleChat(new Request("http://x/api/chat", { method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": `198.51.100.${(n++ % 200) + 1}` },
      body: JSON.stringify({ license: "local-eval-key", mode: "solve", messages: [{ role: "user", content: it.q }], device: `eval-${n}` }) }), env);
    const body = (await res.json()) as { reply?: string; mode?: string };
    if (body.mode !== "math" || !body.reply) continue;
    answered++;
    if (lastNumbers(body.reply).some((v) => near(v, it.key))) right++;
  }
  const pct = (a: number, b: number) => (b ? Math.round((1000 * a) / b) / 10 : 0);
  return { n: items.length, answered: pct(answered, items.length), rightOfAll: pct(right, items.length), rightWhenAnswered: pct(right, answered) };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {

  const drills = load("eval-drills.jsonl").map((d: { q: string; key: number }) => ({ q: d.q, key: d.key }));
  const transfer = load("eval-transfer.jsonl").map((d: { q: string; answer: number }) => ({ q: d.q, key: d.answer }));
  console.log("drills", await noModel(drills));
  console.log("transfer", await noModel(transfer));
  console.log("by wording", await byFraming());
}

/** The same problems in each wording: the verified solvers read only some wordings. */
export async function byFraming() {
  const { variants, TRANSFER_SEEDS } = await import("./variants.ts");
  const out: Record<number, ReturnType<typeof noModel> extends Promise<infer R> ? R : never> = {};
  for (const f of [0, 1, 2, 3, 4]) out[f] = await noModel(variants(TRANSFER_SEEDS, [f]).map((v) => ({ q: v.prompt, key: v.answer })));
  return out;
}
