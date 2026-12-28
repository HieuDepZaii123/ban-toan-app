/**
 * Danh sách người nhận cho công cụ gửi thư: chỉ người đã đồng ý, đã xác nhận email và chưa hủy, mỗi dòng kèm link hủy riêng.
 * Dùng qua `npm run news:export` và `npm run news:remove` (scripts/newsletter.ts).
 */
import { ensureSchema } from "../db/schema.ts";
import { num, type SqlClient } from "../db/sql.ts";

export type Subscriber = { email: string; role: string; source: string; consentVersion: string; consentedAt: number; confirmedAt: number; unsubscribeUrl: string };

export function unsubscribeUrl(base: string, token: string): string {
  const url = new URL("/huy-nhan-tin", base);
  url.searchParams.set("t", token);
  return url.toString();
}

export async function activeSubscribers(client: SqlClient, base: string): Promise<Subscriber[]> {
  await ensureSchema(client);
  const rows = (await client.query<{ email: string; role: string; source: string; consent_version: string; consented_at: unknown; confirmed_at: unknown; unsubscribe_token: string }>(
    `SELECT email, role, source, consent_version, consented_at, confirmed_at, unsubscribe_token
       FROM newsletter_subscribers WHERE unsubscribed_at IS NULL AND confirmed_at IS NOT NULL ORDER BY consented_at, email`,
  )).rows;
  return rows.map((row) => ({
    email: row.email,
    role: row.role,
    source: row.source,
    consentVersion: row.consent_version,
    consentedAt: num(row.consented_at),
    confirmedAt: num(row.confirmed_at),
    unsubscribeUrl: unsubscribeUrl(base, row.unsubscribe_token),
  }));
}

function cell(value: string): string {
  // Ngăn bảng tính hiểu ô là công thức, rồi bọc ngoặc kép kiểu CSV.
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function subscribersCsv(list: readonly Subscriber[]): string {
  const head = ["email", "role", "source", "consent_version", "consented_at", "confirmed_at", "unsubscribe_url"];
  const lines = list.map((row) => [row.email, row.role, row.source, row.consentVersion, new Date(row.consentedAt).toISOString(), new Date(row.confirmedAt).toISOString(), row.unsubscribeUrl].map(cell).join(","));
  return [head.join(","), ...lines].join("\n") + "\n";
}

/** Xóa hẳn một email khi người đó yêu cầu xóa dữ liệu. Trả về true nếu có dòng bị xóa. */
export async function removeSubscriber(client: SqlClient, email: string): Promise<boolean> {
  await ensureSchema(client);
  const result = await client.query("DELETE FROM newsletter_subscribers WHERE email = $1", [email.trim().toLowerCase()]);
  return result.rowCount > 0;
}
