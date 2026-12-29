/**
 * Transfer: does the tutor find the same skill when the same kind of problem is reworded, renumbered or set
 * in a story? For each family and seed we take the card the app's retrieval picks for the plain wording and
 * check whether the other wordings land on the same card. Framings 3–4 are never in the training data.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { groundingNote } from "../../server/chat/grounding.ts";
import { FAMILIES, HELD_FRAMINGS, TRAIN_FRAMINGS, TRANSFER_SEEDS, variants } from "./variants.ts";

/** The family a card belongs to, judged from its name; null when the card is about something else. */
const CARD_FAMILY: Record<string, RegExp> = {
  linear: /bậc nhất một ẩn|phương trình bậc nhất|ax ?\+ ?b/iu,
  "quadratic-roots": /phương trình bậc hai|nghiệm.*bậc hai|tổng và tích|vi-?ét/iu,
  "vieta-sum": /vi-?ét|tổng và tích/iu,
  "parabola-min": /đỉnh|parabol|giá trị (lớn|nhỏ) nhất.*bậc hai|hàm (số )?bậc hai/iu,
  percent: /phần trăm|tỉ số/iu,
  speed: /vận tốc|chuyển động/iu,
  rectangle: /chu vi|hình chữ nhật/iu,
  "triangle-angle": /tổng (ba )?góc|góc.*tam giác/iu,
  pythagoras: /pythagore|pytago|tam giác vuông/iu,
  "law-of-cosines": /cosin|giải tam giác/iu,
  "power-product": /lũy thừa/iu,
  "square-sum": /hằng đẳng thức|bình phương (của )?(một )?tổng/iu,
  "arith-seq": /cấp số cộng/iu,
  "derivative-at": /đạo hàm|tiếp tuyến|vận tốc tức thời/iu,
  "sqrt-equation": /chứa căn|căn thức|quy về.*bậc hai/iu,
};

export type TransferScore = { prompts: number; onSkillTrain: number; onSkillHeld: number; byFamily: Record<string, { train: number; held: number }> };

export function scoreTransfer(seeds = TRANSFER_SEEDS): TransferScore {
  const pct = (a: number, b: number) => (b ? Math.round((1000 * a) / b) / 10 : 0);
  const all = variants(seeds, [...TRAIN_FRAMINGS, ...HELD_FRAMINGS]);
  const by: Record<string, { tr: number; trN: number; he: number; heN: number }> = {};
  for (const v of all) {
    const hits = groundingNote(v.prompt, { mode: "hint", en: false }).hits;
    const ok = hits.slice(0, 2).some((h) => CARD_FAMILY[v.family]!.test(`${h.card.name} ${h.card.spot}`));
    const b = (by[v.family] ??= { tr: 0, trN: 0, he: 0, heN: 0 });
    if (TRAIN_FRAMINGS.includes(v.framing)) { b.trN++; if (ok) b.tr++; } else { b.heN++; if (ok) b.he++; }
  }
  const sum = (k: "tr" | "trN" | "he" | "heN") => Object.values(by).reduce((s, x) => s + x[k], 0);
  return {
    prompts: all.length,
    onSkillTrain: pct(sum("tr"), sum("trN")),
    onSkillHeld: pct(sum("he"), sum("heN")),
    byFamily: Object.fromEntries(FAMILIES.map((f) => [f.id, { train: pct(by[f.id]!.tr, by[f.id]!.trN), held: pct(by[f.id]!.he, by[f.id]!.heN) }])),
  };
}



/** Hand-written rewordings, made after the skill cues were written and never used to tune them. */
export function scoreHandwritten(): { n: number; onSkill: number } {
  const items = JSON.parse(readFileSync(fileURLToPath(new URL("./transfer-handwritten.json", import.meta.url)), "utf8")) as { family: string; q: string }[];
  const ok = items.filter((v) => groundingNote(v.q, { mode: "hint", en: false }).hits.slice(0, 2).some((h) => CARD_FAMILY[v.family]!.test(`${h.card.name} ${h.card.spot}`))).length;
  return { n: items.length, onSkill: Math.round((1000 * ok) / items.length) / 10 };
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) console.log(scoreTransfer(), scoreHandwritten());
