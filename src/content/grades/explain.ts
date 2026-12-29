import { EXPLAIN_HIGH } from "./explainHigh.ts";
import { EXPLAIN_LOW } from "./explainLow.ts";
import { EXPLAIN_LOP1_9_EXTRA } from "./explainLop1_9Extra.ts";
import { EXPLAIN_LOP12_EXTRA } from "./explainLop12Extra.ts";
import { EXPLAIN_LOP1011_EXTRA } from "./explainLop1011Extra.ts";
import { EXPLAIN_MOI } from "./explainMoi.ts";

/** Phần giải thích viết riêng cho một bài: vì sao quy tắc đúng, và một lỗi học sinh hay mắc. */
export type Explain = { why: string; pit: string };

/** Theo mã bài. Mỗi bài lớp 1 đến lớp 12 có đúng một mục; grade.test.ts kiểm tra đủ và không thừa. */
export const EXPLAIN: Record<string, Explain> = { ...EXPLAIN_LOW, ...EXPLAIN_HIGH, ...EXPLAIN_LOP12_EXTRA, ...EXPLAIN_LOP1011_EXTRA, ...EXPLAIN_LOP1_9_EXTRA, ...EXPLAIN_MOI };
