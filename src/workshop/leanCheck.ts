import type {BoardRequest, BoardResult, LeanScope} from "./boardRequest.ts";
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
  | {status: "verified" | "rejected"; scope: LeanScope}
  | {status: "catalog" | "invalid" | "busy" | "unavailable"};

// makeBoardRequest keeps just the points and links needed by the goal.
export async function checkBoardLean(request: BoardRequest): Promise<LeanResult> {
  try {
    const res = await fetch("/api/board-lean", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(request),
    });
    if (res.status === 400) return {status: "invalid"};
    if (res.status === 429) return {status: "busy"};
    if (!res.ok) return {status: "unavailable"};
    const data: unknown = await res.json();
    if (!data || typeof data !== "object") return {status: "unavailable"};
    const {scope, verified, via} = data as Partial<BoardResult>;
    if (scope !== (request.links.length ? "construction" : "snapshot") || typeof verified !== "boolean")
      return {status: "unavailable"};
    if (via !== undefined)
      return {status: via === "catalog" && scope === "construction" && verified ? "catalog" : "unavailable"};
    return {status: verified ? "verified" : "rejected", scope};
  } catch {
    return {status: "unavailable"};
  }
}
