import type { Check, Drill } from "../dang/types.ts";

/** Một bài nâng cao: bước là cặp khẳng định và lý do, mỗi phép kiểm là cặp biểu thức SymPy và giá trị đúng. */
export function bai(
  sao: 4 | 5,
  prompt: string,
  think: string,
  answer: string,
  steps: [claim: string, why: string][],
  checks: [expr: string, expect: string][],
): Drill {
  return {
    kind: "luyen",
    sao,
    prompt,
    think,
    answer,
    steps: steps.map(([claim, why]) => ({ claim, why })),
    checks: checks.map(([expr, expect]): Check => ({ expr, expect })),
  };
}
