/**
 * Gửi thư qua Resend (https://resend.com/docs/api-reference/emails/send-email).
 * Cần RESEND_API_KEY và NEWS_FROM (ví dụ "Bàn Toán <tin@ten-mien-cua-ban>", địa chỉ đã xác minh ở Resend).
 * Thiếu một trong hai thì không gửi thư nào; ô đăng ký vẫn lưu người đăng ký như trước.
 */
export type Mail = { to: string; subject: string; text: string; headers?: Record<string, string> };
export type Mailer = (mail: Mail) => Promise<void>;

export function resendMailer(apiKey: string, from: string, fetchImpl: typeof fetch = fetch): Mailer {
  return async (mail) => {
    const response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to: [mail.to], subject: mail.subject, text: mail.text, headers: mail.headers ?? {} }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`mail provider answered ${response.status}`);
  };
}

export function mailerFrom(source: NodeJS.ProcessEnv): Mailer | null {
  const key = source.RESEND_API_KEY?.trim() ?? "";
  const from = source.NEWS_FROM?.trim() ?? "";
  return key && from ? resendMailer(key, from) : null;
}
