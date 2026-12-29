/**
 * Dung lượng tải lần đầu, tính bằng MB (kích thước tệp gốc, trước khi nén khi truyền).
 * scripts/pylibs-pyodide.test.ts đo lại từ đúng các tệp Pyodide dùng và báo lỗi nếu lệch nhiều.
 */
import type { PyLibId } from "./pyLibIndex.ts";

/** Lõi Python: pyodide.asm.wasm, pyodide.asm.js, python_stdlib.zip và tệp khóa gói. */
export const CORE_MB = 12;
/** Phần tải thêm cho từng thư viện, gồm cả các gói phụ thuộc. */
export const LIBRARY_MB: Record<PyLibId, number> = {
  math: 0,
  numpy: 3,
  sympy: 7,
  pandas: 15,
  matplotlib: 16,
  scipy: 20,
};
