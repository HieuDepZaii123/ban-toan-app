/**
 * Corrupt snapshots, answer recording, and merges across tabs.
 * Run with: tsx tests/app/store.test.ts
 */
import { applyStorageEvent, ensureAttempt, flushSave, getData, hasPendingSave, load, recordAnswer, recordDss, resetAttempt, resetStore, saveStudy, setNote } from "../../src/lib/store.ts";

const fails: string[] = [];

function assert(cond: boolean, message: string): void {
  if (!cond) fails.push(message);
}

const broken = load("{");
assert(broken.v === 1 && broken.notes && Object.keys(broken.notes).length === 0, "bad json becomes a blank desk");

const old = load(JSON.stringify({ v: 2, notes: { a: "x" } }));
assert(Object.keys(old.notes).length === 0, "another version is ignored");

const mixed = load(JSON.stringify({
  v: 1,
  theme: "night",
  notes: { ok: "ghi", bad: 4, empty: null },
  wrong: { "t:q": 2, "t:s": "no", "t:flag": true },
  think: {
    good: { nhin: true, lam: false, ket: true },
    short: { nhin: true, lam: false },
    messy: { nhin: "yes", lam: false, ket: true },
  },
  right: { "t:q": true, "t:no": "yes" },
}));
assert(mixed.theme === "night", "theme kept");
assert(mixed.notes.ok === "ghi" && !("bad" in mixed.notes) && !("empty" in mixed.notes), "notes keep only strings");
assert(mixed.wrong["t:q"] === 2 && !("t:s" in mixed.wrong) && !("t:flag" in mixed.wrong), "wrong keeps only numbers");
assert(mixed.think.good?.nhin === true && mixed.think.good.lam === false && mixed.think.good.ket === true, "complete think flags kept");
assert(!("short" in mixed.think) && !("messy" in mixed.think), "partial think rows dropped");
assert(mixed.right["t:q"] === true && !("t:no" in mixed.right), "right keeps only true");

const savedAttempts = load(JSON.stringify({
  v: 1,
  attempts: { "ineq:ineq-am": { seed: 5, pos: 2 }, bad: { seed: 1, pos: 9 } },
}));
assert(savedAttempts.attempts["ineq:ineq-am"]?.seed === 5 && savedAttempts.attempts["ineq:ineq-am"]?.pos === 2, "an attempt keeps its seed and position");
assert(!("bad" in savedAttempts.attempts), "a position outside 0–3 is dropped");
const zeroAttempt = load(JSON.stringify({ v: 1, attempts: { a: { seed: 0, pos: 0 } } }));
assert(zeroAttempt.attempts.a?.pos === 0 && zeroAttempt.attempts.a.seed === 0, "position 0 is a real slot");

resetStore();
recordAnswer("ineq", "ineq-am", 1, false);
assert(getData().wrong["ineq:ineq-am"] === 1, "a miss is stored");
assert(!("ineq:ineq-am" in getData().right), "a miss is not marked right");
recordAnswer("ineq", "ineq-am", 1, false);
assert(getData().wrong["ineq:ineq-am"] === 1, "the same miss is not duplicated");
recordAnswer("ineq", "ineq-am", 0, true);
assert(!getData().right["ineq:ineq-am"] && getData().wrong["ineq:ineq-am"] === 1, "after a miss the same draw is locked: clicking the revealed answer scores nothing");
resetAttempt("ineq:ineq-am");
assert(getData().wrong["ineq:ineq-am"] === 1, "a new draw keeps the miss in the notebook");
recordAnswer("ineq", "ineq-am", 0, true);
assert(getData().right["ineq:ineq-am"] === true, "the correct choice is stored");
assert(!("ineq:ineq-am" in getData().wrong), "a correct answer on a new draw clears the miss");

resetStore(load(JSON.stringify({ v: 1, notes: { a: "local" } })));
applyStorageEvent("other", JSON.stringify({ v: 1, notes: { a: "remote" } }));
assert(getData().notes.a === "local", "a different storage key is ignored");
applyStorageEvent("ban-toan", JSON.stringify({ v: 1, notes: { a: "remote" }, wrong: { "q:1": 3 } }));
assert(getData().notes.a === "remote" && getData().wrong["q:1"] === 3, "the other tab's snapshot is adopted");

const memory = new Map<string, string>();
const storage = {
  getItem: (key: string) => memory.get(key) ?? null,
  setItem: (key: string, value: string) => {
    memory.set(key, value);
  },
  removeItem: (key: string) => {
    memory.delete(key);
  },
  clear: () => memory.clear(),
  key: () => null,
  get length() {
    return memory.size;
  },
};
Object.assign(globalThis, {
  localStorage: storage,
  window: globalThis,
  matchMedia: () => ({ matches: false }),
});

resetStore(load(JSON.stringify({ v: 1, notes: { a: "mine" } })));
recordAnswer("ineq", "q1", 1, false);
setNote("quadratic", "đang gõ");
assert(hasPendingSave(), "a miss schedules a save");
const remote = JSON.stringify({ v: 1, notes: { a: "theirs", derivative: "tab kia" } });
memory.set("ban-toan", remote);
applyStorageEvent("ban-toan", remote);
assert(!hasPendingSave(), "the merge is written immediately");
assert(getData().notes.a === "theirs", "the other tab's edit of a note this tab did not touch is kept");
assert(getData().notes.derivative === "tab kia", "a note for another topic is merged in");
assert(getData().notes.quadratic === "đang gõ", "a note being typed is kept");
assert(getData().wrong["ineq:q1"] === 1, "the pending miss is reapplied");
const kept = JSON.parse(memory.get("ban-toan") ?? "{}") as { notes?: { a?: string; quadratic?: string; derivative?: string }; wrong?: Record<string, number> };
assert(kept.notes?.a === "theirs" && kept.notes.quadratic === "đang gõ" && kept.notes.derivative === "tab kia" && kept.wrong?.["ineq:q1"] === 1, "the stored snapshot keeps both tabs' edits");

resetStore(load(JSON.stringify({ v: 1, notes: { a: "stale" } })));
const fresh = JSON.stringify({ v: 1, notes: { a: "fresh" } });
memory.set("ban-toan", fresh);
flushSave();
assert(getData().notes.a === "fresh", "a stale tab adopts the newer snapshot");
assert(memory.get("ban-toan") === fresh, "a stale tab does not paint over the newer snapshot");

memory.clear();
resetStore(load(JSON.stringify({ v: 1, notes: { a: "kept" } })));
flushSave();
assert(JSON.parse(memory.get("ban-toan") ?? "{}").notes?.a === "kept", "a save writes when the disk still matches");

resetStore();
setNote("quadratic", "bản nháp");
const newer = JSON.stringify({
  v: 1,
  notes: { quadratic: "mới hơn" },
  at: { notes: { quadratic: Date.now() + 60_000 } },
});
memory.set("ban-toan", newer);
applyStorageEvent("ban-toan", newer);
assert(getData().notes.quadratic === "mới hơn", "a newer edit from the other tab wins the same note");

setNote("quadratic", "gõ tiếp");
const older = JSON.stringify({
  v: 1,
  notes: { quadratic: "cũ" },
  at: { notes: { quadratic: 1 } },
});
memory.set("ban-toan", older);
applyStorageEvent("ban-toan", older);
assert(getData().notes.quadratic === "gõ tiếp", "an older disk edit does not replace a newer local note");

resetStore();
recordAnswer("ineq", "ineq-am", 1, false);
ensureAttempt("ineq:ineq-am");
const firstAttempt = getData().attempts["ineq:ineq-am"];
assert(firstAttempt !== undefined && firstAttempt.pos >= 0 && firstAttempt.pos <= 3, "a new attempt has a slot");
assert(!("ineq:ineq-am" in getData().wrong), "the first draw drops a mark from the old fixed question");
ensureAttempt("ineq:ineq-am");
assert(getData().attempts["ineq:ineq-am"]?.seed === firstAttempt?.seed, "the same attempt stays until reset");
resetAttempt("ineq:ineq-am");
const secondAttempt = getData().attempts["ineq:ineq-am"];
assert(secondAttempt !== undefined && firstAttempt !== undefined && secondAttempt.pos !== firstAttempt.pos, "the next correct slot differs");
assert(secondAttempt !== undefined && firstAttempt !== undefined && secondAttempt.seed !== firstAttempt.seed, "a reset draws a new seed");

const keptScores = load(JSON.stringify({
  v: 1,
  scores: {
    ok: { picks: [0, 1, 2, 0], score: 2 },
    unrelated: { picks: [3, 1, 2, 0], score: 3 },
    bad: { picks: [0, 1, 4, 0], score: 2 },
    short: { picks: [0, 1], score: 1 },
  },
}));
assert(keptScores.scores.ok?.score === 2 && keptScores.scores.ok.picks[2] === 2, "a Đúng/Sai/Chưa đủ mark keeps four picks and the score");
assert(keptScores.scores.unrelated?.picks[0] === 3, "a saved Không liên quan pick (3) survives a reload");
assert(!("bad" in keptScores.scores) && !("short" in keptScores.scores), "a pick outside 0–3 or a short row is dropped");

resetStore();
recordDss("quadratic", "quad-d-ad", [0, 0, 2, 1], ["dung", "sai", "thieu", "dung"]);
assert(getData().scores["quadratic:quad-d-ad"]?.score === 2, "two matching statements score 2");
assert(getData().wrong["quadratic:quad-d-ad"] === 2, "a partial score is stored on the miss");
assert(!("quadratic:quad-d-ad" in getData().right), "a partial score is not a finished question");
recordDss("quadratic", "quad-d-ad", [0, 0, 2, 1], ["dung", "sai", "thieu", "dung"]);
assert(getData().scores["quadratic:quad-d-ad"]?.score === 2, "the same four picks are not written twice");
recordDss("quadratic", "quad-d-ad", [0, 1, 2, 0], ["dung", "sai", "thieu", "dung"]);
assert(getData().scores["quadratic:quad-d-ad"]?.score === 4, "four matches score 4");
assert(getData().right["quadratic:quad-d-ad"] === true, "a perfect Đúng/Sai/Chưa đủ item counts as solved");
assert(!("quadratic:quad-d-ad" in getData().wrong), "a perfect score clears the partial miss");
recordDss("quadratic", "quad-d-ad", [3, 1, 2, 0], ["khong", "sai", "thieu", "dung"]);
assert(getData().scores["quadratic:quad-d-ad"]?.score === 4, "Không liên quan scores when picked for an unrelated statement");
recordDss("quadratic", "quad-d-ad", [0, 1, 2, 0], ["khong", "sai", "thieu", "dung"]);
assert(getData().scores["quadratic:quad-d-ad"]?.score === 3, "calling an unrelated statement Đúng loses its point, even if it is true on its own");
resetAttempt("quadratic:quad-d-ad");
assert(!("quadratic:quad-d-ad" in getData().scores), "a new draw clears the saved picks");
assert(!("quadratic:quad-d-ad" in getData().right), "a new draw clears the solved mark");

const keptStudy = load(JSON.stringify({
  v: 1,
  studies: {
    ok: {
      choice: "para",
      hypothesis: "parabol",
      rows: [{ b: 1, vx: -0.5, vy: -0.25 }, { bad: "x" }, { b: Number.NaN }],
      conclusion: "y = -x^2",
      revealed: true,
    },
    messy: { choice: 4, rows: "no" },
  },
}));
assert(keptStudy.studies.ok?.choice === "para" && keptStudy.studies.ok.revealed === true, "a study keeps its choice and the reveal");
assert(keptStudy.studies.ok?.rows.length === 1 && keptStudy.studies.ok.rows[0]?.vx === -0.5, "a study drops a non-numeric row");
assert(keptStudy.studies.messy?.choice === "" && keptStudy.studies.messy?.rows.length === 0, "a mistyped study is kept empty");

resetStore(load(JSON.stringify({
  v: 1,
  studies: { "quadratic:quad-r-locus": { choice: "line", hypothesis: "", rows: [], conclusion: "", revealed: false } },
})));
applyStorageEvent("ban-toan", JSON.stringify({
  v: 1,
  studies: {
    "quadratic:quad-r-locus": {
      choice: "para",
      hypothesis: "xuống",
      rows: [{ b: 1, vx: 1, vy: 1 }],
      conclusion: "parabol",
      revealed: false,
    },
  },
}));
assert(getData().studies["quadratic:quad-r-locus"]?.choice === "para", "the other tab's investigation wins when this tab has not edited it");
assert(getData().studies["quadratic:quad-r-locus"]?.rows.length === 1, "the other tab's recorded rows are kept");

resetStore();
const locus = { choice: "para", hypothesis: "đỉnh", rows: [{ b: 0, vx: 0, vy: 0 }], conclusion: "", revealed: false };
saveStudy("quadratic:quad-r-locus", locus);
assert(getData().studies["quadratic:quad-r-locus"]?.hypothesis === "đỉnh", "a hypothesis is stored");
saveStudy("quadratic:quad-r-locus", locus);
assert(getData().studies["quadratic:quad-r-locus"]?.rows.length === 1, "saving the same log again keeps the row");

resetStore();

if (fails.length > 0) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log("store ok");
