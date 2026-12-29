/** Trang Lean 4 Web chính thức (Lean FRO), đã có sẵn Mathlib. Mã đi trong phần # nên không gửi lên máy chủ khi mở trang. */
export const leanWebHref = (code: string) => "https://live.lean-lang.org/#code=" + encodeURIComponent(code);
