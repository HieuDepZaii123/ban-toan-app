import type { ExampleBoard } from "./theoremExamples.ts";

/** Hình gửi từ công cụ "Từ đề bài" sang bảng dựng hình, đọc một lần rồi xóa. */
const KEY = "ban-toan:de-bai-sang-bang";

export function sendBoard(board: ExampleBoard) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(board));
    return true;
  } catch {
    return false;
  }
}

export function takeBoard(): ExampleBoard | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if (!raw) return null;
    const board = JSON.parse(raw) as ExampleBoard;
    const ok =
      Array.isArray(board.points) &&
      Array.isArray(board.links) &&
      Array.isArray(board.segs) &&
      Array.isArray(board.circles) &&
      board.points.every((p) => typeof p.name === "string" && Number.isFinite(p.x) && Number.isFinite(p.y)) &&
      [...board.segs, ...board.circles].every((r) => board.points[r.a] && board.points[r.b]);
    return ok ? board : null;
  } catch {
    return null;
  }
}
