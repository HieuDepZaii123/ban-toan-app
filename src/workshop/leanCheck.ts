import type {BoardRequest, BoardResult, LeanScope} from "./boardRequest.ts";
export {LEAN_KINDS, isLeanKind, type LeanKind} from "./boardRequest.ts";

export type LeanResult =
  | {status: "verified" | "rejected"; scope: LeanScope}
  | {status: "catalog" | "invalid" | "busy" | "unavailable"};

// A single, empty request on entering the analysis tool. No background
// timers and no board data until the user asks for a specific proof.
let nextPrepare = 0;
export async function prepareLean() {
  if (!import.meta.env.PROD || Date.now() < nextPrepare || !navigator.onLine) return;
  nextPrepare = Date.now() + 10 * 60_000;
  try {
    await fetch("/api/board-lean", {
      method:"POST", headers:{"Content-Type":"application/json","X-Lean-Prepare":"1"},
      credentials:"omit", cache:"no-store",
    });
  } catch {
    // Optional optimization. A real check always runs independently.
  }
}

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
