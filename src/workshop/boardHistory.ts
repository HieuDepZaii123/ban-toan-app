import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Lịch sử hoàn tác cho một bảng dựng hình. Mỗi lần trạng thái đổi thì lưu bản trước đó.
 * Những thay đổi liên tiếp sát nhau chỉ của điểm, như khi kéo một điểm, gộp thành một bước.
 */
export type HistoryState = Record<string, unknown>;

export type BoardHistory = { canUndo: boolean; canRedo: boolean; undo: () => void; redo: () => void };

const LIMIT = 100;

function sameParts(a: HistoryState, b: HistoryState): boolean {
  return Object.keys(a).every((key) => a[key] === b[key]);
}

function onlyChanged(a: HistoryState, b: HistoryState, key: string): boolean {
  return Object.keys(a).every((name) => name === key || a[name] === b[name]);
}

export function useBoardHistory<T extends HistoryState>(state: T, restore: (state: T) => void, options: { mergeKey?: keyof T & string; mergeMs?: number; now?: () => number } = {}): BoardHistory {
  const { mergeKey, mergeMs = 400, now = Date.now } = options;
  const past = useRef<T[]>([]);
  const future = useRef<T[]>([]);
  const last = useRef(state);
  const lastAt = useRef(0);
  const restoring = useRef(false);
  const [, bump] = useState(0);

  useEffect(() => {
    const before = last.current;
    if (sameParts(before, state)) return;
    last.current = state;
    if (restoring.current) {
      restoring.current = false;
      return;
    }
    const at = now();
    const merge = mergeKey !== undefined && past.current.length > 0 && at - lastAt.current < mergeMs && onlyChanged(before, state, mergeKey)
      && onlyChanged(past.current[past.current.length - 1]!, before, mergeKey);
    lastAt.current = at;
    if (!merge) {
      past.current.push(before);
      if (past.current.length > LIMIT) past.current.shift();
    }
    future.current = [];
    bump((n) => n + 1);
  });

  const undo = useCallback(() => {
    const previous = past.current.pop();
    if (!previous) return;
    future.current.push(last.current);
    restoring.current = true;
    lastAt.current = 0;
    restore(previous);
    bump((n) => n + 1);
  }, [restore]);

  const redo = useCallback(() => {
    const next = future.current.pop();
    if (!next) return;
    past.current.push(last.current);
    restoring.current = true;
    lastAt.current = 0;
    restore(next);
    bump((n) => n + 1);
  }, [restore]);

  return { canUndo: past.current.length > 0, canRedo: future.current.length > 0, undo, redo };
}

/** Ctrl hoặc Cmd + Z để hoàn tác, thêm Shift hoặc dùng Y để làm lại, trừ khi đang gõ trong ô nhập. */
export function useUndoKeys(undo: () => void, redo: () => void) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      const key = event.key.toLowerCase();
      if (key === "z" && !event.shiftKey) { event.preventDefault(); undo(); }
      else if ((key === "z" && event.shiftKey) || key === "y") { event.preventDefault(); redo(); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo]);
}

/** Lưu bảng vẽ thành ảnh PNG nền trắng để dán vào bài làm hay tài liệu. */
export function downloadCanvasPng(source: HTMLCanvasElement, fileName: string): boolean {
  const copy = document.createElement("canvas");
  copy.width = source.width;
  copy.height = source.height;
  const ctx = copy.getContext("2d");
  if (!ctx) return false;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, copy.width, copy.height);
  ctx.drawImage(source, 0, 0);
  const link = document.createElement("a");
  link.download = fileName;
  link.href = copy.toDataURL("image/png");
  link.click();
  return true;
}
