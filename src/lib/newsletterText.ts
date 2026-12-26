/**
 * Lời đồng ý nhận tin qua email. Máy chủ lưu NEWS_CONSENT_VERSION cùng mỗi lượt đăng ký,
 * nên khi đổi chữ trong NEWS_CONSENT phải đổi cả phiên bản.
 */
export const NEWS_CONSENT_VERSION = "2026-12-26";

export const NEWS_CONSENT = {
  vi: "Tôi đồng ý nhận email giới thiệu và quảng cáo của Bàn Toán (bài học, tính năng mới, ưu đãi Premium) tới địa chỉ này. Tôi có thể hủy bất cứ lúc nào bằng link ở cuối mỗi thư.",
  en: "I agree to receive Bàn Toán's promotional emails (lessons, new features, Premium offers) at this address. I can unsubscribe at any time with the link at the end of every email.",
} as const;

/**
 * Ai được đăng ký. Không có lựa chọn cho học sinh dưới 18 tuổi: các em nhờ bố mẹ đăng ký bằng email của bố mẹ,
 * để Bàn Toán không thu email của trẻ em khi chưa có sự đồng ý của cha mẹ.
 */
export const NEWS_ROLES = ["parent", "teacher", "adult"] as const;
export type NewsRole = (typeof NEWS_ROLES)[number];

export const NEWS_ROLE_LABELS: Record<NewsRole, { vi: string; en: string }> = {
  parent: { vi: "Phụ huynh", en: "Parent" },
  teacher: { vi: "Giáo viên", en: "Teacher" },
  adult: { vi: "Học sinh, sinh viên từ 18 tuổi", en: "Student aged 18 or over" },
};

/** Trang đặt ô đăng ký; lưu cùng lượt đăng ký để biết người nhận đến từ đâu. */
export const NEWS_SOURCE = /^[a-z0-9-]{1,40}$/;

/** Mã hủy nằm ở `?t=` trong link cuối mỗi thư (43 ký tự base64url). */
export function tokenFrom(search: string): string {
  const token = new URLSearchParams(search).get("t") ?? "";
  return /^[A-Za-z0-9_-]{43}$/.test(token) ? token : "";
}
