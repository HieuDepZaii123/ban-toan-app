/**
 * Dùng gói của tài khoản trên máy đang đăng nhập. Mã gói còn dùng được mà chưa gắn vào tài khoản thì
 * không bao giờ bị ghi đè: đó có thể là bản duy nhất người mua có.
 */
import type { Session } from "@supabase/supabase-js";
import { activateLicense, dropAccountPass, savedLicense } from "../premium/license.ts";
import { isAccountPass } from "../premium/accountPass.ts";
import { TIERS, tierOf, type TierId } from "../premium/tiers.ts";
import { accountCall } from "./auth.ts";

/** "account": máy dùng gói của tài khoản. "unlinked": máy giữ mã gói riêng chưa gắn. "same": không cần đổi gì. */
export type DevicePlan = "account" | "unlinked" | "same" | "failed";

export async function syncDevicePlan(session: Session, accountTier: TierId | null): Promise<DevicePlan> {
  const key = savedLicense();
  if (key) {
    const until = await activateLicense(key);
    if (until === "offline") return "failed";
    if (until !== null) {
      const state = await accountCall(session, "check-key", { key });
      if (!state.ok) return "failed";
      if (isAccountPass(key)) {
        if (state.data.linked === true) return "account";
        // Mã của người đăng nhập trước trên máy này: bỏ, rồi dùng gói của tài khoản hiện tại nếu có.
        dropAccountPass();
      } else {
        if (state.data.linked !== true) return "unlinked";
        const own = tierOf(state.data.tier);
        if (!accountTier || !own || TIERS[accountTier].rank <= TIERS[own].rank) return "same";
      }
    }
  }
  const before = savedLicense();
  if (!accountTier) return "same";
  const made = await accountCall(session, "pass", {});
  if (!made.ok || typeof made.data.key !== "string") return "failed";
  // Người dùng có thể vừa nhập mã khác trong lúc chờ: giữ mã đó.
  if (savedLicense() !== before) return "same";
  return typeof (await activateLicense(made.data.key)) === "number" ? "account" : "failed";
}

/** Thu hồi mã của máy này rồi xóa nó. Mất mạng thì vẫn xóa ở máy. */
export async function leaveDevicePlan(session: Session): Promise<void> {
  const key = savedLicense();
  if (!isAccountPass(key)) return;
  await accountCall(session, "drop-pass", { key }).catch(() => undefined);
  dropAccountPass();
}
