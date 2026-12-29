import { useContext, useId, useMemo, useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { RouteContext } from "../lib/routeContext.ts";
import { sendBoard } from "./boardHandoff.ts";
import { parseProblem, PROBLEM_PRESETS, proveGoal, toBoard, type Problem, type ProblemGoal } from "./problemText.ts";
import "./triangleSolver.css";

const W = 520;
const H = 400;
const PAD = 34;

function Figure({ pb, focus, label }: { pb: Problem; focus: ProblemGoal | null; label: string }) {
  const at = new Map(pb.points.map((p) => [p.name, p]));
  const rad = pb.circles.map((c) => {
    const o = at.get(c.center)!, t = at.get(c.through)!;
    return { o, r: Math.hypot(t.x - o.x, t.y - o.y) };
  });
  const xs = [...pb.points.map((p) => p.x), ...rad.flatMap(({ o, r }) => [o.x - r, o.x + r])];
  const ys = [...pb.points.map((p) => p.y), ...rad.flatMap(({ o, r }) => [o.y - r, o.y + r])];
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = Math.min((W - 2 * PAD) / Math.max(1, x1 - x0), (H - 2 * PAD) / Math.max(1, y1 - y0));
  const ox = (W - k * (x1 - x0)) / 2, oy = (H - k * (y1 - y0)) / 2;
  const X = (x: number) => ox + (x - x0) * k;
  const Y = (y: number) => oy + (y - y0) * k;
  const cx = pb.points.reduce((s, p) => s + p.x, 0) / Math.max(1, pb.points.length);
  const cy = pb.points.reduce((s, p) => s + p.y, 0) / Math.max(1, pb.points.length);
  const hot = new Set<string>();
  if (focus && (focus.kind === "parallel" || focus.kind === "perpendicular" || focus.kind === "equal" || focus.kind === "half")) {
    const [a, b, c, d] = focus.names;
    hot.add([a, b].sort().join(":"));
    hot.add([c, d].sort().join(":"));
  }
  if (focus?.kind === "angle") {
    const [a, b, c, d, e, f] = focus.names;
    for (const [x, y] of [[a, b], [b, c], [d, e], [e, f]]) hot.add([x, y].sort().join(":"));
  }
  const ring = new Set(focus ? focus.names : []);
  return (
    <svg className="tri-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {rad.map(({ o, r }, i) => (
        <circle key={i} cx={X(o.x)} cy={Y(o.y)} r={r * k} className="pf-circle" />
      ))}
      {[...pb.segs, ...[...hot].map((k) => k.split(":") as [string, string]).filter(([a, b]) => !pb.segs.some(([x, y]) => (x === a && y === b) || (x === b && y === a)))].map(([a, b]) => {
        const p = at.get(a), q = at.get(b);
        if (!p || !q) return null;
        return <line key={a + b} x1={X(p.x)} y1={Y(p.y)} x2={X(q.x)} y2={Y(q.y)} className={hot.has([a, b].sort().join(":")) ? "pf-seg pf-hot" : "pf-seg"} />;
      })}
      {pb.points
        .filter((p) => !pb.hidden.includes(p.name))
        .map((p) => {
          const dx = p.x - cx, dy = p.y - cy, len = Math.hypot(dx, dy) || 1;
          return (
            <g key={p.name}>
              <circle cx={X(p.x)} cy={Y(p.y)} r={ring.has(p.name) ? 5.5 : 4} className={ring.has(p.name) ? "pf-dot pf-hot-dot" : "pf-dot"} />
              <text x={X(p.x) + (dx / len) * 15} y={Y(p.y) + (dy / len) * 15 + 5} textAnchor="middle" className="tri-name">
                {p.name}
              </text>
            </g>
          );
        })}
    </svg>
  );
}

/** Gõ đề hình học phẳng như trong sách: Xưởng hình vẽ hình và chứng minh từng ý. */
export function ProblemFigure() {
  const lang = useLang();
  const tr = (vi: string, en: string) => (lang === "en" ? en : vi);
  const id = useId();
  const [text, setText] = useState(PROBLEM_PRESETS[0]!.text);
  const [focus, setFocus] = useState<number | null>(null);
  const route = useContext(RouteContext);
  const openOnBoard = () => {
    const url = "/xuong-hinh?khu=dung-hinh&cong-cu=mat-phang";
    if (!sendBoard(toBoard(pb))) return;
    if (route) route.go(url);
    else window.location.assign(url);
  };
  const pb = useMemo(() => parseProblem(text), [text]);
  const results = useMemo(
    () =>
      pb.goals.map((g) => {
        return proveGoal(pb, g);
      }),
    [pb],
  );
  const focused = focus !== null ? pb.goals[focus] ?? null : null;
  return (
    <section className="tri-solver" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{tr("Từ đề bài: vẽ hình và chứng minh", "From a problem: draw and prove")}</h3>
      <p className="lecture-note">
        {tr(
          "Gõ đề như trong sách: cho tam giác, tứ giác, trung điểm, đường cao, trung tuyến, phân giác, hình chiếu, giao điểm, điểm đối xứng, trọng tâm, trực tâm, đường tròn, dây, đường kính, điểm thuộc đường tròn, hai tiếp tuyến từ một điểm. Sau chữ \"Chứng minh\", ghi điều cần chứng minh: song song, vuông góc, bằng nhau, bằng nửa, góc bằng nhau, phân giác, thẳng hàng, trung điểm, cùng thuộc một đường tròn, tam giác cân hoặc vuông, hình bình hành, hình chữ nhật.",
          "Type a problem in Vietnamese as in a textbook. After \"Chứng minh\", list what to prove: parallel, perpendicular, equal, half, collinear, midpoint, concyclic, isosceles or right triangle, parallelogram, rectangle.",
        )}
      </p>
      <div className="chips" role="group" aria-label={tr("Bài mẫu", "Examples")}>
        {PROBLEM_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setText(p.text);
              setFocus(null);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
      <label className="solid-field">
        <span>{tr("Đề bài", "Problem")}</span>
        <textarea rows={4} aria-label={tr("Đề bài", "Problem")} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      {pb.errors.length > 0 && (
        <div className="tri-alert" role="status">
          {pb.errors.map((e) => (
            <p key={e}>{e}</p>
          ))}
        </div>
      )}
      {pb.points.length > 0 && (
        <div className="solid-stage">
          <Figure pb={pb} focus={focused} label={tr("Hình vẽ theo đề", "Figure from the problem")} />
          {pb.links.length > 0 && (
            <button type="button" className="solid-ball-toggle" onClick={openOnBoard}>
              {tr("Mở trên bảng dựng hình để kéo thử", "Open on the construction board to drag")}
            </button>
          )}
        </div>
      )}
      {pb.givens.length > 0 && (
        <>
          <h4>{tr("Giả thiết", "Given")}</h4>
          <ul className="tri-steps">
            {pb.givens.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ul>
        </>
      )}
      {pb.goals.length > 0 && (
        <>
          <h4>{tr("Chứng minh", "Proofs")}</h4>
          <ol className="pf-goals">
            {pb.goals.map((g, i) => {
              const r = results[i];
              const status = !r ? "none" : r.status;
              const badge =
                status === "proved"
                  ? tr("Đã chứng minh", "Proved")
                  : status === "observed"
                    ? tr("Đúng trên hình, chưa có chứng minh", "Holds on the figure, no proof yet")
                    : status === "different"
                      ? tr("Sai trên hình này", "False on this figure")
                      : tr("Không kiểm tra được", "Cannot check");
              const algebra = r && r.proof.zero && !r.proof.incomplete && !r.proof.limited;
              return (
                <li key={i}>
                  <details open={focus === i} onToggle={(e) => (e.currentTarget.open ? setFocus(i) : focus === i ? setFocus(null) : undefined)}>
                    <summary>
                      {g.group && g.group !== pb.goals[i - 1]?.group && <strong className="pf-group">{g.group}: </strong>}
                      <span>{g.text}</span> <span className={`pf-badge pf-${status}`}>{badge}</span>
                    </summary>
                    {r?.synthetic?.length ? (
                      <ol className="tri-steps">
                        {r.synthetic.map((st, j) => (
                          <li key={j}>{lang === "en" ? st.en : st.vi}</li>
                        ))}
                      </ol>
                    ) : algebra ? (
                      <div className="pf-algebra">
                        <p>
                          {tr(
                            `Chứng minh bằng tọa độ: đặt ${r.proof.inputs.join(", ")} tùy ý, biểu diễn các điểm còn lại theo phép dựng, rồi rút gọn điều cần chứng minh về 0.`,
                            `Proof by coordinates: take ${r.proof.inputs.join(", ")} freely, express the other points by their construction and simplify the claim to 0.`,
                          )}
                        </p>
                        <ul>
                          {r.proof.trace.map((t, j) => (
                            <li key={j}>{t}</li>
                          ))}
                        </ul>
                        {r.proof.conditions.length > 0 && (
                          <p>
                            {tr("Điều kiện để hình xác định: ", "Conditions for the figure to exist: ")}
                            {r.proof.conditions.join("; ")}.
                          </p>
                        )}
                      </div>
                    ) : status === "different" ? (
                      <p>{tr("Điều này không đúng trên hình vẽ theo đề, nên không thể chứng minh. Hãy xem lại đề.", "This fails on the figure drawn from the problem, so it cannot be proved. Check the problem.")}</p>
                    ) : (
                      <p>{tr("Xưởng hình đo thấy điều này đúng trên hình nhưng chưa tìm được lời chứng minh.", "The workshop measures this as true on the figure but has not found a proof.")}</p>
                    )}
                  </details>
                </li>
              );
            })}
          </ol>
        </>
      )}
    </section>
  );
}
