import { expect, test } from "vitest";
import { formatSize, groupOf, summarizeDeviceData } from "./deviceData.ts";

test("keys are grouped by what they hold, and other sites' keys are ignored", () => {
  expect(groupOf("ban-toan")).toBe("study");
  expect(groupOf("ban-toan-misses")).toBe("study");
  expect(groupOf("ban-toan-learn-v1")).toBe("study");
  expect(groupOf("ban-toan.recall.v1")).toBe("study");
  expect(groupOf("ban-toan:ke-toan:books")).toBe("study");
  expect(groupOf("ban-toan-room")).toBe("study");
  expect(groupOf("bt-notes-pad")).toBe("study");
  expect(groupOf("ban-toan-chat-session")).toBe("chat");
  expect(groupOf("ban-toan-license")).toBe("premium");
  expect(groupOf("bt-access-token")).toBe("premium");
  expect(groupOf("ban-toan-device")).toBe("device");
  expect(groupOf("bt-theme")).toBe("prefs");
  expect(groupOf("other-app")).toBeNull();
});

test("the summary counts items and sizes per group, in a fixed order", () => {
  const entries: [string, string][] = [["bt-theme", "dark"], ["ban-toan", "{}"], ["ban-toan-misses", "[1]"], ["other", "x"]];
  const storage = {
    length: entries.length,
    key: (i: number) => entries[i]?.[0] ?? null,
    getItem: (key: string) => entries.find(([k]) => k === key)?.[1] ?? null,
  };
  expect(summarizeDeviceData(storage)).toEqual([
    { group: "study", items: 2, bytes: (8 + 2 + 15 + 3) * 2 },
    { group: "prefs", items: 1, bytes: (8 + 4) * 2 },
  ]);
});

test("sizes read in the learner's language", () => {
  expect(formatSize(900, "vi")).toBe("900 B");
  expect(formatSize(1536, "vi")).toBe("1,5 KB");
  expect(formatSize(1536, "en")).toBe("1.5 KB");
  expect(formatSize(20480, "en")).toBe("20 KB");
});
