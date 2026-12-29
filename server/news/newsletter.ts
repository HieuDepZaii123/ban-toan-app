/**
 * Đăng ký nhận tin qua email (POST /api/newsletter, chạy chung hàm /api/chat qua ?do=newsletter).
 *
 * - Chỉ ghi khi người dùng tự đánh dấu ô đồng ý (`consent: true`). Máy chủ lưu email, vai trò,
 *   trang đăng ký, thời điểm đồng ý và phiên bản lời đồng ý, để danh sách gửi thư chỉ gồm người đã đồng ý.
 * - Không nhận học sinh dưới 18 tuổi (xem NEWS_ROLES).
 * - Mỗi email có một mã hủy ngẫu nhiên; `{ action: "unsubscribe", token }` ghi thời điểm hủy.
 * - Câu trả lời không cho biết một email đã có trong danh sách hay chưa.
 * - Khi đã cấu hình dịch vụ gửi thư (server/news/mailer.ts), lượt đăng ký mới nhận một thư xác nhận.
 *   Chỉ sau khi người nhận bấm Xác nhận (`{ action: "confirm", token }`) mới có thư chào theo vai trò,
 *   và chỉ người đã xác nhận mới vào danh sách `npm run news:export`.
 */
import { createHash, randomBytes } from "node:crypto";
import { NEWS_CONSENT_VERSION, NEWS_ROLES, NEWS_SOURCE, type NewsRole } from "../../src/lib/newsletterText.ts";
import { pgQuota, type Quota } from "../chat/limit.ts";
import { ensureSchema } from "../db/schema.ts";
import { sharedClient, type SqlClient } from "../db/sql.ts";
import { nodeHandler } from "../http/bridge.ts";
import { confirmMail, welcomeMail } from "./emails.ts";
import { mailerFrom, type Mailer } from "./mailer.ts";

export const NEWS_MAX_BYTES = 4 * 1024;
/** Mỗi địa chỉ mạng được tối đa 10 lượt mỗi giờ, để không ai đăng ký hàng loạt email của người khác. */
export const NEWS_LIMIT = { windowMs: 3_600_000, max: 10 };

export type NewsDeps = {
  /** null khi chưa cấu hình Postgres: trả 503, không lưu ở đâu khác. */
  db: SqlClient | null;
  quota?: Quota | null;
  now?: () => number;
  token?: () => string;
  /** null hoặc thiếu: không gửi thư nào. */
  mailer?: Mailer | null;
  /** Tên, điện thoại, email, địa chỉ, website của người gửi (NEWS_SENDER_INFO). Thiếu thì không gửi thư chào. */
  senderInfo?: string;
  /** Địa chỉ trang dùng trong link của thư (NEWS_SITE); mặc định là địa chỉ của request. */
  site?: string;
  log?: (line: string) => void;
};

/** Không gửi lại thư xác nhận cho cùng một email trong 24 giờ, để không ai dùng ô đăng ký làm phiền hộp thư người khác. */
export const CONFIRM_RESEND_MS = 86_400_000;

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

  if (body.action === "confirm") {
    const token = typeof body.token === "string" ? body.token : "";
    if (!TOKEN.test(token)) return json(400, { error: "token", message: "Đường link xác nhận không đúng." });
    if (!deps.db) return json(503, { error: "unavailable", message: "Chưa xác nhận được lúc này. Hãy thử lại sau." });
    const now = (deps.now ?? Date.now)();
    await ensureSchema(deps.db);
    const found = (await deps.db.query<{ email: string }>(
      "UPDATE newsletter_subscribers SET confirmed_at = COALESCE(confirmed_at, $2) WHERE confirm_token = $1 RETURNING email",
      [token, now],
    )).rows[0];
    if (!found) return json(404, { error: "not_found", message: "Không tìm thấy đăng ký với đường link này." });
    await sendWelcome(deps, siteOf(request, deps), found.email, now);
    return json(200, { status: "confirmed" });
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
  const makeToken = deps.token ?? newToken;
  // Đăng ký lại sau khi đã hủy là một lần đồng ý mới: cập nhật thời điểm và bỏ dấu hủy. Mã hủy, mã xác nhận
  // và dấu đã xác nhận giữ nguyên.
  const row = (await deps.db.query<{ confirm_token: string; confirmed_at: unknown; confirm_sent_at: unknown }>(
    `INSERT INTO newsletter_subscribers
       (email, role, source, consent_version, consented_at, unsubscribe_token, unsubscribed_at, created_at, confirm_token)
     VALUES ($1, $2, $3, $4, $5, $6, NULL, $5, $7)
     ON CONFLICT (email) DO UPDATE SET
       role = EXCLUDED.role, source = EXCLUDED.source, consent_version = EXCLUDED.consent_version,
       consented_at = EXCLUDED.consented_at, unsubscribed_at = NULL,
       confirm_token = COALESCE(newsletter_subscribers.confirm_token, EXCLUDED.confirm_token)
     RETURNING confirm_token, confirmed_at, confirm_sent_at`,
    [email, body.role, source, NEWS_CONSENT_VERSION, now, makeToken(), makeToken()],
  )).rows[0];
  const sentAt = row?.confirm_sent_at === null || row?.confirm_sent_at === undefined ? null : Number(row.confirm_sent_at);
  if (deps.mailer && row && row.confirmed_at === null && (sentAt === null || now - sentAt >= CONFIRM_RESEND_MS)) {
    try {
      await deps.mailer(confirmMail(email, siteOf(request, deps), row.confirm_token));
      await deps.db.query("UPDATE newsletter_subscribers SET confirm_sent_at = $2 WHERE email = $1", [email, now]);
    } catch {
      (deps.log ?? console.error)("[news] confirm mail failed");
    }
  }
  return json(200, { status: "subscribed" });
}

function siteOf(request: Request, deps: NewsDeps): string {
  return deps.site?.trim() || new URL(request.url).origin;
}

/**
 * Gửi thư chào đúng một lần cho người vừa xác nhận và chưa hủy. Đánh dấu trước khi gửi để hai lượt bấm
 * cùng lúc không gửi hai thư; gửi lỗi thì bỏ dấu để lần bấm sau thử lại.
 */
async function sendWelcome(deps: NewsDeps, site: string, email: string, now: number): Promise<void> {
  const senderInfo = deps.senderInfo?.trim() ?? "";
  if (!deps.mailer || !senderInfo || !deps.db) return;
  const claimed = (await deps.db.query<{ role: string; unsubscribe_token: string }>(
    `UPDATE newsletter_subscribers SET welcome_sent_at = $2
       WHERE email = $1 AND welcome_sent_at IS NULL AND unsubscribed_at IS NULL AND confirmed_at IS NOT NULL
       RETURNING role, unsubscribe_token`,
    [email, now],
  )).rows[0];
  if (!claimed || !isRole(claimed.role)) return;
  try {
    await deps.mailer(welcomeMail(email, claimed.role, site, claimed.unsubscribe_token, senderInfo));
  } catch {
    (deps.log ?? console.error)("[news] welcome mail failed");
    await deps.db.query("UPDATE newsletter_subscribers SET welcome_sent_at = NULL WHERE email = $1", [email]);
  }
}

export function newsletterDeps(source: NodeJS.ProcessEnv = process.env): NewsDeps {
  const url = source.DATABASE_URL?.trim() || source.POSTGRES_URL?.trim() || "";
  if (!url) return { db: null };
  const db = sharedClient(url);
  return {
    db,
    quota: pgQuota(db),
    mailer: mailerFrom(source),
    senderInfo: source.NEWS_SENDER_INFO?.trim() ?? "",
    site: source.NEWS_SITE?.trim() ?? "",
  };
}

export function isNewsletter(url: URL): boolean {
  return url.pathname === "/api/newsletter"
    || (url.pathname === "/api/chat" && url.searchParams.get("do") === "newsletter");
}

export const adaptNewsletter = nodeHandler(
  (request) => handleNewsletter(request, newsletterDeps()),
  { name: "news", maxBytes: NEWS_MAX_BYTES },
);
