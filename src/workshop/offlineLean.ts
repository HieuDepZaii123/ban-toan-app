import type {BoardRequest} from "./boardRequest.ts";
import {boardSource} from "./boardCertificate.ts";
import library from "./leanLibrary.generated.json";

// Regenerate the entire statement, hypotheses and proof from the validated board.
// A theorem name, a drawing that looks similar or an old coordinate result is insufficient.
export function compareCertificate(request:BoardRequest) {
  const {scope,source,construction} = boardSource(request);
  const matched = scope === "construction" &&
    library.some(entry=>entry.construction===construction && entry.kind===request.kind && entry.source===source);
  return {scope,source,matched};
}
