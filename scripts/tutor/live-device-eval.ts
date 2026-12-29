/**
 * The tutor that ban-toan.vercel.app runs today: the on-device tutor (src/chat/localTutor.ts), used whenever
 * VITE_TUTOR_ONLINE is not "true". It calls no AI model and sends nothing out. Same held-out sets as
 * no-model-eval.ts, plus learners' doubts and wrong attempts, so the numbers compare.
 * Usage: tsx scripts/tutor/live-device-eval.ts
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { localReply } from "../../src/chat/localTutor.ts";
import { deeperReply } from "../../src/chat/deviceTutor.ts";

/** "before": the device tutor as on main. "after": with the deeper on-device step that ChatPanel now runs. */
const AFTER = process.argv.includes("--after");

const load = (name: string) => readFileSync(fileURLToPath(new URL(`../../training/data/${name}`, import.meta.url)), "utf8").trim().split("\n").map((l) => JSON.parse(l));
const near = (a: number, b: number) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)) || (Math.abs(a - b) <= 0.005 && Math.abs(b) > 1);
const nums = (s: string) => [...s.replace(/\\frac\{(-?\d+)\}\{(\d+)\}/g, "$1/$2").matchAll(/-?\d+(?:[.,]\d+)?(?:\/\d+)?/g)].map((m) => { const [a, b] = m[0].replace(",", ".").split("/"); return b ? Number(a) / Number(b) : Number(a); });
const lastNumbers = (r: string) => nums(r.trim().split("\n").filter((l) => l.trim()).slice(-2).join(" "));
const unverified = (r: string) => /chưa kiểm chứng được|Gợi ý chung/i.test(r);
const pct = (a: number, b: number) => (b ? Math.round((1000 * a) / b) / 10 : 0);
async function ask(q: string, mode: string): Promise<string> {
  const turns = [{ role: "user" as const, content: q }];
  const r = localReply(turns as never, "vi" as never, mode as never, "ask" as never);
  if (!AFTER || !unverified(r)) return r;
  return (await deeperReply(turns, { en: false, mode })) ?? r;
}

export async function solve(items: { q: string; key: number }[], mode = "solve") {
  let answered = 0, right = 0;
  for (const it of items) {
    const r = await ask(it.q, mode);
    if (unverified(r)) continue;
    answered++;
    if (lastNumbers(r).some((v) => near(v, it.key))) right++;
  }
  return { n: items.length, answered: pct(answered, items.length), rightOfAll: pct(right, items.length), rightWhenAnswered: pct(right, answered) };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const drills = load("eval-drills.jsonl").map((d: { q: string; key: number }) => ({ q: d.q, key: d.key }));
  const transfer = load("eval-transfer.jsonl").map((d: { q: string; answer: number }) => ({ q: d.q, key: d.answer }));
  console.log(AFTER ? "AFTER" : "BEFORE");
  console.log("drills solve", await solve(drills), "hint", await solve(drills, "hint"));
  console.log("transfer solve", await solve(transfer));
  const { variants, TRANSFER_SEEDS } = await import("./variants.ts");
  for (const f of [0, 1, 2, 3, 4]) console.log("wording", f, await solve(variants(TRANSFER_SEEDS, [f]).map((v) => ({ q: v.prompt, key: v.answer }))));
  // Wrong attempts: does the reply say anything beyond "cannot verify"? Does it name a cause?
  const { mistakeItems } = await import("./mistake-eval.ts");
  const mis = mistakeItems().filter((m: { split: string; cause: string }) => m.split !== "dev" && m.cause !== "none");
  const { CAUSES } = await import("../../src/lib/errorCauses.ts");
  const fold = (x: string) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase();
  let said = 0, named = 0;
  const samples: string[] = [];
  for (const m of mis as { q: string; work: string; cause: keyof typeof CAUSES }[]) {
    const q = `${m.q}\nEm làm: ${m.work}\nEm sai ở đâu?`;
    const r = await ask(q, "hint");
    if (!unverified(r)) said++;
    if (fold(r).includes(fold(CAUSES[m.cause].vi))) named++;
    if (samples.length < 4) samples.push(r.slice(0, 160).replace(/\n/g, " / "));
  }
  console.log("mistakes", { n: mis.length, saysSomething: pct(said, mis.length), rightCause: pct(named, mis.length) }, samples);
  const doubts = JSON.parse(readFileSync(fileURLToPath(new URL("./doubts.json", import.meta.url)), "utf8"));
  const list = (Array.isArray(doubts) ? doubts : doubts.items) as { q?: string; question?: string }[];
  let ans = 0, keys = 0;
  const ds: string[] = [];
  for (const d of list as { q: string; key: string[] }[]) {
    const r = await ask(d.q, "hint");
    if (!unverified(r)) ans++;
    if (d.key.every((k) => fold(r).includes(k))) keys++;
    if (ds.length < 3) ds.push(r.slice(0, 140).replace(/\n/g, " / "));
  }
  console.log("doubts", { n: list.length, answered: pct(ans, list.length), keyIdeas: pct(keys, list.length) }, ds);
}
