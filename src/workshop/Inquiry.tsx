import { useState, useMemo, useDeferredValue } from "react";
import { Verdict } from "./FreeFigure.tsx";
import { boardDeductions, discoverProperties } from "./analyzeFigure.ts";
import { arity, relations, type Relation } from "./symbolic.ts";
import {
  prepareExample,
  examples,
  type ExampleBoard,
} from "./theoremExamples.ts";
import { useLang } from "../ui/useLang.ts";

type Goal = { kind: Relation; names: string[] };
export function Inquiry({
  board,
  scale,
  empty,
  load,
  drag,
}: {
  board: ExampleBoard;
  scale: number;
  empty: boolean;
  load: (b: ExampleBoard) => void;
  drag: () => void;
}) {
  const vi = useLang() === "vi",
    i = vi ? 0 : 1;
  const t = (a: string, b: string) => (vi ? a : b);
  const [goal, set] = useState<Goal>({ kind: "midpoint", names: [] });
  const [prove, show] = useState(false);
  const [notes, write] = useState("");
  const [pin, keep] = useState("");
  const { points, links } = board;
  const names = Array.from(
    { length: arity(goal.kind) },
    (_, j) => goal.names[j] ?? points[j]?.name ?? "",
  );
  const path = names.flatMap((n) => points.filter((p) => p.name === n));
  const complete = path.length === names.length && names.every(Boolean);
  const snapshot = useDeferredValue(
    useMemo(() => ({ points, links }), [points, links]),
  );
  const current = snapshot.points;
  const db = useMemo(
    () => boardDeductions(current, snapshot.links),
    [snapshot],
  );
  const facts = useMemo(
    () =>
      current.length >= 3
        ? discoverProperties(current, snapshot.links, 5, 3, db)
        : null,
    [snapshot, db],
  );
  const measure = path.flatMap((p, j) =>
    path
      .slice(j + 1)
      .flatMap((q) =>
        p === q
          ? []
          : [
              p.name +
                q.name +
                " ≈ " +
                (Math.hypot(p.x - q.x, p.y - q.y) / scale).toLocaleString(
                  vi ? "vi-VN" : "en-US",
                  { maximumFractionDigits: 3 },
                ),
            ],
      ),
  );
  const reading = [...new Set(measure)].join(" · ");
  function select(g: Goal) {
    set(g);
    show(false);
    keep("");
  }
  return (
    <aside
      className="inquiry"
      aria-label={t("Sổ thực hành", "Investigation notebook")}
    >
      <h3>{t("1 · Dựng hình", "1 · Construct")}</h3>
      <p>
        {t(
          "Chọn dụng cụ rồi chạm lên bảng. Dùng Trung điểm để dựng M từ A và B, sau đó thử kéo A.",
          "Choose a tool and tap the board. Construct midpoint M from A and B, then try dragging A.",
        )}
      </p>
      {empty && (
        <div className="read-switch">
          {(["midsegment", "varignon", "lineCircle"] as const).map((id) => (
            <button
              key={id}
              onClick={() => {
                const sample = prepareExample(id, board);
                if (sample) {
                  load(sample.board);
                  select({ kind: examples[id][2], names: sample.order });
                  drag();
                }
              }}
            >
              {examples[id][i]}
            </button>
          ))}
        </div>
      )}
      <h3>{t("2 · Quan sát", "2 · Observe")}</h3>
      {points.length >= 2 && (
        <button onClick={drag}>
          {t("Kéo điểm tự do", "Drag a free point")}
        </button>
      )}
      <label>
        {t("Mệnh đề cần kiểm tra", "Statement to test")}
        <select
          value={goal.kind}
          onChange={(e) =>
            select({ kind: e.target.value as Relation, names: [] })
          }
        >
          {(Object.keys(relations) as Relation[]).map((k) => (
            <option key={k} value={k}>
              {relations[k][i]}
            </option>
          ))}
        </select>
      </label>
      <div className="iqPicks">
        {names.map((n, j) => (
          <label key={j}>
            {j + 1}
            <select
              aria-label={t("Vị trí ", "Position ") + (j + 1)}
              value={points.some((p) => p.name === n) ? n : ""}
              onChange={(e) =>
                select({
                  kind: goal.kind,
                  names: names.map((v, k) => (k === j ? e.target.value : v)),
                })
              }
            >
              <option value="">…</option>
              {points.map((p) => (
                <option key={p.name}>{p.name}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      {complete && reading && (
        <>
          <small>{t("Độ dài theo ô lưới", "Lengths in grid units")}</small>
          <p className="iqReading">{reading}</p>
          <button onClick={() => keep(reading)}>
            {t("Ghim số đo", "Pin measurements")}
          </button>
          {pin && (
            <p>
              {t("Lần trước · ", "Earlier · ")}
              {pin}
            </p>
          )}
        </>
      )}
      {facts &&
        current === points &&
        snapshot.links === links &&
        ([facts.proved, facts.observed] as const).map(
          (group, j) =>
            group.length > 0 && (
              <div key={j}>
                <strong>
                  {j
                    ? t("Chỉ khớp số đo", "Measured only")
                    : t("Suy ra từ phép dựng", "From the construction")}
                </strong>
                <div className="read-switch">
                  {group.map((f) => (
                    <button
                      key={f.kind + JSON.stringify(f.names)}
                      onClick={() => select(f)}
                    >
                      {f.goal}
                    </button>
                  ))}
                </div>
              </div>
            ),
        )}
      <h3>{t("3 · Chứng minh", "3 · Prove")}</h3>
      <label>
        {t("Dự đoán và lập luận nháp", "Conjecture and reasoning")}
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => write(e.target.value)}
        />
      </label>
      <small>
        {t(
          "Ghi chú chỉ giữ khi mở không gian này. Số đo phù hợp chưa đủ để chứng minh.",
          "Notes last while this space is open. Matching measurements alone are not proof.",
        )}
      </small>
      <button
        className="iqCheck"
        disabled={!complete}
        aria-expanded={prove}
        onClick={() => show(!prove)}
      >
        {prove
          ? t("Thu gọn lời giải", "Hide reasoning")
          : t("Kiểm tra và chứng minh", "Check and prove")}
      </button>
      {!complete && (
        <p>
          {t(
            "Chọn đủ điểm theo thứ tự của mệnh đề.",
            "Choose every point in the statement in order.",
          )}
        </p>
      )}
      {prove && complete && current === points && snapshot.links === links && (
        <Verdict
          key={JSON.stringify([goal.kind, names])}
          kind={goal.kind}
          path={path}
          allPoints={points}
          links={links}
          db={db}
        />
      )}
    </aside>
  );
}
