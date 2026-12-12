import type { SolidParams } from "../workshop/solids.ts";

import type { SolidKind } from "../workshop/solids.ts";

/** Model cho bài học sól 3D: mỗi mục khớp với grade/id bài học. */
export type LessonModel = { kind: SolidKind; params: SolidParams };

/** Đối tượng sól cho từng bài học.
 * Mỗi khóa `grade/kind` ánh xắn với 1 hình học cụ thể.
 * - Grade 5-6: hop (hộp/giúp hiểu kích thước)
 * - Grade 7-8: lang, chop (lăng trụ, chóp - hình học phức tạp)
 * - Grade 9-12: tru, non, cau (trụ, nón, cầu - cơ sở)
 * - Grade 10-12: prism (hình cơ cấu) - bắt buộc THPT
 */

/** Đối tượng sól cho từng bài học.
 * Mỗi khóa `grade/kind` ánh xắn với 1 hình học cụ thể.
 * Grade 5-6: hop (hộp/giúp hiểu kích thước)
 * Grade 7-8: lang, chop (lăng trụ, chóp - hình học phức tạp)
 * Grade 9-12: tru, non, cau (trụ, nón, cầu - cơ sở)
 * Grade 10-12: prism (hình cơ cấu) - bắt buộc THPT
 */
export const lessonSolids: Partial<Record<string, LessonModel>> = {
  // Grade 5 - Hình cơ bản
  "5/hop": { kind: "hop", params: { a: 2, b: 3, h: 4 } }, // Hộp chữ nhật nhỏ
  "5/lap-phuong": { kind: "lap", params: { a: 4, b: 4, h: 4 } }, // Lập phương (cuboide)

  // Grade 7 - Đa dạng hơn
  "7/hop-lap-phuong-7": { kind: "hop", params: { a: 4, b: 3, h: 5 } },
  "7/lang-tru-dung-7": { kind: "lang", params: { a: 3, b: 4, h: 6 } }, // Lăng trụ ba chiều

  // Grade 8 - Chóp và hình cơ cấu
  "8/chop-deu": { kind: "chop", params: { a: 6, b: 4, h: 4 } }, // Chóp đều đáy vuông

  // Grade 9 - Trụ, nón, cầu (hình cơ bản bắt buộc THPT)
  "9/tru": { kind: "tru", params: { a: 2, b: 3, h: 3 } }, // Trụ cơ bản
  "9/non-cau": { kind: "non", params: { a: 2, b: 3, h: 3 } }, // Nón cơ bản
  "9/hinh-cau-9": { kind: "cau", params: { a: 3, b: 3, h: 3 } }, // Cầu (bán kính a=h=3)

  // Grade 7 & 8 - Hình cơ cấu (prism)
  "7/prism-tam-giac": { kind: "prism", params: { a: 3, b: 4, h: 5 } }, // Hình cơ cấu tam giác
  "8/prism-tu-giac": { kind: "prism", params: { a: 5, b: 4, h: 6 } }, // Hình cơ cấu chữ nhật

  // Grade 9 - Các mẫu phân
  "9/non-day-tam-giac": { kind: "non", params: { a: 3, b: 4, h: 5 } }, // Nón đáy tam giác
  "9/non-day-tu-giac": { kind: "non", params: { a: 4, b: 5, h: 6 } }, // Nón đáy tứ diện

  // Grade 10 - Hop/chop lại với kích thước khác
  "10/hop": { kind: "hop", params: { a: 5, b: 4, h: 3 } },
  "10/chop": { kind: "chop", params: { a: 4, b: 3, h: 5 } },

  // Grade 11 - Tru, nón lớn hơn
  "11/tru": { kind: "tru", params: { a: 3, b: 4, h: 5 } },
  "11/non": { kind: "non", params: { a: 3, b: 4, h: 5 } },

  // Grade 12 - Cau, lang (hình phức tạp THPT)
  "12/cau": { kind: "cau", params: { a: 3, b: 3, h: 3 } }, // Cầu bán kính 3
  "12/lang": { kind: "lang", params: { a: 3, b: 4, h: 5 } }, // Lăng trụ tam giác
};
