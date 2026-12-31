import { afterEach, beforeEach, expect, test, vi } from "vitest";
import type { Session } from "@supabase/supabase-js";
import { leaveDevicePlan, syncDevicePlan } from "./devicePlan.ts";
import { LICENSE_KEY } from "../premium/license.ts";

const PASS = `bt_account_${"a".repeat(43)}`;
const OTHERS_PASS = `bt_account_${"b".repeat(43)}`;
const BOUGHT = `bt_${"k".repeat(32)}`;
const session = { access_token: "token-token-token-token", user: { id: "u" } } as unknown as Session;

/** Máy chủ giả: mã nào còn hạn, mã nào thuộc tài khoản. */
function server(state: { active: string[]; linked?: string[]; keyTier?: string; offline?: boolean }) {
  const calls: string[] = [];
  vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
    if (state.offline) throw new Error("offline");
    if (url === "/api/premium/status") {
      const key = new Headers(init?.headers).get("authorization")!.replace("Bearer ", "");
      return Response.json(state.active.includes(key) ? { active: true, premiumUntil: Date.now() + 1e9, tier: "plus" } : { active: false });
    }
    const action = new URL(url, "https://x.test").searchParams.get("action")!;
    calls.push(action);
    const body = JSON.parse(String(init?.body)) as { key?: string };
    if (action === "check-key") return Response.json({ linked: state.linked?.includes(body.key!) ?? false, tier: state.keyTier ?? "plus" });
    if (action === "pass") return Response.json({ key: PASS, tier: "plus" });
    return Response.json({ ok: true });
  }));
  return calls;
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.unstubAllGlobals());

test("a new device gets the account's plan", async () => {
  server({ active: [PASS] });
  expect(await syncDevicePlan(session, "plus")).toBe("account");
  expect(localStorage.getItem(LICENSE_KEY)).toBe(PASS);
});

test("no plan on the account: nothing is asked for", async () => {
  const calls = server({ active: [] });
  expect(await syncDevicePlan(session, null)).toBe("same");
  expect(calls).toEqual([]);
});

test("a working key that is not linked is never replaced", async () => {
  localStorage.setItem(LICENSE_KEY, BOUGHT);
  const calls = server({ active: [BOUGHT, PASS] });
  expect(await syncDevicePlan(session, "premium")).toBe("unlinked");
  expect(localStorage.getItem(LICENSE_KEY)).toBe(BOUGHT);
  expect(calls).toEqual(["check-key"]);
});

test("a linked key gives way only to a higher plan, an expired key always does", async () => {
  localStorage.setItem(LICENSE_KEY, BOUGHT);
  server({ active: [BOUGHT, PASS], linked: [BOUGHT] });
  expect(await syncDevicePlan(session, "plus")).toBe("same");
  expect(localStorage.getItem(LICENSE_KEY)).toBe(BOUGHT);
  expect(await syncDevicePlan(session, "premium")).toBe("account");
  expect(localStorage.getItem(LICENSE_KEY)).toBe(PASS);

  localStorage.setItem(LICENSE_KEY, BOUGHT);
  server({ active: [PASS] });
  expect(await syncDevicePlan(session, "plus")).toBe("account");
});

test("offline keeps whatever key is saved", async () => {
  localStorage.setItem(LICENSE_KEY, BOUGHT);
  server({ active: [], offline: true });
  expect(await syncDevicePlan(session, "plus")).toBe("failed");
  expect(localStorage.getItem(LICENSE_KEY)).toBe(BOUGHT);
});

test("a pass left by the previous person on this device is dropped", async () => {
  localStorage.setItem(LICENSE_KEY, OTHERS_PASS);
  server({ active: [OTHERS_PASS, PASS] });
  expect(await syncDevicePlan(session, null)).toBe("same");
  expect(localStorage.getItem(LICENSE_KEY)).toBeNull();
});

test("signing out removes the pass, even offline, but keeps a bought key", async () => {
  localStorage.setItem(LICENSE_KEY, PASS);
  const calls = server({ active: [PASS] });
  await leaveDevicePlan(session);
  expect(calls).toEqual(["drop-pass"]);
  expect(localStorage.getItem(LICENSE_KEY)).toBeNull();

  localStorage.setItem(LICENSE_KEY, PASS);
  server({ active: [], offline: true });
  await leaveDevicePlan(session);
  expect(localStorage.getItem(LICENSE_KEY)).toBeNull();

  localStorage.setItem(LICENSE_KEY, BOUGHT);
  await leaveDevicePlan(session);
  expect(localStorage.getItem(LICENSE_KEY)).toBe(BOUGHT);
});
