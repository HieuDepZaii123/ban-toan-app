/**
 * Đăng ký nhận tin qua email (POST /api/newsletter, chạy chung hàm /api/chat qua ?do=newsletter).
 *
 * - Chỉ ghi khi người dùng tự đánh dấu ô đồng ý (`consent: true`). Máy chủ lưu email, vai trò,
 *   trang đăng ký, thời điểm đồng ý và phiên bản lời đồng ý, để danh sách gửi thư chỉ gồm người đã đồng ý.
 * - Không nhận học sinh dưới 18 tuổi (xem NEWS_ROLES).
 * - Mỗi email có một mã hủy ngẫu nhiên; `{ action: "unsubscribe", token }` ghi thời điểm hủy.
 * - Câu trả lời không cho biết một email đã có trong danh sách hay chưa.
 * Bản này không gửi thư nào. Việc gửi do chủ app làm bằng công cụ riêng, từ danh sách xuất bằng `npm run news:export`.
 */
import { createHash, randomBytes } from "node:crypto";
import { NEWS_CONSENT_VERSION, NEWS_ROLES, NEWS_SOURCE, type NewsRole } from "../../src/lib/newsletterText.ts";
import { pgQuota, type Quota } from "../chat/limit.ts";
import { ensureSchema } from "../db/schema.ts";
import { sharedClient, type SqlClient } from "../db/sql.ts";
import { nodeHandler } from "../http/bridge.ts";

export const NEWS_MAX_BYTES = 4 * 1024;
/** Mỗi địa chỉ mạng được tối đa 10 lượt mỗi giờ, để không ai đăng ký hàng loạt email của người khác. */
export const NEWS_LIMIT = { windowMs: 3_600_000, max: 10 };

export type NewsDeps = {
  /** null khi chưa cấu hình Postgres: trả 503, không lưu ở đâu khác. */
  db: SqlClient | null;
  quota?: Quota | null;
  now?: () => number;
  token?: () => string;
};

const EMAIL = /^[^\s@<>()",;:\\[\]]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
const TOKEN = /^[A-Za-z0-9_-]{43}$/;

function json(status: number, body: Record<string, unknown>, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
}

/** Chỉ nhận request từ chính trang Bàn Toán (giống sameSiteRequest bên thanh toán). */
function sameSite(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return false;
  const origin = request.headers.get("origin");
  return origin === null || origin === new URL(request.url).origin;
}

function clientKey(request: Request): string {
  const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()
    || request.headers.get("x-real-ip")?.trim()
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "local";
  return "news:" + createHash("sha256").update(ip).digest("hex").slice(0, 32);
}

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return null;
  return email;
}

export function newToken(): string {
  return randomBytes(32).toString("base64url");
}

function isRole(value: unknown): value is NewsRole {
  return typeof value === "string" && (NEWS_ROLES as readonly string[]).includes(value);
}

export async function handleNewsletter(request: Request, deps: NewsDeps): Promise<Response> {
  if (request.method !== "POST") return json(405, { error: "method" }, { allow: "POST" });
  if (!sameSite(request)) return json(403, { error: "origin" });
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("shape");
    body = parsed as Record<string, unknown>;
  } catch {
    return json(400, { error: "body", message: "Không đọc được dữ liệu gửi lên." });
  }

  if (body.action === "unsubscribe") {
    const token = typeof body.token === "string" ? body.token : "";
    if (!TOKEN.test(token)) return json(400, { error: "token", message: "Đường link hủy nhận tin không đúng." });
    if (!deps.db) return json(503, { error: "unavailable", message: "Chưa hủy được lúc này. Hãy thử lại sau." });
    const now = (deps.now ?? Date.now)();
    await ensureSchema(deps.db);
    const result = await deps.db.query(
      "UPDATE newsletter_subscribers SET unsubscribed_at = COALESCE(unsubscribed_at, $2) WHERE unsubscribe_token = $1",
      [token, now],
    );
    if (result.rowCount === 0) return json(404, { error: "not_found", message: "Không tìm thấy đăng ký với đường link này." });
    return json(200, { status: "unsubscribed" });
  }

  if (body.action !== "subscribe") return json(400, { error: "action", message: "Yêu cầu không đúng." });
  const email = normalizeEmail(body.email);
  if (!email) return json(400, { error: "email", message: "Email chưa đúng." });
  if (!isRole(body.role)) return json(400, { error: "role", message: "Hãy chọn bạn là ai." });
  if (body.consent !== true) return json(400, { error: "consent", message: "Hãy đánh dấu ô đồng ý nếu bạn muốn nhận tin." });
  const source = typeof body.source === "string" && NEWS_SOURCE.test(body.source) ? body.source : "web";
  if (!deps.db) return json(503, { error: "unavailable", message: "Chưa đăng ký được lúc này. Hãy thử lại sau." });

  const now = (deps.now ?? Date.now)();
  if (deps.quota) {
    const claim = await deps.quota.claim([{ key: clientKey(request), ...NEWS_LIMIT }], now);
    if (!claim.ok) return json(429, { error: "limit", message: "Bạn đã gửi nhiều lần. Hãy thử lại sau một giờ." });
  }
  await ensureSchema(deps.db);
  // Đăng ký lại sau khi đã hủy là một lần đồng ý mới: cập nhật thời điểm và bỏ dấu hủy. Mã hủy giữ nguyên.
  await deps.db.query(
    `INSERT INTO newsletter_subscribers
       (email, role, source, consent_version, consented_at, unsubscribe_token, unsubscribed_at, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, NULL, $5)
     ON CONFLICT (email) DO UPDATE SET
       role = EXCLUDED.role, source = EXCLUDED.source, consent_version = EXCLUDED.consent_version,
       consented_at = EXCLUDED.consented_at, unsubscribed_at = NULL`,
    [email, body.role, source, NEWS_CONSENT_VERSION, now, (deps.token ?? newToken)()],
  );
  return json(200, { status: "subscribed" });
}

export function newsletterDeps(source: NodeJS.ProcessEnv = process.env): NewsDeps {
  const url = source.DATABASE_URL?.trim() || source.POSTGRES_URL?.trim() || "";
  if (!url) return { db: null };
  const db = sharedClient(url);
  return { db, quota: pgQuota(db) };
}

export function isNewsletter(url: URL): boolean {
  return url.pathname === "/api/newsletter"
    || (url.pathname === "/api/chat" && url.searchParams.get("do") === "newsletter");
}

export const adaptNewsletter = nodeHandler(
  (request) => handleNewsletter(request, newsletterDeps()),
  { name: "news", maxBytes: NEWS_MAX_BYTES },
);
