import type {FigureLink, Named} from "./linkedFigures.ts";
import type {Relation} from "./symbolic.ts";

export const LEAN_KINDS = [
  "parallel",
  "perpendicular",
  "equal",
  "half",
  "collinear",
  "midpoint",
  "cyclic",
  "circle",
] as const;

export type LeanKind = (typeof LEAN_KINDS)[number];
export function isLeanKind(kind: Relation): kind is LeanKind {
  return (LEAN_KINDS as readonly string[]).includes(kind);
}

export type LeanResult =
  | {status: "verified" | "rejected"; scope: "construction" | "snapshot"}
  | {status: "unavailable"};

// Send only labels, numeric coordinates and construction links to the local
// server. The server builds the Lean source itself from fixed templates.
export async function checkBoardLean(
  kind: LeanKind,
  path: Named[],
  links: FigureLink[],
): Promise<LeanResult> {
  try {
    const res = await fetch("/api/board-lean", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        kind,
        path: path.map(({name, x, y}) => ({name, x, y})),
        links: links.map(({shape, anchors, outputs}) => ({shape, anchors, outputs})),
      }),
    });
    if (!res.ok) return {status: "unavailable"};
    const data: unknown = await res.json();
    if (!data || typeof data !== "object") return {status: "unavailable"};
    const {scope, verified} = data as {scope?: unknown; verified?: unknown};
    if ((scope !== "construction" && scope !== "snapshot") || typeof verified !== "boolean")
      return {status: "unavailable"};
    return {status: verified ? "verified" : "rejected", scope};
  } catch {
    return {status: "unavailable"};
  }
}
