/** Nguồn của lần đầu vào trang (src/premium/trial.ts gửi kèm khi bắt đầu dùng thử). */
export const SOURCE_KEY = "ban-toan-nguon";

/** Nhãn nguồn hợp lệ: chữ thường, số, gạch nối, tối đa 24 ký tự (tiktok, nhom-fb, giao-vien). */
function cleanSource(value: string | null | undefined): string | null {
  const text = (value ?? "").trim().toLowerCase();
  return /^[a-z0-9-]{1,24}$/.test(text) ? text : null;
}

/**
 * Nhớ nguồn của lần đầu vào trang từ link quảng bá (?nguon=tiktok hoặc ?utm_source=tiktok), để biết kênh
 * nào đưa người tới dùng thử. Chỉ giữ trên máy này; chỉ gửi đi khi bấm Bắt đầu dùng thử.
 */
export function rememberSource(search: string): void {
  try {
    const params = new URLSearchParams(search);
    const found = cleanSource(params.get("nguon") ?? params.get("utm_source"));
    if (found && !localStorage.getItem(SOURCE_KEY)) localStorage.setItem(SOURCE_KEY, found);
  } catch {
    /* storage blocked: the trial just has no source */
  }
}

export function savedSource(): string | null {
  try {
    return cleanSource(localStorage.getItem(SOURCE_KEY));
  } catch {
    return null;
  }
}
