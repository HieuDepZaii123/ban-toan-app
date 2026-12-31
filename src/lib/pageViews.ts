/**
 * Đếm lượt xem trang bằng Vercel Web Analytics (không dùng cookie). Chỉ chạy trên bản production.
 *
 * Tôn trọng cùng một công tắc với số đếm lượt dùng ẩn danh (src/lib/usage.ts): người dùng tắt ở trang
 * Chính sách, hoặc trình duyệt bật Do Not Track / Global Privacy Control, thì không gửi gì.
 * Phần sau dấu ? và # của đường dẫn bị bỏ trước khi gửi, để không lộ mã đơn, mã gói hay từ khóa tìm kiếm.
 */
import { inject, type BeforeSendEvent } from "@vercel/analytics";
import { usageOff } from "./usage.ts";

export function pageViewEvent(event: BeforeSendEvent): BeforeSendEvent | null {
  if (usageOff()) return null;
  return { ...event, url: event.url.replace(/[?#][\s\S]*$/, "") };
}

export function startPageViews(): void {
  if (!import.meta.env.PROD) return;
  inject({ mode: "production", beforeSend: pageViewEvent });
}
