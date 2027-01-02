import { useEffect, useState } from "react";
import { isAccountPass } from "./accountPass.ts";
import { storedTier, type TierId } from "./tiers.ts";
import { isTrialKey } from "./trialKey.ts";
import { noteConversion } from "./trial.ts";

/** Where the plan key lives on this device. Upgrade.tsx and ChatPanel.tsx read the same key. */
export const LICENSE_KEY = "ban-toan-license";
const CACHE_KEY = "ban-toan-premium-cache";

type PremiumState =
  | { kind: "none" }
  | { kind: "checking" }
  | { kind: "active"; until: number; tier: TierId; trial?: boolean }
  | { kind: "inactive" };

type Cache = { key: string; until: number; tier?: string };

export function savedLicense(): string {
  try {
    return localStorage.getItem(LICENSE_KEY)?.trim() ?? "";
  } catch {
    return "";
  }
}

function readCache(key: string): { until: number; tier: TierId } | null {
  try {
    const raw = JSON.parse(localStorage.getItem(CACHE_KEY) || "null") as Partial<Cache> | null;
    if (!raw || raw.key !== key || typeof raw.until !== "number") return null;
    return raw.until > Date.now() ? { until: raw.until, tier: storedTier(raw.tier) } : null;
  } catch {
    return null;
  }
}

function writeCache(key: string, until: number | null, tier: TierId = "plus"): void {
  try {
    if (until === null) localStorage.removeItem(CACHE_KEY);
    else localStorage.setItem(CACHE_KEY, JSON.stringify({ key, until, tier }));
  } catch {
    /* storage blocked: the check simply runs again next time */
  }
}

/** Ask the server whether a key is a paid, unexpired, unrefunded licence. */
async function checkLicense(key: string): Promise<{ active: boolean; until: number | null; tier: TierId } | "offline"> {
  try {
    if (!/^bt_[A-Za-z0-9_-]{16,128}$/.test(key)) return { active: false, until: null, tier: "plus" };
    const res = await fetch("/api/premium/status", {
      headers: { accept: "application/json", authorization: `Bearer ${key}` },
      cache: "no-store", credentials: "omit", redirect: "error",
    });
    if (!res.ok) return "offline";
    const body = (await res.json()) as { active?: unknown; premiumUntil?: unknown; tier?: unknown };
    const until = typeof body.premiumUntil === "number" ? body.premiumUntil : null;
    // Máy chủ cũ không gửi gói: mọi mã cũ là Plus.
    return { active: body.active === true && until !== null, until, tier: storedTier(body.tier) };
  } catch {
    return "offline";
  }
}

/** Save a key that the server confirmed. Returns the end of the paid term, or null if the key is not active. */
export async function activateLicense(raw: string): Promise<number | null | "offline"> {
  const key = raw.trim();
  if (!/^bt_[A-Za-z0-9_-]{16,128}$/.test(key)) return null;
  const result = await checkLicense(key);
  if (result === "offline") return "offline";
  if (!result.active || result.until === null) return null;
  try {
    localStorage.setItem(LICENSE_KEY, key);
  } catch {
    /* ignore */
  }
  writeCache(key, result.until, result.tier);
  window.dispatchEvent(new Event("ban-toan-premium"));
  // Máy đang hay đã dùng thử vừa kích hoạt mã đã trả tiền: báo máy chủ để đếm người thử rồi mua.
  if (!isTrialKey(key) && !isAccountPass(key)) noteConversion(key);
  return result.until;
}

/** Bỏ mã thiết bị của tài khoản khỏi máy này (khi đăng xuất). Mã gói người mua tự nhập thì giữ nguyên. */
export function dropAccountPass(): void {
  try {
    if (!isAccountPass(savedLicense())) return;
    localStorage.removeItem(LICENSE_KEY);
    localStorage.removeItem(CACHE_KEY);
  } catch {
    /* storage blocked: nothing was saved */
  }
  window.dispatchEvent(new Event("ban-toan-premium"));
}

/**
 * Plus status for this device. A confirmed licence is remembered until its term ends, so
 * Plus features keep working offline; online, the server is asked again on each visit
 * (a refunded key stops working).
 */
export function usePremium(): PremiumState {
  const [state, setState] = useState<PremiumState>(() => {
    const key = savedLicense();
    if (!key) return { kind: "none" };
    const cached = readCache(key);
    return cached ? { kind: "active", ...cached, trial: isTrialKey(key) } : { kind: "checking" };
  });
  useEffect(() => {
    let live = true;
    let generation = 0;
    const run = () => {
      const ticket = ++generation;
      const key = savedLicense();
      if (!key) {
        setState({ kind: "none" });
        return;
      }
      void checkLicense(key).then((result) => {
        if (!live || ticket !== generation || savedLicense() !== key) return;
        if (result === "offline") {
          const cached = readCache(key);
          setState(cached ? { kind: "active", ...cached, trial: isTrialKey(key) } : { kind: "inactive" });
          return;
        }
        writeCache(key, result.active ? result.until : null, result.tier);
        setState(result.active && result.until ? { kind: "active", until: result.until, tier: result.tier, trial: isTrialKey(key) } : { kind: "inactive" });
      });
    };
    run();
    window.addEventListener("ban-toan-premium", run);
    return () => {
      live = false;
      window.removeEventListener("ban-toan-premium", run);
    };
  }, []);
  return state;
}
