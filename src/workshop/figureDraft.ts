export type Tool = "phuc-hop" | "tron-xoay";
export const draftKey = (tool: Tool) => "bt.workshop.draft.v1." + tool;
export function encode(values: number[]) {
  return values.join(",");
}
function decode(raw: string | null, count: number, steps:boolean) {
  if (!raw || raw.length > (steps ? 1024 : 640) || !/^[0-9.,]+$/.test(raw)) return null;
  const parts = raw.split(",");
  if ((steps ? parts.length < count : parts.length !== count) || parts.includes("")) return null;
  const values = parts.map(Number);
  return values.every(Number.isFinite) ? values : null;
}

// Shared coordinates are public by design. Do not copy unrelated query parameters.
// Separate per-tab drafts leave the user's explicitly saved local copies intact.
export function initialFigure(tool: Tool, fallback: number[], valid: (values: number[]) => boolean) {
  const params = new URLSearchParams(window.location.search);
  if (params.get("cong-cu") === tool && params.has("hinh")) {
    const shared = decode(params.get("hinh"), fallback.length, tool === "phuc-hop");
    return shared && valid(shared) ? shared : fallback;
  }
  if (tool === "tron-xoay" && params.get("cong-cu") === "non") return [1, ...fallback.slice(1)];
  try {
    const draft = decode(sessionStorage.getItem(draftKey(tool)), fallback.length, tool === "phuc-hop");
    if (draft && valid(draft)) return draft;
  } catch {
    /* A private tab may prohibit storage. */
  }
  return fallback;
}
