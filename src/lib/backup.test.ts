import { expect, test, vi } from "vitest";
import { resetAttempt, setNote } from "./store.ts";
import {
  backupFilename,
  backupSummary,
  createBackup,
  isBackupKey,
  parseBackup,
  readBackupFile,
  restoreBackup,
  serializeBackup,
  validateBackup,
  type BackupFile,
} from "./backup.ts";

const EXPORTED_AT = "2026-12-22T10:00:00.000Z";

function validBackup(data: Record<string, string> = { "ban-toan": '{"v":1,"theme":"night"}' }): BackupFile {
  return { app: "ban-toan", kind: "backup", version: 1, exportedAt: EXPORTED_AT, data };
}

test("recognises every app-owned storage format and refuses credentials or unrelated keys", () => {
  const included = [
    "ban-toan",
    "ban-toan-warmup-v1",
    "ban-toan-chat",
    "ban-toan-thi2025-v1",
    "ban-toan.recall.v1",
    "ban-toan:ke-toan:books",
    "banToan.danhGia.v1",
    "bt-theme",
    "bt-text-size",
    "bt-motion",
    "bt-interface-language",
    "bt.studio.v1",
    "bt.round.v1",
    "bt.composite.v1",
    "bt.handbook.language",
    "ban-toan-grade-done",
    "ban-toan-chat-private",
  ];
  const excluded = [
    "ban-toan-license",
    "ban-toan-premium-cache",
    "ban-toan-device",
    "ban-toan-parent",
    "ban-toan-aff-owner",
    "ban-toan-aff-code",
    "ban-toan-ref",
    "ban-toan-visitor",
    "ban-toan-ref-visit",
    "ban-toan-chat-session",
    "ban-toan-chunk-reload",
    "ban-toan-entry-retry",
    "bt.workshop.draft.v1.phuc-hop",
    "bt-access-token",
    "ban-toan-other-project",
    "bt-ask-url",
    "bt-ask-mock",
    "bt-ask-2026-12-22",
    "other-app",
    "bt",
    "btx.value",
    "ban-toanx",
  ];

  for (const key of included) expect(isBackupKey(key), key).toBe(true);
  for (const key of excluded) expect(isBackupKey(key), key).toBe(false);
});

test("creates a plain snapshot of app study data only and excludes secrets", () => {
  localStorage.setItem("ban-toan", '{"v":1,"theme":"night"}');
  localStorage.setItem("ban-toan.recall.v1", "[]");
  localStorage.setItem("ban-toan:ke-toan:books", "120");
  localStorage.setItem("bt-access-token", "never copy");
  localStorage.setItem("bt-text-size", "large");
  localStorage.setItem("ban-toan-license", "BT-SECRET");
  localStorage.setItem("ban-toan-premium-cache", '{"key":"BT-SECRET"}');
  localStorage.setItem("ban-toan-device", "device-id");
  localStorage.setItem("ban-toan-parent", '{"hash":"pin"}');
  localStorage.setItem("ban-toan-aff-owner", "owner");
  localStorage.setItem("ban-toan-ref", "REF");
  localStorage.setItem("bt-ask-url", "https://example.test");
  localStorage.setItem("bt-ask-2026-12-22", "3");
  localStorage.setItem("another-site", "keep out");
  localStorage.setItem("bt-theme", "day");

  const backup = createBackup(localStorage, new Date(EXPORTED_AT));

  expect(backup).toEqual({
    app: "ban-toan",
    kind: "backup",
    version: 1,
    exportedAt: EXPORTED_AT,
    data: {
      "ban-toan": '{"v":1,"theme":"night"}',
      "ban-toan.recall.v1": "[]",
      "ban-toan:ke-toan:books": "120",
      "bt-text-size": "large",
      "bt-theme": "day",
    },
  });
  expect(Object.keys(backup.data)).toEqual([...Object.keys(backup.data)].sort());
  const text = serializeBackup(backup);
  expect(text).not.toContain("BT-SECRET");
  expect(text).not.toContain("device-id");
  expect(text).not.toContain("pin");
  expect(JSON.parse(text)).toEqual(backup);
  expect(backupSummary(backup).count).toBe(5);
  expect(backupSummary(backup).bytes).toBe(new TextEncoder().encode(text).length);
  expect(backupFilename(new Date(2026, 0, 5))).toBe("ban-toan-sao-luu-2026-01-05.json");
});

test("validates the envelope, keys, values and limits without throwing", () => {
  expect(validateBackup(validBackup()).ok).toBe(true);
  expect(validateBackup(null)).toEqual({ ok: false, error: "not_backup" });
  expect(validateBackup({ ...validBackup(), kind: "other" })).toEqual({ ok: false, error: "not_backup" });
  expect(validateBackup({ ...validBackup(), version: 2 })).toEqual({ ok: false, error: "unsupported_version" });
  expect(validateBackup({ ...validBackup(), exportedAt: "not a date" })).toEqual({ ok: false, error: "invalid_data" });
  expect(validateBackup({ ...validBackup(), data: [] })).toEqual({ ok: false, error: "invalid_data" });
  expect(validateBackup({ ...validBackup(), data: { "ban-toan": 5 } })).toEqual({ ok: false, error: "invalid_data" });
  expect(validateBackup(validBackup({ "ban-toan-license": "BT-SECRET" }))).toEqual({ ok: false, error: "invalid_data" });
  expect(validateBackup(validBackup({ "another-site": "x" }))).toEqual({ ok: false, error: "invalid_data" });
  expect(validateBackup(validBackup({}))).toEqual({ ok: false, error: "empty" });

  const many: Record<string, string> = {};
  for (let index = 0; index < 251; index++) many[`ban-toan-k${index}`] = "x";
  expect(validateBackup(validBackup(many))).toEqual({ ok: false, error: "too_large" });

  const huge = validBackup({ "ban-toan": "x".repeat(5 * 1024 * 1024) });
  expect(validateBackup(huge)).toEqual({ ok: false, error: "too_large" });
  expect(parseBackup("x".repeat(5 * 1024 * 1024 + 1))).toEqual({ ok: false, error: "too_large" });
});

test("parses backup JSON and reports bad files", () => {
  const backup = validBackup();
  const parsed = parseBackup(serializeBackup(backup));
  expect(parsed).toEqual({
    ok: true,
    backup,
    summary: { exportedAt: EXPORTED_AT, count: 1, bytes: new TextEncoder().encode(serializeBackup(backup)).length },
  });
  expect(parseBackup("{")).toEqual({ ok: false, error: "invalid_json" });
  expect(parseBackup('{"app":"other"}')).toEqual({ ok: false, error: "not_backup" });
});

test("reads backup files asynchronously and rejects oversized or invalid ones", async () => {
  const backup = validBackup();
  expect(await readBackupFile(new File([serializeBackup(backup)], "backup.json"))).toMatchObject({ ok: true, backup });
  expect(await readBackupFile(new File(["not json"], "backup.json"))).toEqual({ ok: false, error: "invalid_json" });
  expect(await readBackupFile(new File(["x".repeat(5 * 1024 * 1024 + 1)], "big.json"))).toEqual({ ok: false, error: "too_large" });
});

test("restores study data while keeping Premium, device, parent, foreign and session data", () => {
  localStorage.setItem("ban-toan", "old");
  localStorage.setItem("bt-notes-pad", "remove me");
  localStorage.setItem("bt-theme", "day");
  localStorage.setItem("ban-toan-license", "BT-SECRET");
  localStorage.setItem("ban-toan-premium-cache", "cache");
  localStorage.setItem("ban-toan-device", "device");
  localStorage.setItem("ban-toan-parent", "pin");
  localStorage.setItem("ban-toan-aff-owner", "owner");
  localStorage.setItem("ban-toan-ref", "REF");
  localStorage.setItem("other-site", "foreign");
  sessionStorage.setItem("ban-toan-chat", "session only");

  const backup = validBackup({
    "ban-toan": '{"v":1}',
    "ban-toan-warmup-v1": "{}",
    "ban-toan.recall.v1": "[]",
    "bt-text-size": "large",
  });
  expect(restoreBackup(backup)).toEqual({ restored: 4, removed: 2 });

  expect(localStorage.getItem("ban-toan")).toBe('{"v":1}');
  expect(localStorage.getItem("ban-toan-warmup-v1")).toBe("{}");
  expect(localStorage.getItem("ban-toan.recall.v1")).toBe("[]");
  expect(localStorage.getItem("bt-text-size")).toBe("large");
  expect(localStorage.getItem("bt-notes-pad")).toBeNull();
  expect(localStorage.getItem("bt-theme")).toBeNull();
  expect(localStorage.getItem("ban-toan-license")).toBe("BT-SECRET");
  expect(localStorage.getItem("ban-toan-premium-cache")).toBe("cache");
  expect(localStorage.getItem("ban-toan-device")).toBe("device");
  expect(localStorage.getItem("ban-toan-parent")).toBe("pin");
  expect(localStorage.getItem("ban-toan-aff-owner")).toBe("owner");
  expect(localStorage.getItem("ban-toan-ref")).toBe("REF");
  expect(localStorage.getItem("other-site")).toBe("foreign");
  expect(sessionStorage.getItem("ban-toan-chat")).toBe("session only");
});

test("rejects an invalid backup before touching storage", () => {
  localStorage.setItem("ban-toan", "old");
  const bad = { ...validBackup({ "ban-toan": '{"v":1}' }), data: { "ban-toan-license": "BT-SECRET" } };
  expect(() => restoreBackup(bad as BackupFile)).toThrow("Invalid backup: invalid_data");
  expect(() => restoreBackup(validBackup({}))).toThrow("Invalid backup: empty");
  expect(localStorage.getItem("ban-toan")).toBe("old");
});

test("rolls back every touched key when storage runs out of quota", () => {
  localStorage.setItem("ban-toan", "old");
  localStorage.setItem("ban-toan-drill-id", "keep");
  localStorage.setItem("ban-toan-license", "BT-SECRET");

  const originalSet = Storage.prototype.setItem;
  let failed = false;
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, key: string, value: string) {
    if (!failed && key === "bt-notes-pad") {
      failed = true;
      throw new DOMException("full", "QuotaExceededError");
    }
    originalSet.call(this, key, value);
  });

  const backup = validBackup({
    "ban-toan": '{"v":1,"lang":"vi"}',
    "bt-notes-pad": "long note that fills up storage",
    "bt-rain": "on",
  });
  expect(() => restoreBackup(backup)).toThrow("full");

  expect(localStorage.getItem("ban-toan")).toBe("old");
  expect(localStorage.getItem("ban-toan-drill-id")).toBe("keep");
  expect(localStorage.getItem("bt-notes-pad")).toBeNull();
  expect(localStorage.getItem("bt-rain")).toBeNull();
  expect(localStorage.getItem("ban-toan-license")).toBe("BT-SECRET");
});

test("preserves unrecognised keys and refuses malformed progress before touching the device", () => {
  localStorage.setItem("bt-access-token", "local");
  localStorage.setItem("ban-toan", '{"v":1,"notes":{"math":"safe"}}');
  for (const raw of ["bad", "{}", '{"v":2}', '{"v":1,"notes":{"bad":123}}', '{"v":1,"right":[1]}']) {
    expect(() => restoreBackup(validBackup({ "ban-toan": raw }))).toThrow("invalid_data");
  }
  for (const [key, value] of Object.entries({
    "bt-motion": "false", "ban-toan-chat": "[null]", "ban-toan-grade-done": "[7]",
    "ban-toan.recall.v1": "null", "ban-toan-calc-plot": "bad", "bt-access-token": "stray",
  })) expect(validateBackup(validBackup({ [key]: value }))).toMatchObject({ ok: false, error: "invalid_data" });
  expect(localStorage.getItem("ban-toan")).toContain("safe");
  restoreBackup(validBackup());
  expect(localStorage.getItem("bt-access-token")).toBe("local");
});

test("backs up a pending note and a new draw before the delayed storage write", () => {
  setNote("algebra", "x = 2");
  resetAttempt("algebra:q1");
  const saved = createBackup();
  expect(validateBackup(saved).ok).toBe(true);
  expect(JSON.parse(saved.data["ban-toan"]!)).toMatchObject({
    notes: { algebra: "x = 2" }, attempts: { "algebra:q1": { done: false } },
  });
  expect(localStorage.getItem("ban-toan")).toBeNull();
});

test("releases space before a large restore and rolls back a failed swap in reverse order", () => {
  localStorage.setItem("bt-notes-pad", "a".repeat(100));
  localStorage.setItem("ban-toan-drill-id", "q");
  const originalSet = Storage.prototype.setItem;
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, key: string, value: string) {
    const size = ["bt-notes-pad", "ban-toan-drill-id", "bt-rain"].reduce((n, k) =>
      n + (k === key ? value.length : (this.getItem(k)?.length ?? 0)), 0);
    if (size > 101) throw new DOMException("full", "QuotaExceededError");
    originalSet.call(this, key, value);
  });
  expect(() => restoreBackup(validBackup({
    "ban-toan-drill-id": "b".repeat(100), "bt-notes-pad": "x", "bt-rain": "on",
  }))).toThrow("full");
  expect(localStorage.getItem("bt-notes-pad")).toHaveLength(100);
  expect(localStorage.getItem("ban-toan-drill-id")).toBe("q");
  expect(localStorage.getItem("bt-rain")).toBeNull();
  expect(restoreBackup(validBackup({ "ban-toan-drill-id": "b".repeat(100) }))).toEqual({ restored: 1, removed: 1 });
});

test("a saved backup restores to the same study snapshot", () => {
  localStorage.setItem("ban-toan", '{"v":1,"lang":"en"}');
  localStorage.setItem("ban-toan-warmup-v1", '{"subject":"math"}');
  localStorage.setItem("ban-toan-license", "BT-SECRET");
  const text = serializeBackup(createBackup());
  const parsed = parseBackup(text);
  expect(parsed.ok).toBe(true);
  if (!parsed.ok) return;

  localStorage.clear();
  localStorage.setItem("ban-toan-device", "new-device");
  const result = restoreBackup(parsed.backup);

  expect(result).toEqual({ restored: 2, removed: 0 });
  expect(localStorage.getItem("ban-toan")).toBe('{"v":1,"lang":"en"}');
  expect(localStorage.getItem("ban-toan-warmup-v1")).toBe('{"subject":"math"}');
  expect(localStorage.getItem("ban-toan-license")).toBeNull();
  expect(localStorage.getItem("ban-toan-device")).toBe("new-device");
});
