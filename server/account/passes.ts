/**
 * Mã thiết bị của tài khoản: đăng nhập ở máy nào thì máy đó nhận một mã `bt_account_…` để dùng gói đã gắn.
 * Mã đi qua đúng chỗ mã gói vẫn đi (trạng thái gói, trợ lý, chấm bài) nhưng không mang gói nào trong nó:
 * mỗi lần hỏi, máy chủ đọc lại quyền còn hạn của tài khoản. Database chỉ giữ bản băm.
 */
import { randomBytes } from "node:crypto";
import type { SqlClient } from "../db/sql.ts";
import { num, sharedClient } from "../db/sql.ts";
import { ensureSchema } from "../db/schema.ts";
import { licenseHash } from "../pay/store.ts";
import { ACCOUNT_PASS_PREFIX, isAccountPass } from "../../src/premium/accountPass.ts";
import { TIERS, tierOf, type TierId } from "../../src/premium/tiers.ts";
import { activeTrialOfUser } from "../trial/trial.ts";

/** Máy thứ 11 đăng nhập thì mã cũ nhất hết hiệu lực. Mọi máy của một gói chung một hạn mức lượt hỏi. */
export const MAX_PASSES = 10;

export type Entitlement = { tier: TierId; source: "order" | "admin" | "trial"; orderId: string | null; startsAt: number; endsAt: number };
type Held = Entitlement & { licenseHash: string | null };

/** `subject` là khóa đếm lượt: trùng với khóa của mã gói gốc, nên thêm máy không thêm lượt. */
export type AccountPlan = { tier: TierId; until: number; subject: string };

/** Quyền còn hạn, mới nhất trước. Quyền từ đơn chỉ tính khi đơn vẫn ở trạng thái đã trả: hoàn tiền là hết. */
async function held(db: SqlClient, userId: string, now: number): Promise<Held[]> {
  await ensureSchema(db);
  const rows = await db.query<{ tier: string; source: string; order_id: string | null; starts_at: unknown; ends_at: unknown; license_hash: string | null }>(
    `SELECT e.tier, e.source, e.order_id, e.starts_at, e.ends_at, o.license_hash
     FROM entitlements e LEFT JOIN orders o ON o.order_id = e.order_id
     WHERE e.user_id = $1 AND e.revoked_at IS NULL AND e.starts_at <= $2 AND e.ends_at > $2
       AND (e.source <> 'order' OR o.status = 'paid')
     ORDER BY e.ends_at DESC`,
    [userId, now],
  );
  const list: Held[] = rows.rows.flatMap((row) => {
    const tier = tierOf(row.tier);
    return tier ? [{
      tier, source: row.source === "admin" ? "admin" as const : "order" as const, orderId: row.order_id,
      startsAt: num(row.starts_at), endsAt: num(row.ends_at), licenseHash: row.license_hash,
    }] : [];
  });
  // Lượt dùng thử đã gắn vào tài khoản: đăng nhập máy khác cũng thử tiếp, chung hạn mức với mã thử gốc.
  const trial = await activeTrialOfUser(db, userId, now);
  if (trial) list.push({ tier: trial.tier, source: "trial", orderId: null, startsAt: trial.startedAt, endsAt: trial.endsAt, licenseHash: trial.keyHash });
  return list;
}

export async function activeEntitlements(db: SqlClient, userId: string, now: number): Promise<Entitlement[]> {
  return (await held(db, userId, now)).map(({ licenseHash: _hash, ...rest }) => rest);
}

/**
 * Gói cao nhất đang có: Premium, Pro, rồi Teacher (có quyền của Plus và công cụ giáo viên), rồi Plus.
 * Cùng gói thì lấy hạn xa nhất.
 */
export function bestEntitlement<T extends Entitlement>(list: T[]): T | null {
  const order = (tier: TierId) => TIERS[tier].rank + (tier === "teacher" ? 0.5 : 0);
  return [...list].sort((a, b) => order(b.tier) - order(a.tier) || b.endsAt - a.endsAt)[0] ?? null;
}

async function planOfUser(db: SqlClient, userId: string, now: number): Promise<AccountPlan | null> {
  const best = bestEntitlement(await held(db, userId, now));
  if (!best) return null;
  return { tier: best.tier, until: best.endsAt, subject: best.licenseHash?.slice(0, 32) ?? `acc-${userId}` };
}

/** Gói đứng sau một mã thiết bị, hoặc null khi mã lạ, đã bị thu hồi hay tài khoản hết gói. */
export async function planOfPass(db: SqlClient, key: string, now: number): Promise<AccountPlan | null> {
  if (!isAccountPass(key)) return null;
  await ensureSchema(db);
  const row = await db.query<{ user_id: string }>("SELECT user_id FROM account_passes WHERE pass_hash = $1", [licenseHash(key)]);
  const userId = row.rows[0]?.user_id;
  return userId ? planOfUser(db, userId, now) : null;
}

/** Như planOfPass nhưng tự mở database; không có Postgres thì không có tài khoản nên luôn null. */
export async function sharedPlanOfPass(databaseUrl: string, key: string, now: number): Promise<AccountPlan | null> {
  return databaseUrl && isAccountPass(key) ? planOfPass(sharedClient(databaseUrl), key, now) : null;
}

/** Cấp mã cho một máy. Tài khoản không có gói thì không cấp. */
export async function issuePass(db: SqlClient, userId: string, now: number): Promise<(AccountPlan & { key: string }) | null> {
  const plan = await planOfUser(db, userId, now);
  if (!plan) return null;
  const key = ACCOUNT_PASS_PREFIX + randomBytes(32).toString("base64url");
  await db.transaction(async (tx) => {
    await tx.query("INSERT INTO account_passes (pass_hash, user_id, created_at) VALUES ($1, $2, $3)", [licenseHash(key), userId, now]);
    await tx.query(
      `DELETE FROM account_passes WHERE user_id = $1 AND id NOT IN (
         SELECT id FROM account_passes WHERE user_id = $1 ORDER BY id DESC LIMIT ${MAX_PASSES})`,
      [userId],
    );
  });
  return { ...plan, key };
}

export async function ownsPass(db: SqlClient, userId: string, key: string): Promise<boolean> {
  await ensureSchema(db);
  return (await db.query("SELECT 1 FROM account_passes WHERE pass_hash = $1 AND user_id = $2", [licenseHash(key), userId])).rows.length > 0;
}

export async function dropPass(db: SqlClient, userId: string, key: string): Promise<void> {
  if (!isAccountPass(key)) return;
  await ensureSchema(db);
  await db.query("DELETE FROM account_passes WHERE pass_hash = $1 AND user_id = $2", [licenseHash(key), userId]);
}
