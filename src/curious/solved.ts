/** Các câu đố đã giải, lưu trên máy này. Không gửi đi đâu. */
const KEY = "ban-toan-to-mo";

export function readSolved(): string[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string").slice(0, 500) : [];
  } catch {
    return [];
  }
}

export function saveSolved(ids: string[]): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    // Bộ nhớ đầy hoặc bị chặn: vẫn học bình thường, chỉ không nhớ được.
  }
}
