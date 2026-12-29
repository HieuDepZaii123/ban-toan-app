import { bankById, knownQuestion } from "../classroom/bank.ts";
import { simulationFor } from "../simulations/catalog.ts";
import { fmt } from "../lib/format.ts";
import type { Lang } from "../lib/math.ts";
import { scoreMaterial } from "./grade.ts";
import type { StoredResult, TeachAssignment } from "./store.ts";

/** Số viết kiểu Việt (dấu phẩy thập phân) hoặc kiểu Anh. */
export function num(lang: Lang, value: number, digits = 2): string {
  const text = fmt(value, digits);
  return lang === "vi" ? text.replace(".", ",") : text;
}

/** Câu có sẵn và mô phỏng có sẵn còn tồn tại, để bỏ mã lạ khi đọc đường dẫn hay tệp. */
export const known = { bank: knownQuestion, lib: (id: string) => !!simulationFor(id) };

export const bankAnswer = (id: string) => bankById.get(id)?.answer;

const csvCell = (value: string) => (/[",\n;]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value);

/** Bảng điểm mở được bằng Excel: tên, điểm, thang 10, thời gian và điểm từng câu. */
export function resultsCsv(item: TeachAssignment, results: readonly StoredResult[]): string {
  const sample = scoreMaterial(item.snapshot, [], bankAnswer);
  const head = ["Tên", "Điểm", "Thang 10", "Thời gian (giây)", ...sample.perItem.map((_, at) => `Câu ${at + 1}`)];
  const rows = results.map((result) => {
    const total = scoreMaterial(item.snapshot, result.responses, bankAnswer);
    return [result.name, String(total.score).replace(".", ","), String(total.ten).replace(".", ","), String(result.seconds), ...total.perItem.map((value) => String(value).replace(".", ","))];
  });
  return "\ufeff" + [head, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
}

