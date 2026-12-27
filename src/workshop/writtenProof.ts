import {examine} from "./analyzeFigure.ts";
import {canonicalKey, type DeductionDB} from "./deductive.ts";
import type {Named, FigureLink} from "./linkedFigures.ts";
import type {Relation} from "./symbolic.ts";

export type WrittenGoal = {kind: Relation; names: string[]};
type Claim = WrittenGoal;
export type GradedLine = {text: string; valid: boolean; message: string};
export type WrittenGrade = {complete: boolean; comments: string[]; lines: GradedLine[]};

function parse(text: string): Claim | undefined {
  const s = text
    .trim()
    .replace(/^(?:\d+[.)]\s*)?/, "")
    .replace(/^(ta có|suy ra|vậy|hence|thus)\s+/i, "")
    .replace(/[.]$/, "")
    .toUpperCase();
  const p = "([A-Z][0-9]*)",
    seg = p + p;
  const m = s.match(new RegExp("^" + p + " (?:LÀ TRUNG ĐIỂM(?: CỦA)?|IS THE MIDPOINT OF) " + seg + "$"));
  if (m) return {kind: "midpoint", names: [m[2]!, m[3]!, m[1]!]};
  const q = s.match(new RegExp("^(2?)" + seg + "\\s*(=|//|∥|⟂|⊥|VUÔNG GÓC VỚI|SONG SONG VỚI)\\s*" + seg + "$"));
  if (q && (!q[1] || q[4] === "="))
    return {
      kind: q[1] ? "half" : q[4] === "=" ? "equal" : ["//", "∥", "SONG SONG VỚI"].includes(q[4]!) ? "parallel" : "perpendicular",
      names: [q[2]!, q[3]!, q[5]!, q[6]!],
    };
  const r = s.match(new RegExp("^" + p + "[, ]+" + p + "[, ]+" + p + " (?:THẲNG HÀNG|ARE COLLINEAR)$"));
  if (r) return {kind: "collinear", names: r.slice(1)};
  const t = s.match(new RegExp("^" + p + "[, ]+" + p + "[, ]+" + p + "[, ]+" + p + " (?:ĐỒNG VIÊN|ARE CONCYCLIC)$"));
  if (t) return {kind: "cyclic", names: t.slice(1)};
  return undefined;
}
function key({kind, names}: Claim) {
  return kind === "circle"
    ? canonicalKey("equal", [names[0]!, names[1]!, names[0]!, names[2]!])
    : canonicalKey(kind, names);
}
function follows(reason: string, claim: Claim, prior: Claim[]) {
  const {kind, names} = claim;
  const seen = (kind: Relation, ...names: string[]) =>
    prior.some((p) => key(p) === key({kind, names}));
  if (["trung điểm", "midpoint"].includes(reason))
    return prior.some((p) => {
      if (p.kind !== "midpoint") return false;
      const [a, b, m] = p.names as [string, string, string];
      return (
        key(claim) === canonicalKey("equal", [a, m, m, b]) ||
        key(claim) === canonicalKey("collinear", [a, b, m]) ||
        [a, b].some((x) => key(claim) === canonicalKey("half", [x, m, a, b]))
      );
    });
  if (["bắc cầu", "transitivity"].includes(reason) && kind === "equal") {
    const [a, b, c, d] = names as [string, string, string, string];
    return prior.some(
      (p) =>
        p.kind === "equal" &&
        [0, 2].some((i) => {
          const x = p.names[i]!,
            y = p.names[i + 1]!;
          return seen("equal", a, b, x, y) && seen("equal", x, y, c, d);
        }),
    );
  }
  if (["góc nội tiếp chắn nửa đường tròn", "thales"].includes(reason) && kind === "perpendicular") {
    return prior.some((p) => {
      if (p.kind !== "midpoint") return false;
      const [a, b, m] = p.names as [string, string, string];
      return (
        names.some(
          (x) =>
            x !== a &&
            x !== b &&
            key(claim) === canonicalKey(kind, [a, x, x, b]) &&
            [a, b].some((y) => seen("equal", m, x, m, y)),
        ) &&
        !!m
      );
    });
  }
  return false;
}
export function gradeWritten(
  text: string,
  goal: Claim,
  points: Named[],
  links: FigureLink[],
  vi: boolean,
  db?: DeductionDB,
): WrittenGrade {
  const tr = (a: string, b: string) => (vi ? a : b);
  const byName = new Map(points.map((p) => [p.name, p]));
  const prior: Claim[] = [];
  const lines = text
    .trim()
    .split(/\r?\n/)
    .filter((s) => s.trim());
  if (!text.trim() || text.length > 2000 || lines.length > 16)
    return {
      complete: false,
      comments: [
        tr(
          "Nhập 1 đến 16 dòng, tối đa 2.000 ký tự.",
          "Enter 1 to 16 lines, up to 2,000 characters.",
        ),
      ],
      lines: [],
    };
  const graded: GradedLine[] = lines.map((line) => {
    const fail = (message: string): GradedLine => ({text: line, valid: false, message});
    const [body, reason, ...extra] = line
      .trim()
      .replace(/[.]$/, "")
      .split(/\s+(?:vì|theo|because|by)\s+/i);
    const claim = parse(body!);
    if (!claim || extra.length)
      return fail(tr("Chưa đọc được bước này. Viết một kết luận và một lý do.", "Use one supported claim and one reason."));
    const path = claim.names.flatMap((n) => byName.get(n) ?? []);
    if (path.length !== claim.names.length)
      return fail(tr("Có tên điểm chưa có trên bảng.", "Unknown point on this board."));
    const result = examine(claim.kind, path, links, db);
    if (!result) return fail(tr("Hình suy biến hoặc thiếu dữ kiện.", "Degenerate or incomplete figure."));
    if (result.status === "different" || result.snapshot === false)
      return fail(tr("Mâu thuẫn với tọa độ hiện tại.", "Contradicts the current coordinates."));
    const rule = reason?.trim().toLowerCase();
    if (!rule) return fail(tr("Thiếu lý do sau từ “vì”.", "Missing reason after “by”."));
    if (["phép dựng", "cách dựng", "construction"].includes(rule)) {
      if (result.status !== "proved")
        return fail(tr("Chỉ khớp số đo, chưa suy ra từ phép dựng.", "Measurement only. Not established by construction."));
    } else if (!follows(rule, claim, prior))
      return fail(tr("Chưa đủ bước trước hoặc lý do chưa được hỗ trợ.", "Missing prior facts or unsupported reason."));
    prior.push(claim);
    return {text: line, valid: true, message: tr("Bước hợp lệ.", "Valid step.")};
  });
  return {
    comments: graded.map((line) => line.message),
    lines: graded,
    complete:
      prior.length === lines.length && prior.some((claim) => key(claim) === key(goal)),
  };
}
