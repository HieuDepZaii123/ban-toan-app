import { useSyncExternalStore } from "react";
import { recordDailyAnswer } from "./daily.ts";
import { snap } from "./format.ts";
import { isRecord } from "./isRecord.ts";
import { nextPos, slotRng } from "./prng.ts";
import type { Range } from "../content/params.ts";
import type { Verdict } from "../content/types.ts";

type ThemeName = "paper" | "night";
type LangName = "vi" | "en";

type ThinkFlags = { nhin: boolean; lam: boolean; ket: boolean };

/** Loại sai học tập: dùng để phân loại và theo dõi các lỗi thường gặp. */
export type ErrorType = "knowledge" | "calculation" | "misread" | "method" | "other";

/**
 * One draw of a question. `done` marks that this draw was answered; a miss stays in
 * `wrong` across new draws until a later draw is answered correctly.
 */
type Attempt = { seed: number; pos: number; done?: boolean };

/** Four Đúng/Sai/Chưa đủ/Không liên quan picks (0, 1, 2, 3) and how many matched. */
type DssMark = { picks: [number, number, number, number]; score: number };

/** One recorded row from Ghi. Keys are short names; values are finite measurements. */
type StudyRow = Record<string, number>;

/** What the learner keeps for one investigation. */
export type StudyLog = {
  choice: string;
  hypothesis: string;
  rows: StudyRow[];
  conclusion: string;
  revealed: boolean;
};

type Stamps = {
  theme: number;
  lang: number;
  lastId: number;
  lastStudied: number;
  notes: Record<string, number>;
  right: Record<string, number>;
  wrong: Record<string, number>;
  think: Record<string, number>;
  params: Record<string, number>;
  attempts: Record<string, number>;
  scores: Record<string, number>;
  studies: Record<string, number>;
  streaks: number;
  bookmarks: Record<string, number>;
  error: Record<string, number>;
};

export type Data = {
  v: 1;
  theme: ThemeName;
  lang: LangName;
  lastId: string | null;
  notes: Record<string, string>;
  right: Record<string, true>;
  wrong: Record<string, number>;
  think: Record<string, ThinkFlags>;
  params: Record<string, Record<string, number>>;
  /** Seed and correct-choice position for the question currently on screen. */
  attempts: Record<string, Attempt>;
  /** Saved Đúng/Sai/Chưa đủ picks and the x/4 score. */
  scores: Record<string, DssMark>;
  /** Hypothesis, recorded rows, and conclusion for one investigation. */
  studies: Record<string, StudyLog>;
  /** Consecutive days studied (based on local date). */
  streaks: number;
  /** The last date a correct answer was recorded, YYYY-MM-DD. */
  lastStudied: string | null;
  /** Bookmarked topic IDs for quick access. */
  bookmarks: Record<string, true>;
  error: Record<string, ErrorType>;
  /** Per-key edit times. A missing stamp means 0, so an older snapshot still loads. */
  at: Stamps;
};

const KEY = "ban-toan";
export const EMPTY_THINK: ThinkFlags = { nhin: false, lam: false, ket: false };

function preferredTheme(): ThemeName {
  return "paper";
}

function emptyAt(): Stamps {
  return { theme: 0, lang: 0, lastId: 0, lastStudied: 0, notes: {}, right: {}, wrong: {}, think: {}, params: {}, attempts: {}, scores: {}, studies: {}, streaks: 0, bookmarks: {}, error: {} };
}

function blank(): Data {
  return {
    v: 1,
    theme: preferredTheme(),
    lang: "vi",
    lastId: null,
    notes: {},
    right: {},
    wrong: {},
    think: {},
    params: {},
    attempts: {},
    scores: {},
    studies: {},
    streaks: 0,
    lastStudied: null,
    bookmarks: {},
    error: {},
    at: emptyAt(),
  };
}

function stringMap(value: unknown): Record<string, string> {
  if (!isRecord(value)) return {};
  const out: Record<string, string> = {};
  for (const [key, item] of Object.entries(value)) {
    if (typeof item === "string") out[key] = item;
  }
  return out;
}

function wrongMap(value: unknown): Record<string, number> {
  if (!isRecord(value)) return {};
  const out: Record<string, number> = {};
  for (const [key, item] of Object.entries(value)) {
    if (typeof item === "number" && Number.isFinite(item)) out[key] = item;
  }
  return out;
}

function thinkMap(value: unknown): Record<string, ThinkFlags> {
  if (!isRecord(value)) return {};
  const out: Record<string, ThinkFlags> = {};
  for (const [key, item] of Object.entries(value)) {
    if (!isRecord(item)) continue;
    if (typeof item.nhin !== "boolean" || typeof item.lam !== "boolean" || typeof item.ket !== "boolean") continue;
    out[key] = { nhin: item.nhin, lam: item.lam, ket: item.ket };
  }
  return out;
}

function rightMap(value: unknown): Record<string, true> {
  if (!isRecord(value)) return {};
  const out: Record<string, true> = {};
  for (const [key, item] of Object.entries(value)) {
    if (item === true) out[key] = true;
  }
  return out;
}

function stampMap(value: unknown): Record<string, number> {
  if (!isRecord(value)) return {};
  const out: Record<string, number> = {};
  for (const [key, item] of Object.entries(value)) {
    if (typeof item === "number" && Number.isFinite(item)) out[key] = item;
  }
  return out;
}

function errorMap(value: unknown): Record<string, ErrorType> {
  if (!isRecord(value)) return {};
  const out: Record<string, ErrorType> = {};
  for (const [key, item] of Object.entries(value)) {
    if (item === "knowledge" || item === "calculation" || item === "misread" || item === "method" || item === "other") out[key] = item;
  }
  return out;
}

function bookmarkMap(value: unknown): Record<string, true> {
  if (!isRecord(value)) return {};
  const out: Record<string, true> = {};
  for (const [key, item] of Object.entries(value)) {
    if (item === true) out[key] = true;
  }
  return out;
}

function loadAt(value: unknown): Stamps {
  const empty = emptyAt();
  if (!isRecord(value)) return empty;
  return {
    theme: typeof value.theme === "number" && Number.isFinite(value.theme) ? value.theme : 0,
    lang: typeof value.lang === "number" && Number.isFinite(value.lang) ? value.lang : 0,
    lastId: typeof value.lastId === "number" && Number.isFinite(value.lastId) ? value.lastId : 0,
    lastStudied: typeof value.lastStudied === "number" && Number.isFinite(value.lastStudied) ? value.lastStudied : 0,
    notes: stampMap(value.notes),
    right: stampMap(value.right),
    wrong: stampMap(value.wrong),
    think: stampMap(value.think),
    params: stampMap(value.params),
    attempts: stampMap(value.attempts),
    scores: stampMap(value.scores),
    studies: stampMap(value.studies),
    streaks: typeof value.streaks === "number" && Number.isFinite(value.streaks) ? value.streaks : 0,
    bookmarks: stampMap(value.bookmarks),
    error: stampMap(value.error),
  };
}

function attemptMap(value: unknown): Record<string, Attempt> {
  if (!isRecord(value)) return {};
  const out: Record<string, Attempt> = {};
  for (const [key, item] of Object.entries(value)) {
    if (!isRecord(item)) continue;
    const seed = item.seed;
    const pos = item.pos;
    if (typeof seed !== "number" || !Number.isFinite(seed)) continue;
    if (typeof pos !== "number" || !Number.isInteger(pos) || pos < 0 || pos > 3) continue;
    out[key] = item.done === true ? { seed: seed >>> 0, pos, done: true } : { seed: seed >>> 0, pos };
  }
  return out;
}

function scoreMap(value: unknown): Record<string, DssMark> {
  if (!isRecord(value)) return {};
  const out: Record<string, DssMark> = {};
  for (const [key, item] of Object.entries(value)) {
    if (!isRecord(item) || !Array.isArray(item.picks) || item.picks.length !== 4) continue;
    const picks = item.picks;
    const a = picks[0];
    const b = picks[1];
    const c = picks[2];
    const d = picks[3];
    const score = item.score;
    if (typeof a !== "number" || typeof b !== "number" || typeof c !== "number" || typeof d !== "number") continue;
    if (![a, b, c, d].every((pick) => pick === 0 || pick === 1 || pick === 2 || pick === 3)) continue;
    if (typeof score !== "number" || !Number.isInteger(score) || score < 0 || score > 4) continue;
    out[key] = { picks: [a, b, c, d], score };
  }
  return out;
}

const STUDY_KEY = /^[a-z][a-z0-9]{0,11}$/;
const STUDY_CHOICE = /^[a-z0-9-]{0,32}$/;

function clipText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.split("\0").join("").slice(0, max);
}

function studyRow(value: unknown): StudyRow | null {
  if (!isRecord(value)) return null;
  const keys = Object.keys(value);
  if (keys.length === 0 || keys.length > 8) return null;
  const out: StudyRow = {};
  for (const key of keys) {
    if (!STUDY_KEY.test(key)) return null;
    const num = value[key];
    if (typeof num !== "number" || !Number.isFinite(num)) return null;
    out[key] = num;
  }
  return out;
}

function studyMap(value: unknown): Record<string, StudyLog> {
  if (!isRecord(value)) return {};
  const out: Record<string, StudyLog> = {};
  for (const [key, item] of Object.entries(value)) {
    if (!isRecord(item)) continue;
    const choice = clipText(item.choice, 32);
    const rows: StudyRow[] = [];
    if (Array.isArray(item.rows)) {
      for (const row of item.rows) {
        const parsed = studyRow(row);
        if (parsed) rows.push(parsed);
        if (rows.length >= 12) break;
      }
    }
    out[key] = {
      choice: STUDY_CHOICE.test(choice) ? choice : "",
      hypothesis: clipText(item.hypothesis, 240),
      rows,
      conclusion: clipText(item.conclusion, 600),
      revealed: item.revealed === true,
    };
  }
  return out;
}

function paramsMap(value: unknown): Record<string, Record<string, number>> {
  if (!isRecord(value)) return {};
  const out: Record<string, Record<string, number>> = {};
  for (const [key, item] of Object.entries(value)) {
    if (!isRecord(item)) continue;
    const row: Record<string, number> = {};
    for (const [name, num] of Object.entries(item)) {
      if (typeof num === "number" && Number.isFinite(num)) row[name] = num;
    }
    out[key] = row;
  }
  return out;
}

/** Parse one stored snapshot. Corrupt JSON, a bad version, or a mistyped field is dropped. */
export function load(raw: string | null): Data {
  const base = blank();
  if (!raw) return base;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.v !== 1) return base;
    return {
      ...base,
      theme: parsed.theme === "night" || parsed.theme === "paper" ? parsed.theme : base.theme,
      lang: parsed.lang === "en" ? "en" : "vi",
      lastId: typeof parsed.lastId === "string" ? parsed.lastId : null,
      notes: stringMap(parsed.notes),
      right: rightMap(parsed.right),
      wrong: wrongMap(parsed.wrong),
      think: thinkMap(parsed.think),
      params: paramsMap(parsed.params),
      attempts: attemptMap(parsed.attempts),
      scores: scoreMap(parsed.scores),
      studies: studyMap(parsed.studies),
      streaks: typeof parsed.streaks === "number" && Number.isFinite(parsed.streaks) ? parsed.streaks : 0,
      lastStudied: typeof parsed.lastStudied === "string" ? parsed.lastStudied : null,
      bookmarks: bookmarkMap(parsed.bookmarks),
      error: errorMap(parsed.error),
      at: loadAt(parsed.at),
    };
  } catch {
    return base;
  }
}

function readStorage(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

let data = load(readStorage());
/** Last snapshot incorporated into this tab. Pending edits are the diff against it. */
let baseData: Data = structuredClone(data);
/** Last raw snapshot this tab loaded or wrote. A different disk value means another tab wrote. */
let baseline = readStorage();
let timer = 0;
const listeners = new Set<() => void>();

function notify(): void {
  for (const listener of listeners) listener();
}

function stable(value: unknown): string {
  if (value === undefined) return "u";
  if (value === null || typeof value !== "object") return JSON.stringify(value) ?? "u";
  if (Array.isArray(value)) return `[${value.map((item) => stable(item)).join(",")}]`;
  const obj = value as Record<string, unknown>;
  return `{${Object.keys(obj).sort().map((key) => `${JSON.stringify(key)}:${stable(obj[key])}`).join(",")}}`;
}

/** On import, reject malformed fields instead of quietly loading a blank desk.
 * Earlier version-1 snapshots may omit newer fields and their timestamps. */
export function isStudySnapshot(raw: string): boolean {
  try {
    const source: unknown = JSON.parse(raw);
    if (!isRecord(source) || source.v !== 1) return false;
    const parsed = load(raw);
    return Object.entries(source).every(([name, value]) => {
      if (name === "attempts" && isRecord(value)) {
        // A fresh draw stores done:false, equivalent to an omitted flag on load.
        for (const attempt of Object.values(value)) {
          if (isRecord(attempt) && attempt.done === false) delete attempt.done;
        }
      }
      if (name === "at") {
        return isRecord(value) && Object.entries(value).every(([key, stamp]) =>
          owns(parsed.at, key) && stable(parsed.at[key as keyof Stamps]) === stable(stamp));
      }
      return owns(parsed, name) && stable(parsed[name as keyof Data]) === stable(value);
    });
  } catch {
    return false;
  }
}

/** Include edits waiting for the 200 ms timer, without forcing a storage write. */
export function studySnapshotForBackup(raw: string | null): string | null {
  if (valuesEqual(data, baseData)) return raw;
  return JSON.stringify(raw === baseline ? data : mergeData(baseData, data, load(raw)));
}

function owns(obj: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function pickValue<T>(base: T | undefined, local: T | undefined, disk: T | undefined, baseAt: number, localAt: number, diskAt: number): { value: T | undefined; at: number } {
  const localChanged = stable(local) !== stable(base);
  const diskChanged = stable(disk) !== stable(base);
  if (localChanged && diskChanged) {
    if (diskAt > localAt) return { value: disk, at: diskAt };
    return { value: local, at: localAt };
  }
  if (localChanged) return { value: local, at: localAt };
  if (diskChanged) return { value: disk, at: diskAt };
  return { value: local, at: Math.max(baseAt, localAt, diskAt) };
}

function mergeMap<T>(
  base: Record<string, T>,
  local: Record<string, T>,
  disk: Record<string, T>,
  baseAt: Record<string, number>,
  localAt: Record<string, number>,
  diskAt: Record<string, number>,
): { value: Record<string, T>; at: Record<string, number> } {
  const keys = new Set([...Object.keys(base), ...Object.keys(local), ...Object.keys(disk), ...Object.keys(baseAt), ...Object.keys(localAt), ...Object.keys(diskAt)]);
  const value: Record<string, T> = {};
  const at: Record<string, number> = {};
  for (const key of keys) {
    const picked = pickValue(
      owns(base, key) ? base[key] : undefined,
      owns(local, key) ? local[key] : undefined,
      owns(disk, key) ? disk[key] : undefined,
      baseAt[key] ?? 0,
      localAt[key] ?? 0,
      diskAt[key] ?? 0,
    );
    if (picked.value !== undefined) value[key] = picked.value;
    if (picked.at !== 0) at[key] = picked.at;
  }
  return { value, at };
}

/** Disk wins where this tab has no newer pending edit. Notes are one key per topic. */
function mergeData(base: Data, local: Data, disk: Data): Data {
  const theme = pickValue(base.theme, local.theme, disk.theme, base.at.theme, local.at.theme, disk.at.theme);
  const lang = pickValue(base.lang, local.lang, disk.lang, base.at.lang, local.at.lang, disk.at.lang);
  const lastId = pickValue(base.lastId, local.lastId, disk.lastId, base.at.lastId, local.at.lastId, disk.at.lastId);
  const lastStudied = pickValue(base.lastStudied, local.lastStudied, disk.lastStudied, base.at.lastStudied, local.at.lastStudied, disk.at.lastStudied);
  const notes = mergeMap(base.notes, local.notes, disk.notes, base.at.notes, local.at.notes, disk.at.notes);
  const right = mergeMap(base.right, local.right, disk.right, base.at.right, local.at.right, disk.at.right);
  const wrong = mergeMap(base.wrong, local.wrong, disk.wrong, base.at.wrong, local.at.wrong, disk.at.wrong);
  const think = mergeMap(base.think, local.think, disk.think, base.at.think, local.at.think, disk.at.think);
  const params = mergeMap(base.params, local.params, disk.params, base.at.params, local.at.params, disk.at.params);
  const attempts = mergeMap(base.attempts, local.attempts, disk.attempts, base.at.attempts, local.at.attempts, disk.at.attempts);
  const scores = mergeMap(base.scores, local.scores, disk.scores, base.at.scores, local.at.scores, disk.at.scores);
  const studies = mergeMap(base.studies, local.studies, disk.studies, base.at.studies, local.at.studies, disk.at.studies);
  const streaks = pickValue(base.streaks, local.streaks, disk.streaks, base.at.streaks, local.at.streaks, disk.at.streaks);
  const bookmarks = mergeMap(base.bookmarks, local.bookmarks, disk.bookmarks, base.at.bookmarks, local.at.bookmarks, disk.at.bookmarks);
  const error = mergeMap(base.error, local.error, disk.error, base.at.error, local.at.error, disk.at.error);
  return {
    v: 1,
    theme: theme.value ?? base.theme,
    lang: lang.value ?? base.lang,
    lastId: lastId.value === undefined ? base.lastId : lastId.value,
    lastStudied: lastStudied.value === undefined ? base.lastStudied : lastStudied.value,
    notes: notes.value,
    right: right.value,
    wrong: wrong.value,
    think: think.value,
    params: params.value,
    attempts: attempts.value,
    scores: scores.value,
    studies: studies.value,
    streaks: streaks.value ?? base.streaks,
    bookmarks: bookmarks.value,
    error: error.value,
    at: {
      theme: theme.at,
      lang: lang.at,
      lastId: lastId.at,
      lastStudied: lastStudied.at,
      notes: notes.at,
      right: right.at,
      wrong: wrong.at,
      think: think.at,
      params: params.at,
      attempts: attempts.at,
      scores: scores.at,
      studies: studies.at,
      streaks: streaks.at,
      bookmarks: bookmarks.at,
      error: error.at,
    },
  };
}

function valuesEqual(a: Data, b: Data): boolean {
  return a.theme === b.theme
    && a.lang === b.lang
    && a.lastId === b.lastId
    && a.lastStudied === b.lastStudied
    && a.streaks === b.streaks
    && stable(a.notes) === stable(b.notes)
    && stable(a.right) === stable(b.right)
    && stable(a.wrong) === stable(b.wrong)
    && stable(a.think) === stable(b.think)
    && stable(a.params) === stable(b.params)
    && stable(a.attempts) === stable(b.attempts)
    && stable(a.scores) === stable(b.scores)
    && stable(a.studies) === stable(b.studies)
    && stable(a.bookmarks) === stable(b.bookmarks)
    && stable(a.error) === stable(b.error);
}

/**
 * Stamp `now` on every key whose value changed. Edits are made with spreads, so an untouched map or entry
 * keeps its reference: those are skipped before the costly `stable` comparison. That keeps a write
 * proportional to what changed, not to everything the learner has stored.
 */
function touchMap<T>(prev: Record<string, T>, next: Record<string, T>, stamps: Record<string, number>, now: number): Record<string, number> {
  if (prev === next) return stamps;
  let out: Record<string, number> | null = null;
  const mark = (key: string) => {
    out ??= { ...stamps };
    out[key] = now;
  };
  for (const key of Object.keys(next)) {
    const after = next[key];
    const before = owns(prev, key) ? prev[key] : undefined;
    if (before === after && owns(prev, key)) continue;
    if (stable(before) !== stable(after)) mark(key);
  }
  for (const key of Object.keys(prev)) {
    if (!owns(next, key) && stable(prev[key]) !== stable(undefined)) mark(key);
  }
  return out ?? stamps;
}

function stampChanges(prev: Data, next: Data, now: number): Data {
  return {
    ...next,
    at: {
      theme: next.theme === prev.theme ? prev.at.theme : now,
      lang: next.lang === prev.lang ? prev.at.lang : now,
      lastId: next.lastId === prev.lastId ? prev.at.lastId : now,
      lastStudied: next.lastStudied === prev.lastStudied ? prev.at.lastStudied : now,
      notes: touchMap(prev.notes, next.notes, prev.at.notes, now),
      right: touchMap(prev.right, next.right, prev.at.right, now),
      wrong: touchMap(prev.wrong, next.wrong, prev.at.wrong, now),
      think: touchMap(prev.think, next.think, prev.at.think, now),
      params: touchMap(prev.params, next.params, prev.at.params, now),
      attempts: touchMap(prev.attempts, next.attempts, prev.at.attempts, now),
      scores: touchMap(prev.scores, next.scores, prev.at.scores, now),
      studies: touchMap(prev.studies, next.studies, prev.at.studies, now),
      streaks: next.streaks === prev.streaks ? prev.at.streaks : now,
      bookmarks: touchMap(prev.bookmarks, next.bookmarks, prev.at.bookmarks, now),
      error: touchMap(prev.error, next.error, prev.at.error, now),
    },
  };
}

/** Take the disk snapshot, then put this tab's pending edits back. Newest stamp wins. */
function absorb(raw: string | null): void {
  if (typeof window !== "undefined") window.clearTimeout(timer);
  timer = 0;
  const disk = load(raw);
  const merged = mergeData(baseData, data, disk);
  data = merged;
  baseData = structuredClone(merged);
  if (typeof localStorage === "undefined") {
    baseline = raw;
    notify();
    return;
  }
  try {
    if (valuesEqual(merged, disk)) {
      baseline = raw;
    } else {
      const next = JSON.stringify(merged);
      localStorage.setItem(KEY, next);
      baseline = next;
    }
  } catch {
    baseline = raw;
  }
  notify();
}

function saveNow(): void {
  let current: string | null;
  try {
    current = localStorage.getItem(KEY);
  } catch {
    return;
  }
  if (current !== baseline) {
    absorb(current);
    return;
  }
  try {
    const raw = JSON.stringify(data);
    localStorage.setItem(KEY, raw);
    baseline = raw;
    baseData = structuredClone(data);
  } catch {
    /* private mode or a full disk: the desk still works for this visit */
  }
}

function scheduleSave(): void {
  if (typeof window === "undefined") return;
  window.clearTimeout(timer);
  timer = window.setTimeout(saveNow, 200);
}

function commit(next: Data): void {
  data = stampChanges(data, next, Date.now());
  scheduleSave();
  notify();
}

export function getData(): Data {
  return data;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSlice<T>(select: (value: Data) => T): T {
  return useSyncExternalStore(subscribe, () => select(getData()), () => select(getData()));
}

/** Another tab wrote the same key. Merge that snapshot with edits this tab has not saved yet. */
export function applyStorageEvent(key: string | null, value: string | null): void {
  if (key !== KEY) return;
  absorb(value);
}

/**
 * After a full backup restore, discard pending in-memory edits and load the restored snapshot.
 * Without this, the pagehide flush could merge old memory data over the restored localStorage.
 */
export function reloadStoreFromDisk(): void {
  if (typeof window !== "undefined") window.clearTimeout(timer);
  timer = 0;
  const raw = readStorage();
  data = load(raw);
  baseData = structuredClone(data);
  baseline = raw;
  notify();
}

/** Test hook. Replaces the in-memory desk without writing storage. */
export function resetStore(next: Data = blank()): void {
  if (typeof window !== "undefined") window.clearTimeout(timer);
  timer = 0;
  data = next;
  baseData = structuredClone(next);
  baseline = readStorage();
  notify();
}

/** Test hook. True while a debounced write is waiting. */
export function hasPendingSave(): boolean {
  return timer !== 0;
}

/** Test hook. Runs the debounced write immediately. */
export function flushSave(): void {
  if (typeof window !== "undefined") window.clearTimeout(timer);
  timer = 0;
  saveNow();
}

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", saveNow);
  window.addEventListener("storage", (event) => {
    applyStorageEvent(event.key, event.newValue);
  });
}

export function setTheme(theme: ThemeName): void {
  if (data.theme === theme) return;
  commit({ ...data, theme });
}

export function setLang(lang: LangName): void {
  if (data.lang === lang) return;
  commit({ ...data, lang });
}

export function setLast(id: string): void {
  if (data.lastId === id) return;
  commit({ ...data, lastId: id });
}

export function setNote(id: string, note: string): void {
  if (data.notes[id] === note) return;
  commit({ ...data, notes: { ...data.notes, [id]: note } });
}

export function questionKey(topicId: string, questionId: string): string {
  return `${topicId}:${questionId}`;
}

function freshAttempt(prev: number | undefined): Attempt {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  const seed = buf[0] ?? 1;
  // The question's numbers are drawn from mulberry32(seed); the answer slot must come from an
  // independent stream, or the numbers would give away which letter is right.
  const pos = nextPos(prev, slotRng(seed));
  return { seed, pos };
}

/** Keep the same seed until the learner answers or asks for a new draw. */
export function ensureAttempt(key: string): void {
  if (data.attempts[key]) return;
  const right = { ...data.right };
  const wrong = { ...data.wrong };
  const scores = { ...data.scores };
  delete right[key];
  delete wrong[key];
  delete scores[key];
  commit({ ...data, right, wrong, scores, attempts: { ...data.attempts, [key]: freshAttempt(undefined) } });
}

/** New numbers, and a correct-choice position different from the previous attempt. */
export function resetAttempt(key: string): void {
  const prev = data.attempts[key]?.pos;
  const right = { ...data.right };
  const scores = { ...data.scores };
  delete right[key];
  delete scores[key];
  commit({ ...data, right, scores, attempts: { ...data.attempts, [key]: { ...freshAttempt(prev), done: false } } });
}

/** Has the current draw of this question been answered? Older saves have no `done` flag. */
export function answeredNow(snapshot: Data, key: string): boolean {
  const attempt = snapshot.attempts[key];
  if (attempt?.done !== undefined) return attempt.done;
  return Boolean(snapshot.right[key]) || key in snapshot.wrong;
}

/**
 * One answer per draw: after the first pick the choices are locked, so clicking the revealed
 * correct answer cannot turn a miss into a point. A miss is cleared only by a correct answer
 * on a later draw ("Đề mới").
 */
export function recordAnswer(topicId: string, questionId: string, choice: number, correct: boolean): void {
  const key = questionKey(topicId, questionId);
  if (answeredNow(data, key)) return;
  const attempt = data.attempts[key];
  const attempts = attempt ? { ...data.attempts, [key]: { ...attempt, done: true } } : data.attempts;
  if (correct) {
    const wrong = { ...data.wrong };
    delete wrong[key];
    const error = { ...data.error };
    delete error[key];
    commit({ ...data, attempts, right: { ...data.right, [key]: true }, wrong, error });
    recordStudyDay();
    recordDailyAnswer();
    return;
  }
  const right = { ...data.right };
  delete right[key];
  const error = { ...data.error, [key]: data.error[key] ?? "other" };
  commit({ ...data, attempts, right, wrong: { ...data.wrong, [key]: choice }, error });
}

const VERDICT_CODE = { dung: 0, sai: 1, thieu: 2, khong: 3 } as const;

/** Save the four picks. One point per match, full marks when the score is 4. */
export function recordDss(
  topicId: string,
  questionId: string,
  picks: [number, number, number, number],
  verdicts: readonly [Verdict, Verdict, Verdict, Verdict],
): void {
  const key = questionKey(topicId, questionId);
  let score = 0;
  for (let i = 0; i < 4; i += 1) {
    const verdict = verdicts[i];
    if (verdict && picks[i] === VERDICT_CODE[verdict]) score += 1;
  }
  const prev = data.scores[key];
  if (prev && prev.score === score && prev.picks.every((pick, index) => pick === picks[index])) return;
  const right = { ...data.right };
  const wrong = { ...data.wrong };
    const error = { ...data.error };
  if (score === 4) {
    right[key] = true;
    delete wrong[key];
      delete error[key];
      commit({ ...data, right, wrong, error, scores: { ...data.scores, [key]: { picks, score } } });
    recordStudyDay();
    recordDailyAnswer();
  } else {
    delete right[key];
    wrong[key] = score;
      error[key] ??= "other";
      commit({ ...data, right, wrong, error, scores: { ...data.scores, [key]: { picks, score } } });
  }
}

export function studyKey(topicId: string, studyId: string): string {
  return `${topicId}:${studyId}`;
}

/** Save one investigation. An identical log does not stamp a new edit. */
export function saveStudy(key: string, log: StudyLog): void {
  const prev = data.studies[key];
  if (prev && stable(prev) === stable(log)) return;
  commit({ ...data, studies: { ...data.studies, [key]: log } });
}

export function dismissWrong(key: string): void {
  if (!(key in data.wrong)) return;
  const wrong = { ...data.wrong };
  delete wrong[key];
  commit({ ...data, wrong });
}

export function recordError(topicId: string, questionId: string, errorType: ErrorType): void {
  const key = `${topicId}:${questionId}`;
  const error = { ...data.error };
  error[key] = errorType;
  commit({ ...data, error });
}

export function dismissError(key: string): void {
  const error = { ...data.error };
  delete error[key];
  commit({ ...data, error });
}

export function listErrors(topicId?: string): Record<string, ErrorType> {
  const prefix = topicId ? `${topicId}:` : "";
  const out: Record<string, ErrorType> = {};
  for (const [k, v] of Object.entries(data.error)) {
    if (!prefix || k.startsWith(prefix)) out[k] = v;
  }
  return out;
}

export function toggleThink(id: string, flag: keyof ThinkFlags): void {
  const current = data.think[id] ?? EMPTY_THINK;
  const next = { ...current, [flag]: !current[flag] };
  commit({ ...data, think: { ...data.think, [id]: next } });
}

export function writeParams(id: string, params: Record<string, number>): void {
  if (!stageParams(id, params)) return;
  notify();
}

/** Remember a lab preset without notifying subscribers mid-render. */
export function stageParams(id: string, params: Record<string, number>): boolean {
  const prev = data.params[id];
  if (prev && sameParams(prev, params)) return false;
  data = stampChanges(data, { ...data, params: { ...data.params, [id]: params } }, Date.now());
  scheduleSave();
  return true;
}

function sameParams(a: Record<string, number>, b: Record<string, number>): boolean {
  const keys = Object.keys(b);
  if (keys.length !== Object.keys(a).length) return false;
  return keys.every((key) => a[key] === b[key]);
}

export function readParams(id: string, initial: Record<string, number>, ranges: Range): Record<string, number> {
  const saved = getData().params[id];
  const out = { ...initial };
  for (const key of Object.keys(initial)) {
    const range = ranges[key];
    const raw = saved?.[key];
    if (!range || typeof raw !== "number" || !Number.isFinite(raw)) continue;
    out[key] = snap(raw, range[2], range[0], range[1]);
  }
  return out;
}

export function countRight(right: Record<string, true>, topicId?: string): number {
  const prefix = topicId ? `${topicId}:` : "";
  let count = 0;
  for (const key of Object.keys(right)) {
    if (!prefix || key.startsWith(prefix)) count += 1;
  }
  return count;
}

/** Return today's date in YYYY-MM-DD local format. */
function todayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/** Record that a correct answer was given today, updating the streak if needed. */
export function recordStudyDay(): void {
  const today = todayKey();
  if (data.lastStudied === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
  const next = data.lastStudied === yKey ? data.streaks + 1 : 1;
  commit({ ...data, streaks: next, lastStudied: today });
}

/** Bookmark or unbookmark a topic. */
export function toggleBookmark(topicId: string): void {
  const next = { ...data.bookmarks };
  if (next[topicId]) {
    delete next[topicId];
  } else {
    next[topicId] = true;
  }
  commit({ ...data, bookmarks: next });
}

/** Check whether a topic is bookmarked. */
export function isBookmarked(topicId: string): boolean {
  return Boolean(data.bookmarks[topicId]);
}

/** Return all bookmarked topic IDs. */
export function listBookmarks(): string[] {
  return Object.keys(data.bookmarks);
}
