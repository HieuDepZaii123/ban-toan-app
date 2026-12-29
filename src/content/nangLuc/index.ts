import type { ThinkKind } from "../think/types.ts";
import { abstractItems, generalItems } from "./abstractGeneral.ts";
import { COMPETENCIES, HUB_TITLE } from "./catalog.ts";
import { counterItems, proofItems } from "./counterProof.ts";
import { criticalItems, logicItems } from "./logicCritical.ts";
import { compareItems, modelItems } from "./modelCompare.ts";
import type { Band, Competency, CompetencyId, Item } from "./types.ts";

export { COMPETENCIES, HUB_TITLE };
export { BANDS, BAND_GRADES, BAND_LABEL, type Band, type Bi, type Competency, type CompetencyId, type Item, type Named } from "./types.ts";

export const NANG_LUC_ITEMS: Item[] = [
  ...logicItems,
  ...criticalItems,
  ...abstractItems,
  ...generalItems,
  ...counterItems,
  ...proofItems,
  ...modelItems,
  ...compareItems,
];

export const competencyById: Record<string, Competency> = Object.fromEntries(COMPETENCIES.map((c) => [c.id, c]));

export function itemsFor(id: CompetencyId, band?: Band): Item[] {
  return NANG_LUC_ITEMS.filter((item) => item.competency === id && (!band || item.band === band));
}

/**
 * Các loại bài sẵn có trong kho Tư duy và sáng tạo (src/content/think) luyện năng lực nào.
 * Dùng để gợi ý thêm bài ở trang từng năng lực.
 */
export const THINK_KIND_COMPETENCY: Record<ThinkKind, CompetencyId> = {
  puzzle: "logic",
  error: "phan-bien",
  counter: "phan-vi-du",
  design: "truu-tuong",
  multi: "so-sanh",
  estimate: "mo-hinh",
};

/** Nhãn năng lực cho từng bài, để bản đồ kiến thức gắn được: mã "nl:<id>". */
export function competencyTags(): { item: string; competency: CompetencyId; band: Band; grade: number }[] {
  return NANG_LUC_ITEMS.map((item) => ({ item: `nl:${item.id}`, competency: item.competency, band: item.band, grade: item.grade }));
}

export function collectNangLucChecks(): { where: string; expr: string; expect: string }[] {
  const rows: { where: string; expr: string; expect: string }[] = [];
  for (const c of COMPETENCIES) c.example.checks.forEach((check, k) => rows.push({ where: `năng lực ${c.id} ví dụ#${k}`, ...check }));
  for (const item of NANG_LUC_ITEMS) item.checks.forEach((check, k) => rows.push({ where: `năng lực ${item.id}#${k}`, ...check }));
  return rows;
}
