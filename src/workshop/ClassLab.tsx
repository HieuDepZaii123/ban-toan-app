import { useState } from "react";
import { validDraft, type PlaneDraft } from "./planeDraft.ts";
import "./ClassLab.css";

const fmt = (x: number) => String(+x.toFixed(4));
export function rightTriangle(x: number, y: number, angle: boolean) {
  if (!(x >= 1 && x <= 1000 && y >= 1 && y <= (angle ? 89 : 1000))) return null;
  const a = angle ? x * Math.tan((y * Math.PI) / 180) : y,
    c = Math.hypot(x, a);
  return {
    a,
    c,
    A: (Math.atan2(a, x) * 180) / Math.PI,
    h: (a * x) / c,
    p: (x * x) / c,
    q: (a * a) / c,
  };
}
export function secant(d: number, k: number) {
  // k is the signed distance from O to the secant, divided by the radius.
  const m = Math.sqrt(d * d - 9 * k * k),
    s = 3 * Math.sqrt(1 - k * k);
  return {
    near: m - s,
    far: m + s,
    t: Math.sqrt(d * d - 9),
    cos: m / d,
    sin: (3 * k) / d,
  };
}
export function unpack(raw: string) {
  const v = JSON.parse(raw);
  if (
    v?.format !== "bt-plane-1" ||
    !validDraft(v.board) ||
    v.board.scale < 4 ||
    v.board.scale > 100 ||
    typeof v.task !== "string" ||
    v.task.length > 500
  )
    throw Error();
  return { task: v.task as string, board: v.board as PlaneDraft };
}
export function ClassLab({
  en,
  board,
  apply,
}: {
  en: boolean;
  board: PlaneDraft;
  apply: (b: PlaneDraft) => void;
}) {
  const l = (vi: string, eng: string) => (en ? eng : vi);
  const [mode, M] = useState(false),
    [x, X] = useState("4"),
    [y, Y] = useState("3");
  const [d, D] = useState(5),
    [k, K] = useState(0.5);
  const [task, T] = useState(""),
    [pending, P] = useState<ReturnType<typeof unpack> | null>(null),
    [msg, S] = useState("");
  const r = rightTriangle(+x, +y, mode),
    w = r ? (220 * +x) / r.c : 0,
    h = r ? (220 * r.a) / r.c : 0;
  const b = secant(d, k),
    px = 235 - 26 * d;
  const point = (u: number) => [px + 26 * u * b.cos, 118 + 26 * u * b.sin];
  const tx = 235 - 234 / d,
    ty = 118 - (78 * b.t) / d;
  function save() {
    const blob = new Blob(
      [JSON.stringify({ format: "bt-plane-1", task, board })],
      { type: "application/json" },
    );
    if (blob.size > 5000000) {
      S(l("Bài vượt 5 MB.", "File exceeds 5 MB."));
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ban-toan-2d.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  return (
    <div className="classLab">
      <details>
        <summary>
          {l("Tam giác vuông · Hệ thức lượng", "Right triangle · Trigonometry")}
        </summary>
        <select
          aria-label={l("Dữ kiện", "Given")}
          value={+mode}
          onChange={(e) => {
            M(!!+e.target.value);
            Y(+e.target.value ? "45" : "3");
          }}
        >
          <option value="0">AB + BC</option>
          <option value="1">AB + ∠A</option>
        </select>
        {[
          [x, X, "AB"],
          [y, Y, mode ? "∠A (°)" : "BC"],
        ].map(([v, set, label]) => (
          <label key={String(label)}>
            {String(label)}{" "}
            <input
              type="number"
              min="1"
              max={label === "∠A (°)" ? 89 : 1000}
              step="any"
              value={String(v)}
              onChange={(e) => (set as typeof X)(e.target.value)}
            />
          </label>
        ))}
        {r ? (
          <>
            <svg
              viewBox="0 0 292 270"
              role="img"
              aria-label={l(
                "Vuông tại B, BH vuông góc AC",
                "Right angle at B, BH perpendicular to AC",
              )}
            >
              <path
                d={`M30 240h${w}v-${h}Z`}
                fill="#14b8a622"
                stroke="#0d9488"
              />
              <path
                d={`M${30 + w} 240L${30 + (w * r.p) / r.c} ${240 - (h * r.p) / r.c}`}
                stroke="#e87928"
                strokeDasharray="4 3"
              />
              <text x="13" y="255">
                A
              </text>
              <text x={38 + w} y="255">
                B
              </text>
              <text x={37 + w} y={237 - h}>
                C
              </text>
              <text x={16 + (w * r.p) / r.c} y={230 - (h * r.p) / r.c}>
                H
              </text>
            </svg>
            <p>
              ∠B = 90° · ∠A ≈ {fmt(r.A)}° · ∠C ≈ {fmt(90 - r.A)}°
            </p>
            {mode && <p>BC = AB tan A ≈ {fmt(r.a)}</p>}
            <p>
              AC = √(AB² + BC²) ≈ {fmt(r.c)}
              <br />
              BH = AB·BC/AC ≈ {fmt(r.h)}
              <br />
              AH = AB²/AC ≈ {fmt(r.p)} · HC = BC²/AC ≈ {fmt(r.q)}
            </p>
            <p>
              sin A = BC/AC ≈ {fmt(r.a / r.c)}
              <br />
              cos A = AB/AC ≈ {fmt(+x / r.c)}
              <br />
              tan A ≈ {fmt(r.a / +x)} · cot A ≈ {fmt(+x / r.a)}
            </p>
          </>
        ) : (
          <p role="alert">
            {l(
              "Cạnh từ 1 đến 1000, góc từ 1° đến 89°.",
              "Sides 1–1000, angle 1°–89°.",
            )}
          </p>
        )}
      </details>
      <details>
        <summary>{l("Tiếp tuyến và cát tuyến", "Tangent and secant")}</summary>
        <p>
          {l(
            "Kéo P theo chiều ngang. Thay độ nghiêng để đổi hai giao điểm A, B.",
            "Drag P horizontally. Change the tilt to move intersections A and B.",
          )}
        </p>
        <svg viewBox="0 0 340 236" role="img" aria-label="PT² = PA × PB">
          <circle cx="235" cy="118" r="78" fill="#14b8a611" stroke="#0d9488" />
          <path
            d={`M235 118L${tx} ${ty}L${px} 118`}
            fill="none"
            stroke="#ea802c"
          />
          <path
            d={`M${px} 118L${point(b.far + 0.65).join(" ")}`}
            stroke="#0d9488"
          />
          {[
            [px, 118, "P"],
            [235, 118, "O"],
            [tx, ty, "T"],
            [...point(b.near), "A"],
            [...point(b.far), "B"],
          ].map(([u, v, n]) => (
            <g key={String(n)}>
              <circle cx={Number(u)} cy={Number(v)} r="4" fill="currentColor" />
              <text
                x={Number(u) - 5}
                y={Number(v) + (n === "T" ? -10 : n === "O" ? -12 : 21)}
              >
                {n}
              </text>
            </g>
          ))}
          <circle
            cx={px}
            cy="118"
            r="17"
            fill="transparent"
            style={{ touchAction: "none", cursor: "ew-resize" }}
            onPointerDown={(e) =>
              e.currentTarget.setPointerCapture(e.pointerId)
            }
            onPointerMove={(e) => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const m = e.currentTarget.getScreenCTM();
              if (m)
                D(
                  Math.min(
                    8,
                    Math.max(
                      4,
                      Math.round(
                        ((235 -
                          new DOMPoint(e.clientX, e.clientY).matrixTransform(
                            m.inverse(),
                          ).x) *
                          10) /
                          26,
                      ) / 10,
                    ),
                  ),
                );
            }}
          />
        </svg>
        <label>
          OP = {d}
          <input
            type="range"
            min="4"
            max="8"
            step=".1"
            value={d}
            onChange={(e) => D(+e.target.value)}
          />
        </label>
        <label>
          {l("Độ nghiêng", "Tilt")} · {Math.round(k * 100)}%
          <input
            type="range"
            min="0"
            max=".95"
            step=".05"
            value={k}
            onChange={(e) => K(+e.target.value)}
          />
        </label>
        <p>
          PT ≈ {fmt(b.t)} · PA ≈ {fmt(b.near)} · PB ≈ {fmt(b.far)}
        </p>
        <strong>PT² = PA·PB = OP² − 3² = {fmt(d * d - 9)}</strong>
        <p>
          {l(
            "Vì OT ⟂ PT, định lý Pythagore cho PT² = OP² − OT². Gọi M là trung điểm AB. Khi đó PA·PB = PM² − AM². Trừ hai hệ thức Pythagore có chung OM sẽ được OP² − OA².",
            "Since OT ⟂ PT, PT² = OP² − OT². Let M bisect AB. Then PA·PB = PM² − AM². Subtract the two Pythagorean identities sharing OM to obtain OP² − OA².",
          )}
        </p>
        <button
          onClick={() => {
            D(5);
            K(0);
          }}
        >
          {l("Thử cát tuyến qua tâm", "Try a diameter")}
        </button>
      </details>
      <details>
        <summary>
          {l("Lưu và chia sẻ bài dựng 2D", "Save and share a 2D construction")}
        </summary>
        <label>
          {l("Đề bài hoặc ghi chú", "Task or notes")}
          <textarea
            maxLength={500}
            value={task}
            onChange={(e) => T(e.target.value)}
          />
        </label>
        <p>
          {l(
            "Tải tệp JSON rồi gửi cho lớp. Người nhận mở tệp ở đây để dựng tiếp. Chỉ lưu các nét đã hoàn tất.",
            "Download the JSON file and send it to your class. Open it here to continue editing. Only completed shapes are saved.",
          )}
        </p>
        <button onClick={save}>
          {l("Tải bài dựng", "Download construction")}
        </button>
        <label>
          {l("Chọn bài dựng", "Choose construction")}
          <input
            type="file"
            accept=".json"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              P(null);
              S("");
              if (!f) return;
              try {
                if (f.size > 5000000) throw Error();
                P(unpack(await f.text()));
              } catch {
                S(
                  l(
                    "Tệp không hợp lệ hoặc vượt 5 MB.",
                    "Invalid file or over 5 MB.",
                  ),
                );
              }
            }}
          />
        </label>
        {pending && (
          <div>
            <p>
              {pending.task} · {pending.board.points.length}{" "}
              {l("điểm", "points")}
            </p>
            <p>
              {l(
                "Mở bài sẽ thay bảng và bản nháp. Hãy tải bài hiện tại nếu cần giữ.",
                "Opening replaces the board and draft. Download your current work first if needed.",
              )}
            </p>
            <button
              onClick={() => {
                apply(pending.board);
                T(pending.task);
                P(null);
                S(l("Đã mở bài.", "Opened."));
              }}
            >
              {l("Thay bảng hiện tại", "Replace current board")}
            </button>
            <button onClick={() => P(null)}>{l("Bỏ qua", "Dismiss")}</button>
          </div>
        )}
        <span aria-live="polite">{msg}</span>
      </details>
    </div>
  );
}
