export const criteria = {
  conditions: { vi: "Điều kiện áp dụng", en: "Conditions and assumptions" },
  calculation: { vi: "Phép tính và đẳng thức", en: "Calculations and equalities" },
  reasoning: { vi: "Quy tắc và lập luận", en: "Rules and reasoning" },
  conclusion: { vi: "Kết luận theo yêu cầu đề", en: "Conclusion against the question" },
  modelling: { vi: "Lập mô hình từ dữ kiện", en: "Modelling the situation" },
  communication: { vi: "Diễn đạt và kí hiệu toán học", en: "Mathematical explanation and notation" },
  tools: { vi: "Dùng và đọc kết quả công cụ", en: "Using tools and interpreting their output" },
} as const;

// Classroom feedback prompts adapted from sections IV.2 and VII of the 2018 maths curriculum.
export const markingPrompts = [
  { vi: "Lập luận. Mỗi phép biến đổi có căn cứ và thỏa điều kiện áp dụng không?", en: "Reasoning. Is each transformation justified and valid under the stated conditions?" },
  { vi: "Mô hình hoá. Với bài thực tế, phương trình, bảng hoặc hình vẽ có thể hiện đúng quan hệ giữa các đại lượng không?", en: "Modelling. For an applied problem, does the equation, table or diagram capture the relationship between quantities?" },
  { vi: "Giải quyết vấn đề. Cách giải có phù hợp, phép tính có đúng và kết quả có trả lời câu hỏi của đề không?", en: "Problem solving. Does the method fit, do the calculations hold and does the result answer the question?" },
  { vi: "Giao tiếp. Người đọc có hiểu các kí hiệu, đơn vị và ý nghĩa của kết quả không?", en: "Communication. Can the reader follow the notation, units and meaning of the result?" },
  { vi: "Công cụ học toán. Khi dùng thước, máy tính hoặc phần mềm, em có chọn cách dùng và đọc kết quả phù hợp không?", en: "Tools. When using a ruler, calculator or software, is it used appropriately and is its output interpreted correctly?" },
] as const;

export type Criterion = keyof typeof criteria;

export function isCriterion(value: unknown): value is Criterion {
  return typeof value === "string" && Object.hasOwn(criteria, value);
}
