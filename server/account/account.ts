/**
 * Tài khoản và quyền theo gói.
 *
 * Đăng nhập do Supabase Auth làm (email một lần, src/account/auth.ts). Trình duyệt gửi access token của
 * Supabase; máy chủ hỏi lại Supabase xem token thuộc ai rồi mới đọc ghi bảng account_profiles và
 * entitlements. Mã gói cũ (đơn email + mã bt_…) vẫn chạy như trước; người mua gắn được mã đó vào tài khoản.
 *
 * Lưu ít nhất có thể: vai trò tự chọn. Không tên, không ngày sinh, không điểm.
 */
import { randomBytes } from "node:crypto";
import type { SqlClient } from "../db/sql.ts";
import { num, numOrNull } from "../db/sql.ts";
import { ensureSchema } from "../db/schema.ts";
import type { PayStore } from "../pay/store.ts";
import { licenseHash } from "../pay/store.ts";
import { isAccountPass } from "../../src/premium/accountPass.ts";
import type { TierId } from "../../src/premium/tiers.ts";
import { activeEntitlements, bestEntitlement, dropPass, issuePass, ownsPass, type Entitlement } from "./passes.ts";
import { isTrialKey } from "../../src/premium/trialKey.ts";
import { forgetTrialUser, linkTrial, trialLinkedTo } from "../trial/trial.ts";

export const ACCOUNT_MAX_BYTES = 4 * 1024;
const DAY = 86_400_000;

export type AuthUser = { id: string; email: string | null };

export type AccountEnv = {
  now: () => number;
  /** Public URL and anon key of the Supabase project, handed to the browser for sign-in. */
  supabaseUrl: string;
  supabaseAnonKey: string;
  /** Đọc người dùng từ access token. Production hỏi Supabase /auth/v1/user; test thay bằng hàm giả. */
  verify: (token: string) => Promise<AuthUser | null>;
  store: () => PayStore;
};

const ROLES = ["student", "parent", "teacher"] as const;
type Role = (typeof ROLES)[number];

function json(status: number, body: unknown): Response {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

/** Hỏi Supabase token này của ai. Token hết hạn, sai hay bị thu hồi thì null. */
export function supabaseVerifier(url: string, anonKey: string, fetchImpl: typeof fetch = fetch) {
  return async (token: string): Promise<AuthUser | null> => {
    if (!url || !anonKey) return null;
    try {
      const res = await fetchImpl(`${url.replace(/\/$/, "")}/auth/v1/user`, {
        headers: { apikey: anonKey, authorization: `Bearer ${token}` },
        redirect: "error",
      });
      if (!res.ok) return null;
      const body = (await res.json()) as { id?: unknown; email?: unknown };
      if (typeof body.id !== "string" || !/^[0-9a-f-]{36}$/i.test(body.id)) return null;
      return { id: body.id, email: typeof body.email === "string" ? body.email : null };
    } catch {
      return null;
    }
  };
}

export function bestTier(list: Entitlement[]): TierId | null {
  return bestEntitlement(list)?.tier ?? null;
}

export function accountApi(db: SqlClient, env: AccountEnv) {
  async function user(request: Request): Promise<AuthUser | null> {
    const token = request.headers.get("authorization")?.match(/^Bearer\s+([A-Za-z0-9._-]{20,4096})$/)?.[1];
    return token ? env.verify(token) : null;
  }

  function sameSite(request: Request): boolean {
    const site = request.headers.get("sec-fetch-site");
    return !site || site === "same-origin" || site === "none";
  }

  async function profile(userId: string): Promise<{ role: Role } | null> {
    const row = await db.query<{ role: string }>("SELECT role FROM account_profiles WHERE user_id = $1", [userId]);
    const role = row.rows[0]?.role;
    return role ? { role: (ROLES as readonly string[]).includes(role) ? (role as Role) : "student" } : null;
  }

  async function me(found: AuthUser): Promise<Response> {
    await ensureSchema(db);
    const now = env.now();
    const list = await activeEntitlements(db, found.id, now);
    return json(200, {
      signedIn: true,
      email: found.email,
      profile: await profile(found.id),
      tier: bestTier(list),
      entitlements: list,
    });
  }

  async function setRole(found: AuthUser, body: Record<string, unknown>): Promise<Response> {
    const role = typeof body.role === "string" && (ROLES as readonly string[]).includes(body.role) ? (body.role as Role) : null;
    if (!role) return json(400, { error: "role" });
    await ensureSchema(db);
    const now = env.now();
    await db.query(
      `INSERT INTO account_profiles (user_id, role, created_at, updated_at) VALUES ($1, $2, $3, $3)
       ON CONFLICT (user_id) DO UPDATE SET role = EXCLUDED.role, updated_at = EXCLUDED.updated_at`,
      [found.id, role, now],
    );
    return me(found);
  }

  /** Gắn mã gói đã trả tiền vào tài khoản. Một đơn chỉ gắn được vào một tài khoản. */
  async function linkKey(found: AuthUser, body: Record<string, unknown>): Promise<Response> {
    const key = typeof body.key === "string" ? body.key.trim() : "";
    if (!/^bt_[A-Za-z0-9_-]{16,128}$/.test(key)) return json(400, { error: "key" });
    if (isTrialKey(key)) {
      const linked = await linkTrial(db, found.id, key);
      if (linked.ok) return me(found);
      if (linked.error === "used") return json(409, { error: "trial_used", message: "Tài khoản này đã dùng thử rồi. / This account has already had a trial." });
      if (linked.error === "linked_elsewhere") return json(409, { error: "linked_elsewhere", message: "Mã này đã gắn với một tài khoản khác. / This key is linked to another account." });
      return json(404, { error: "key" });
    }
    const order = await env.store().getByLicense(licenseHash(key));
    if (!order || order.status !== "paid" || order.paidAt === null) return json(404, { error: "key" });
    await ensureSchema(db);
    const ends = order.paidAt + (order.plan === "year" ? 365 : 30) * DAY;
    const inserted = await db.query(
      `INSERT INTO entitlements (user_id, tier, source, order_id, starts_at, ends_at, created_at)
       VALUES ($1, $2, 'order', $3, $4, $5, $6) ON CONFLICT (order_id) DO NOTHING`,
      [found.id, order.tier, order.orderId, order.paidAt, ends, env.now()],
    );
    if (inserted.rowCount === 0) {
      const owner = await db.query<{ user_id: string }>("SELECT user_id FROM entitlements WHERE order_id = $1", [order.orderId]);
      if (owner.rows[0]?.user_id !== found.id) return json(409, { error: "linked_elsewhere", message: "Mã này đã gắn với một tài khoản khác. / This key is linked to another account." });
    }
    return me(found);
  }

  /** Mã trên máy này (mã gói hoặc mã thiết bị) có thuộc tài khoản đang đăng nhập không, và là gói nào. */
  async function checkKey(found: AuthUser, body: Record<string, unknown>): Promise<Response> {
    const key = typeof body.key === "string" ? body.key.trim() : "";
    if (isAccountPass(key)) return json(200, { linked: await ownsPass(db, found.id, key), tier: null });
    if (isTrialKey(key)) return json(200, await trialLinkedTo(db, found.id, key));
    const order = /^bt_[A-Za-z0-9_-]{16,128}$/.test(key) ? await env.store().getByLicense(licenseHash(key)) : null;
    if (!order) return json(200, { linked: false, tier: null });
    await ensureSchema(db);
    const row = await db.query("SELECT 1 FROM entitlements WHERE order_id = $1 AND user_id = $2", [order.orderId, found.id]);
    return json(200, { linked: row.rows.length > 0, tier: order.tier });
  }

  /** Cấp mã để máy đang đăng nhập dùng gói của tài khoản (server/account/passes.ts). */
  async function pass(found: AuthUser): Promise<Response> {
    const made = await issuePass(db, found.id, env.now());
    return made ? json(200, { key: made.key, tier: made.tier, premiumUntil: made.until }) : json(404, { error: "no_plan" });
  }

  /** Lớp của giáo viên: chỉ tài khoản có gói Teacher còn hạn mới tạo được. */
  async function createClass(found: AuthUser, body: Record<string, unknown>): Promise<Response> {
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";
    if (!name) return json(400, { error: "name" });
    await ensureSchema(db);
    const list = await activeEntitlements(db, found.id, env.now());
    if (!list.some((item) => item.tier === "teacher")) return json(403, { error: "teacher" });
    const id = `L${randomBytes(6).toString("hex")}`;
    await db.query("INSERT INTO teacher_classes (id, teacher_id, name, created_at) VALUES ($1, $2, $3, $4)", [id, found.id, name, env.now()]);
    return json(200, { id, name });
  }

  async function classes(found: AuthUser): Promise<Response> {
    await ensureSchema(db);
    const rows = await db.query<{ id: string; name: string; created_at: unknown; members: unknown }>(
      `SELECT c.id, c.name, c.created_at, (SELECT COUNT(*) FROM class_members m WHERE m.class_id = c.id) AS members
       FROM teacher_classes c WHERE c.teacher_id = $1 ORDER BY c.created_at`,
      [found.id],
    );
    return json(200, { classes: rows.rows.map((row) => ({ id: row.id, name: row.name, createdAt: num(row.created_at), members: numOrNull(row.members) ?? 0 })) });
  }

  async function joinClass(found: AuthUser, body: Record<string, unknown>): Promise<Response> {
    const id = typeof body.classId === "string" && /^L[0-9a-f]{12}$/.test(body.classId) ? body.classId : "";
    if (!id) return json(400, { error: "class" });
    await ensureSchema(db);
    const exists = await db.query("SELECT 1 FROM teacher_classes WHERE id = $1", [id]);
    if (exists.rows.length === 0) return json(404, { error: "class" });
    await db.query("INSERT INTO class_members (class_id, user_id, joined_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING", [id, found.id, env.now()]);
    return json(200, { ok: true });
  }

  /** Xóa mọi dòng của tài khoản trong các bảng app. Xóa chính tài khoản Supabase thì làm ở Supabase. */
  async function forget(found: AuthUser): Promise<Response> {
    await ensureSchema(db);
    await db.transaction(async (tx) => {
      await tx.query("DELETE FROM class_members WHERE user_id = $1", [found.id]);
      await tx.query("DELETE FROM teacher_classes WHERE teacher_id = $1", [found.id]);
      await tx.query("DELETE FROM account_profiles WHERE user_id = $1", [found.id]);
      await tx.query("DELETE FROM account_passes WHERE user_id = $1", [found.id]);
      // Quyền đã mua tách khỏi tài khoản nhưng đơn vẫn còn: mã gói vẫn dùng được.
      await tx.query("DELETE FROM entitlements WHERE user_id = $1 AND source = 'order'", [found.id]);
    });
    await forgetTrialUser(db, found.id);
    return json(200, { ok: true });
  }

  return async function handle(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const action = url.searchParams.get("action") ?? "";
    if (action === "config" && request.method === "GET") {
      // URL và khóa anon của Supabase vốn công khai (trình duyệt nào đăng nhập cũng cần).
      const ready = Boolean(env.supabaseUrl && env.supabaseAnonKey);
      return json(200, ready ? { ready, url: env.supabaseUrl, anonKey: env.supabaseAnonKey } : { ready });
    }
    if (!sameSite(request)) return json(403, { error: "origin" });
    const found = await user(request);
    if (!found) return json(401, { error: "auth", signedIn: false });
    if (request.method === "GET" && action === "") return me(found);
    if (request.method === "GET" && action === "classes") return classes(found);
    if (request.method !== "POST") return json(405, { error: "method" });
    let body: Record<string, unknown>;
    try {
      const parsed = JSON.parse(await request.text()) as unknown;
      body = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : {};
    } catch {
      return json(400, { error: "json" });
    }
    if (action === "role") return setRole(found, body);
    if (action === "link-key") return linkKey(found, body);
    if (action === "check-key") return checkKey(found, body);
    if (action === "pass") return pass(found);
    if (action === "drop-pass") {
      await dropPass(db, found.id, typeof body.key === "string" ? body.key : "");
      return json(200, { ok: true });
    }
    if (action === "class") return createClass(found, body);
    if (action === "join") return joinClass(found, body);
    if (action === "forget") return forget(found);
    return json(404, { error: "not_found" });
  };
}
