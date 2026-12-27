import type {BoardRequest, BoardResult, LeanScope} from "./boardRequest.ts";
export {LEAN_KINDS, isLeanKind, type LeanKind} from "./boardRequest.ts";

export type LeanResult =
  | {status: "verified" | "rejected"; scope: LeanScope}
  | {status: "catalog" | "unavailable" | "busy" | "invalid" | "complex"};

// Send only labels, numeric coordinates and construction links to the local
// server. The server builds the Lean source itself from fixed templates.
export async function checkBoardLean(request: BoardRequest): Promise<LeanResult> {
  try {
    const res = await fetch("/api/board-lean", {
      method: "POST",
      signal: AbortSignal.timeout(27000),
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(request),
    });
    if (res.status === 429) return {status: "busy"};
    if (res.status === 413) return {status: "complex"};
    if (res.status === 404) {
      // A static deploy without the Lean worker can still use the catalogue of
      // statements already proved by Lean 4, never guessing an unverified proof.
      const {compareCertificate} = await import("./offlineLean.ts");
      return compareCertificate(request).matched ? {status: "catalog"} : {status: "unavailable"};
    }
    if (res.status === 400) {
      const details = await res.json?.().catch(() => null);
      return {status: details?.error === "complex" ? "complex" : "invalid"};
    }
    if (!res.ok) return {status: "unavailable"};
    const data: unknown = await res.json();
    if (!data || typeof data !== "object") return {status: "unavailable"};
    const {scope, verified, via} = data as Partial<BoardResult>;
    if (typeof verified !== "boolean" || (scope !== "construction" && scope !== "snapshot"))
      return {status: "unavailable"};
    if (via !== undefined) {
      if (via !== "catalog" || scope !== "construction" || !verified) return {status: "unavailable"};
      const {compareCertificate} = await import("./offlineLean.ts");
      return {status: compareCertificate(request).matched ? "catalog" : "unavailable"};
    }
    // A linked figure can still require a numeric fallback. Use the same
    // scope rules as the server instead of inferring them from link count.
    if (request.links.length) {
      const {boardSources} = await import("./boardCertificate.ts");
      if (!boardSources(request).some(c => c.scope === scope)) return {status: "unavailable"};
    } else if (scope !== "snapshot") return {status: "unavailable"};
    return {status: verified ? "verified" : "rejected", scope};
  } catch {
    return {status: "unavailable"};
  }
}
