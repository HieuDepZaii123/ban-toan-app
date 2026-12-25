import {createHash} from "node:crypto";

// Include the entire generated statement, hypotheses and proof. Even a change
// in one condition invalidates the entry until Lean has checked it again.
export function proofKey(shape: string, kind: string, source: string) {
  return createHash("sha256").update(JSON.stringify([shape, kind, source])).digest("hex");
}
