/**
 * Draft contract for a reserved assessment bank. Do NOT use practice drill IDs or client-supplied
 * metadata to assert mastery. A trusted, preassigned form must supply the metadata after it is
 * reviewed for skill alignment and genuine transfer. This is not wired to production routes.
 */
export type Probe = {
  id: string; // immutable item + version
  family: string; // independent reasoning structure, not just changed numbers
  kind: "direct" | "transfer";
  delayed: boolean;
};
export type ProbeResult = {
  id: string;
  first: boolean;
  unseen: boolean;
  assisted: boolean;
  correct: boolean;
  at: number;
};
export type Verification = "insufficient" | "not-confirmed" | "confirmed";
const DAY = 86_400_000;

/** Two direct and two transfer probes; both transfers and at least 3/4 correct;
 * one of the transfers is delayed by at least one day from the end of initial practice.
 */
export function verifyMastery(form: readonly Probe[], results: readonly ProbeResult[], practiceEndedAt: number): Verification {
  if (!Number.isFinite(practiceEndedAt) || form.length !== 4 ||
      new Set(form.map((p) => p.id)).size !== 4 ||
      new Set(form.map((p) => p.family)).size !== 4 ||
      form.some((p) => !p.id || !p.family) ||
      form.filter((p) => p.kind === "direct").length !== 2 ||
      form.filter((p) => p.kind === "transfer").length !== 2 ||
      form.filter((p) => p.delayed && p.kind === "transfer").length !== 1 ||
      form.some((p) => p.delayed && p.kind !== "transfer") ||
      results.length !== 4 || new Set(results.map((r) => r.id)).size !== 4) return "insufficient";
  const byId = new Map(results.map((r) => [r.id, r]));
  for (const probe of form) {
    const r = byId.get(probe.id);
    if (!r || !r.first || !r.unseen || r.assisted || !Number.isFinite(r.at) ||
        r.at < practiceEndedAt || (probe.delayed && r.at - practiceEndedAt < DAY)) return "insufficient";
  }
  return results.filter((r) => r.correct).length >= 3 &&
    form.filter((p) => p.kind === "transfer").every((p) => byId.get(p.id)!.correct)
    ? "confirmed" : "not-confirmed";
}
