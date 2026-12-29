/**
 * Thư viện của giáo viên trên máy này: các tài liệu đã soạn, các lần giao bài (kèm bản đủ đáp án
 * để chấm) và mã kết quả đã nhận. Chỉ dùng một khóa, không đụng bản soạn văn bản hay Lớp học.
 */
import { decodeResult, type TeachResult } from "./codec.ts";
import { cleanMaterial, cleanText, type Material } from "./model.ts";

export const TEACH_KEY = "ban-toan-teach-v1";
export const attemptKey = (id: string) => `ban-toan-phieu-${id}`;

export type TeachAssignment = {
  id: string;
  materialId: string;
  title: string;
  due: string;
  reveal: boolean;
  created: number;
  /** Bản đủ đáp án lúc giao, để sửa tài liệu sau này không làm sai điểm bài đã giao. */
  snapshot: Material;
  link: string;
};

/**
 * Kết quả được lưu lại dưới dạng chính mã BP-… học sinh gửi, nên đọc lại luôn đi qua cùng một lối
 * kiểm tra như khi dán.
 */
export type StoredResult = TeachResult & { code: string };

export type Library = { materials: Material[]; assignments: TeachAssignment[]; results: Record<string, StoredResult[]> };

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type Known = { bank: (id: string) => boolean; lib: (id: string) => boolean };

export const emptyLibrary = (): Library => ({ materials: [], assignments: [], results: {} });

export function parseLibrary(raw: string | null, known: Known): Library {
  try {
    const data = JSON.parse(raw ?? "null") as Partial<Library> | null;
    if (!data || typeof data !== "object") return emptyLibrary();
    const materials = (Array.isArray(data.materials) ? data.materials : [])
      .map((item) => cleanMaterial(item, known.bank, known.lib))
      .filter((item): item is Material => item !== null);
    const assignments = (Array.isArray(data.assignments) ? data.assignments : []).flatMap((item): TeachAssignment[] => {
      if (!item || typeof item !== "object" || typeof item.id !== "string" || !/^[A-Z0-9]{6}$/.test(item.id)) return [];
      const snapshot = cleanMaterial(item.snapshot, known.bank, known.lib);
      if (!snapshot) return [];
      return [{
        id: item.id,
        materialId: typeof item.materialId === "string" ? item.materialId : snapshot.id,
        title: cleanText(item.title, 120) || snapshot.title,
        due: typeof item.due === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.due) ? item.due : "",
        reveal: item.reveal === true,
        created: typeof item.created === "number" ? item.created : 0,
        snapshot,
        link: typeof item.link === "string" && item.link.length < 2_000_000 ? item.link : "",
      }];
    });
    const results: Record<string, StoredResult[]> = {};
    const rawResults = data.results && typeof data.results === "object" ? data.results : {};
    for (const assignment of assignments) {
      const listed = (rawResults as Record<string, unknown>)[assignment.id];
      if (!Array.isArray(listed)) continue;
      results[assignment.id] = listed.flatMap((entry: unknown) => {
        const code = entry && typeof entry === "object" ? (entry as { code?: unknown }).code : undefined;
        const decoded = typeof code === "string" ? decodeResult(code, assignment.id, assignment.snapshot) : "format";
        return typeof decoded === "string" || typeof code !== "string" ? [] : [{ ...decoded, code }];
      });
    }
    return { materials, assignments, results };
  } catch {
    return emptyLibrary();
  }
}

export function serializeLibrary(library: Library): string {
  return JSON.stringify({
    materials: library.materials,
    assignments: library.assignments,
    results: Object.fromEntries(Object.entries(library.results).map(([id, list]) => [id, list.map((item) => ({ code: item.code }))])),
  });
}

export function loadLibrary(known: Known, store: Store = localStorage): Library {
  try {
    return parseLibrary(store.getItem(TEACH_KEY), known);
  } catch {
    return emptyLibrary();
  }
}

/** False khi máy không lưu được, thường vì đầy bộ nhớ (ảnh lớn). */
export function saveLibrary(library: Library, store: Store = localStorage): boolean {
  try {
    store.setItem(TEACH_KEY, serializeLibrary(library));
    return true;
  } catch {
    return false;
  }
}

export function upsertMaterial(library: Library, material: Material): Library {
  const others = library.materials.filter((item) => item.id !== material.id);
  return { ...library, materials: [material, ...others] };
}

export function removeMaterial(library: Library, id: string): Library {
  return { ...library, materials: library.materials.filter((item) => item.id !== id) };
}

/**
 * Thêm các kết quả mới. Cùng một tên nộp lại thì giữ bài nộp sau cùng. Trả về số bài thêm và số bài
 * thay.
 */
export function mergeResults(current: readonly StoredResult[], incoming: readonly StoredResult[]) {
  const byName = new Map(current.map((item) => [item.name.toLocaleLowerCase("vi"), item]));
  let added = 0;
  let replaced = 0;
  for (const item of incoming) {
    const key = item.name.toLocaleLowerCase("vi");
    const old = byName.get(key);
    if (!old) added += 1;
    else if (old.code !== item.code && item.at >= old.at) replaced += 1;
    else continue;
    byName.set(key, item);
  }
  return { list: [...byName.values()], added, replaced };
}

export type Attempt = { name: string; responses: Record<number, unknown>; startedAt: number; code?: string; seconds?: number };

export function loadAttempt(id: string, store: Store = localStorage): Attempt | null {
  try {
    const raw = JSON.parse(store.getItem(attemptKey(id)) ?? "null") as Attempt | null;
    if (!raw || typeof raw !== "object" || typeof raw.name !== "string" || typeof raw.startedAt !== "number") return null;
    return { name: raw.name, responses: raw.responses && typeof raw.responses === "object" ? raw.responses : {}, startedAt: raw.startedAt, code: typeof raw.code === "string" ? raw.code : undefined, seconds: typeof raw.seconds === "number" ? raw.seconds : undefined };
  } catch {
    return null;
  }
}

export function saveAttempt(id: string, attempt: Attempt, store: Store = localStorage): void {
  try {
    store.setItem(attemptKey(id), JSON.stringify(attempt));
  } catch {
    /* máy đầy: bài làm vẫn còn trên màn hình */
  }
}

export function clearAttempt(id: string, store: Store = localStorage): void {
  try {
    store.removeItem(attemptKey(id));
  } catch {
    /* đã trống */
  }
}
