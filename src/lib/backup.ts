import { isRecord } from "./isRecord.ts";
import { isStudySnapshot, studySnapshotForBackup } from "./store.ts";

/**
 * Portable backup of this browser's Bàn Toán study data. Plus credentials are deliberately
 * excluded: a backup is a plain, unencrypted file a learner may copy between devices or keep.
 */
export type BackupFile = {
  app: "ban-toan";
  kind: "backup";
  version: 1;
  exportedAt: string;
  data: Record<string, string>;
};

export type BackupSummary = {
  exportedAt: string;
  count: number;
  bytes: number;
};

export type BackupError =
  | "invalid_json"
  | "not_backup"
  | "unsupported_version"
  | "invalid_data"
  | "too_large"
  | "empty";

export type ParseBackupResult =
  | { ok: true; backup: BackupFile; summary: BackupSummary }
  | { ok: false; error: BackupError };

const MAX_BACKUP_BYTES = 5 * 1024 * 1024;
const MAX_BACKUP_KEYS = 250;

const record = (raw: string) => isRecord(JSON.parse(raw));
const list = (raw: string) => Array.isArray(JSON.parse(raw));
const numeric = (raw: string) => raw.trim() !== "" && Number.isFinite(Number(raw));
const choice = (...values: string[]) => (raw: string) => values.includes(raw);
const chat = (raw: string) => {
  const turns: unknown = JSON.parse(raw);
  return Array.isArray(turns) && turns.every((row) =>
    isRecord(row) && (row.role === "user" || row.role === "assistant") && typeof row.content === "string");
};

// Only named local study records are portable. Never infer ownership from a prefix.
// New credentials and per-device settings stay on the device unless explicitly reviewed.
const rules: Record<string, (raw: string) => boolean> = {
  "ban-toan": isStudySnapshot,
  "ban-toan-daily": record,
  "ban-toan-grade-done": (raw) => {
    const done: unknown = JSON.parse(raw);
    return Array.isArray(done) && done.every((id) => typeof id === "string");
  },
  "ban-toan-warmup-v1": record,
  "ban-toan-lop-practice-v1": record,
  "ban-toan-thpt-v1": record,
  "ban-toan-thi2025-v1": record,
  "ban-toan-review-v1": record,
  "ban-toan-checks": list,
  "ban-toan.recall.v1": list,
  "ban-toan-shared-drill": record,
  "ban-toan-drill-at": numeric,
  "ban-toan-drill-id": () => true,
  "ban-toan-misses": list,
  "ban-toan-learn-v1": record,
  "ban-toan-path-v1": record,
  "ban-toan-discover": record,
  "ban-toan-geo-quiz": record,
  "ban-toan-soan-v1": record,
  "ban-toan:ke-toan:books": numeric,
  "banToan.danhGia.v1": record,
  "ban-toan-calc-mode": choice("deg", "rad"),
  "ban-toan-calc-ans": numeric,
  "ban-toan-calc-registers": record,
  "ban-toan-calc-history": list,
  "ban-toan-calc-plot": record,
  "ban-toan-chat": chat,
  "ban-toan-chat-private": chat,
  "ban-toan-room": record,
  "bt.studio.v1": record,
  "bt.composite.v1": record,
  "bt.round.v1": list,
  "bt.handbook.language": choice("vi", "en", "ja", "fr"),
  "bt-interface-language": choice("vi", "en", "ja", "fr"),
  "bt-study-player": record,
  "bt-study-hidden": record,
  "bt-study-open": choice("0", "1"),
  "bt-desk-corner": choice("0", "1"),
  "bt-win-open": choice("0", "1"),
  "bt-theme": choice("day", "night", "auto"),
  "bt-text-size": choice("normal", "large", "xlarge"),
  "bt-motion": choice("system", "reduce"),
  "bt-rain": choice("on", "off"),
  "bt-rain-vol": (raw) => numeric(raw) && Number(raw) >= 0 && Number(raw) <= 100,
  "bt-curve": list,
  "bt-notes-pad": () => true,
};

export function isBackupKey(key: string): boolean {
  return Object.prototype.hasOwnProperty.call(rules, key);
}

function byteLength(text: string): number {
  if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(text).length;
  return text.length * 2;
}

function dateStamp(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function backupFilename(now = new Date()): string {
  return `ban-toan-sao-luu-${dateStamp(now)}.json`;
}

export function createBackup(storage: Storage = localStorage, now = new Date()): BackupFile {
  const keys: string[] = [];
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (key && isBackupKey(key)) keys.push(key);
  }
  const snapshot = typeof window !== "undefined" && storage === window.localStorage
    ? studySnapshotForBackup(storage.getItem("ban-toan"))
    : storage.getItem("ban-toan");
  if (snapshot !== null && !keys.includes("ban-toan")) keys.push("ban-toan");
  keys.sort();
  const data: Record<string, string> = {};
  for (const key of keys) {
    const value = key === "ban-toan" ? snapshot : storage.getItem(key);
    if (value !== null) data[key] = value;
  }
  return {
    app: "ban-toan",
    kind: "backup",
    version: 1,
    exportedAt: now.toISOString(),
    data,
  };
}

export function serializeBackup(backup: BackupFile): string {
  return JSON.stringify(backup, null, 2);
}

export function backupSummary(backup: BackupFile): BackupSummary {
  return {
    exportedAt: backup.exportedAt,
    count: Object.keys(backup.data).length,
    bytes: byteLength(serializeBackup(backup)),
  };
}

export function validateBackup(value: unknown): ParseBackupResult {
  if (!isRecord(value) || value.app !== "ban-toan" || value.kind !== "backup") {
    return { ok: false, error: "not_backup" };
  }
  if (value.version !== 1) return { ok: false, error: "unsupported_version" };
  if (typeof value.exportedAt !== "string" || Number.isNaN(Date.parse(value.exportedAt))) {
    return { ok: false, error: "invalid_data" };
  }
  if (!isRecord(value.data)) return { ok: false, error: "invalid_data" };
  const entries = Object.entries(value.data);
  if (entries.length > MAX_BACKUP_KEYS) return { ok: false, error: "too_large" };
  if (entries.length === 0) return { ok: false, error: "empty" };
  const data: Record<string, string> = {};
  for (const [key, raw] of entries) {
    if (!isBackupKey(key) || typeof raw !== "string") return { ok: false, error: "invalid_data" };
    if (raw.length > MAX_BACKUP_BYTES) return { ok: false, error: "too_large" };
    data[key] = raw;
  }
  const backup: BackupFile = {
    app: "ban-toan",
    kind: "backup",
    version: 1,
    exportedAt: value.exportedAt,
    data,
  };
  const summary = backupSummary(backup);
  if (summary.bytes > MAX_BACKUP_BYTES) return { ok: false, error: "too_large" };
  try {
    for (const [key, raw] of Object.entries(data)) {
      if (!rules[key]?.(raw)) return { ok: false, error: "invalid_data" };
    }
  } catch {
    return { ok: false, error: "invalid_data" };
  }
  return { ok: true, backup, summary };
}

export function parseBackup(text: string): ParseBackupResult {
  if (byteLength(text) > MAX_BACKUP_BYTES) return { ok: false, error: "too_large" };
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, error: "invalid_json" };
  }
  return validateBackup(parsed);
}

function readBlobText(blob: Blob): Promise<string> {
  if (typeof blob.text === "function") return blob.text();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => reject(reader.error ?? new Error("read"));
    reader.readAsText(blob);
  });
}

export async function readBackupFile(file: Blob): Promise<ParseBackupResult> {
  if (file.size > MAX_BACKUP_BYTES) return { ok: false, error: "too_large" };
  try {
    return parseBackup(await readBlobText(file));
  } catch {
    return { ok: false, error: "invalid_json" };
  }
}

export class RollbackError extends Error {}

/**
 * Replace saved study data with the snapshot while leaving plan keys, foreign site data and
 * browser-managed storage untouched. A quota error rolls back every key touched so far.
 */
export function restoreBackup(
  backup: BackupFile,
  storage: Storage = localStorage,
): { restored: number; removed: number } {
  const valid = validateBackup(backup);
  if (!valid.ok) throw new Error(`Invalid backup: ${valid.error}`);

  const current = new Map<string, string>();
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (!key || !isBackupKey(key)) continue;
    const value = storage.getItem(key);
    if (value !== null) current.set(key, value);
  }
  const incoming = new Map(Object.entries(valid.backup.data));
  const changes = Array.from(new Set([...current.keys(), ...incoming.keys()]), (key) => {
    const before = current.get(key);
    const after = incoming.get(key);
    const size = (value: string | undefined) => value === undefined ? 0 : key.length + value.length;
    return { key, before, after, delta: size(after) - size(before) };
  }).filter(({ before, after }) => before !== after).sort((a, b) => a.delta - b.delta);

  // Free space first. Undo in reverse order so the original values fit even near quota.
  const write = (key: string, value: string | undefined) => {
    if (value === undefined) storage.removeItem(key);
    else storage.setItem(key, value);
  };
  const applied: typeof changes = [];
  try {
    for (const change of changes) {
      write(change.key, change.after);
      applied.push(change);
    }
  } catch (error) {
    let failed = false;
    for (const change of applied.reverse()) {
      try { write(change.key, change.before); }
      catch { failed = true; }
    }
    if (failed) throw new RollbackError("Could not fully recover previous data");
    throw error;
  }

  return { restored: incoming.size, removed: changes.filter((change) => change.after === undefined).length };
}
