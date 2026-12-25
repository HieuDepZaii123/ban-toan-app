import { dimension, validDimension } from "./dimensions.ts";
import { polygonStudy, StudyButton } from "./FigureStudy.tsx";
import { download } from "./downloadDrawing.ts";
import { useState, useRef } from "react";
import { useLang } from "../ui/useLang.ts";
import type { Point as P } from "./cubeGeometry.ts";
import {
  unfold,
  solid,
  slice,
  area,
  mean,
  normal,
  dot,
  len,
  unit,
  sub,
  add,
  mul,
  pairs,
} from "./polyhedron.ts";
import "./studio.css";

const fmt = (x: number) => String(+x.toFixed(4));
const names = "ABCDEFGH";
const initial = {
  opening: 100,
  kind: 0,
  a: 4,
  h: 6,
  n: ["1", "1", "1", "6"],
  ids: [0, 1, 2],
  mode: 0,
};
type Config = typeof initial;
const key = "bt.studio.v1";
export function Studio() {
  const vi = useLang() === "vi",
    t = (a: string, b: string) => (vi ? a : b);
  const [log, setLog] = useState([initial]),
    [index, go] = useState(0);
  const state = log[index]!;
  const { kind, a, h, n, ids, mode } = state;
  function edit(change: Partial<Config>) {
    const list = [...log.slice(0, index + 1), { ...state, ...change }].slice(
      -100,
    );
    setLog(list);
    go(list.length - 1);
  }
  const [view, look] = useState([32, 26, 1] as P);
  const [yaw, pitch, zoom] = view;
  const [clear, transparent] = useState(true),
    [axes, showAxes] = useState(true);
  const [msg, say] = useState("");
  const svg = useRef<SVGSVGElement>(null),
    box = useRef<HTMLElement>(null);
  const pointers = useRef(new Map<number, [number, number]>());
  const models = vi
    ? [
        "Lập phương",
        "Hộp đáy vuông",
        "Chóp tứ giác đều",
        "Lăng trụ đứng đáy tam giác đều",
        "Tứ diện đều",
      ]
    : [
        "Cube",
        "Square prism",
        "Square pyramid",
        "Right equilateral triangular prism",
        "Regular tetrahedron",
      ];
  const body = solid(kind, a, h);
  const { vertices, faces } = body;
  const net = mode === 3;
  const opening = state.opening ?? 100;
  const unfolded = net ? unfold(body, opening / 100) : [];
  const [dragPlane, setDragPlane] = useState(false);
  const points = ids.map((i) => vertices[i]!);
  const u = sub(points[1]!, points[0]!),
    v = sub(points[2]!, points[0]!);

  const N: P =
    mode === 2
      ? normal(points)
      : mode === 0
        ? [1, 1, +n[2]!]
        : [+n[0]!, +n[1]!, +n[2]!];
  const d = mode === 2 ? dot(N, points[0]!) : +n[3]!;
  const valid =
    len(N) > 1e-10 &&
    N.every(Number.isFinite) &&
    Number.isFinite(d) &&
    (mode === 2 ||
      n
        .slice(mode === 0 ? 2 : 0)
        .every((x) => x.trim() !== "" && Math.abs(+x) <= 10000));
  const cut = valid ? slice(body, N, d) : null;
  const rad = Math.PI / 180,
    y = yaw * rad,
    p = pitch * rad;
  const eye: P = [
    Math.sin(y) * Math.cos(p),
    -Math.cos(y) * Math.cos(p),
    Math.sin(p),
  ];
  const center = mean(vertices);
  const project = (q: P): P => {
    const w = net ? opening / 100 : 0;
    const az = y * (1 - w),
      el = p * (1 - w) + (w * Math.PI) / 2;
    const [x, b, z] = sub(q, center);
    return [
      x * Math.cos(az) + b * Math.sin(az),
      (b * Math.cos(az) - x * Math.sin(az)) * Math.sin(el) + z * Math.cos(el),
      0,
    ];
  };
  function fit(ps: P[], w: number, h: number, z = 1) {
    const xs = ps.map((q) => q[0]),
      ys = ps.map((q) => q[1]);
    const x = Math.min(...xs),
      b = Math.min(...ys),
      dx = Math.max(...xs) - x,
      dy = Math.max(...ys) - b;
    const k =
      z *
      Math.min((w - 48) / Math.max(dx, 0.01), (h - 48) / Math.max(dy, 0.01));
    return ([u, v]: P) =>
      [w / 2 + (u - x - dx / 2) * k, h / 2 - (v - b - dy / 2) * k] as const;
  }
  const fit3 = fit(
    (net ? unfolded.flat() : vertices).map(project),
    560,
    420,
    zoom,
  );
  const xy = (q: P) => fit3(project(q));
  const poly = (f: P[]) => f.map((q) => xy(q).join(",")).join(" ");
  const flat = fit(cut?.flat.length ? cut.flat : [[0, 0, 0]], 220, 144);
  const front = faces.filter(
    (f) => dot(normal(f), sub(mean(f), center)) * dot(normal(f), eye) > 1e-8,
  );
  // Base and side windings can agree. Deduplicate independently of orientation.
  const unique = [
    ...new Map(
      faces.flatMap(pairs).map((e) => [
        e
          .map((q) => vertices.indexOf(q))
          .sort()
          .join(),
        e,
      ]),
    ).values(),
  ];
  const dir: P[] = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ];
  const range = (
    label: string,
    value: number,
    min: number,
    max: number,
    change: (v: number) => void,
    step = 1,
  ) => (
    <label>
      {label} · {fmt(value)}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => change(+e.target.value)}
      />
    </label>
  );
  const modes = vi
    ? ["Cắt khối", "Phương trình", "Ba đỉnh", "Khai triển"]
    : ["Slice", "Equation", "Three vertices", "Net"];
  function field(i: number, x: string) {
    edit({ n: n.map((v, j) => (i === j ? x : v)) });
  }
  const problem = t(
    "Không thể lưu, mở hoặc xuất hình.",
    "Could not save, open or export.",
  );
  function save(load: boolean) {
    try {
      if (load) {
        const s: Config = JSON.parse(localStorage.getItem(key) ?? "null");
        if (
          !s ||
          (s.opening !== undefined &&
            (!Number.isInteger(s.opening) ||
              s.opening < 0 ||
              s.opening > 100)) ||
          !models[s.kind] ||
          !modes[s.mode] ||
          ![s.a, s.h].every(validDimension) ||
          s.n.length !== 4 ||
          !s.n.every((x) => typeof x === "string") ||
          s.ids.length !== 3 ||
          !s.ids.every(
            (i) => Number.isInteger(i) && solid(s.kind, s.a, s.h).vertices[i],
          )
        )
          throw Error();
        edit({ ...s, opening: s.opening ?? 100 });
      } else localStorage.setItem(key, JSON.stringify(state));
      say(
        load
          ? t("Đã mở hình.", "Loaded.")
          : t("Đã lưu hình trên thiết bị.", "Saved locally."),
      );
    } catch {
      say(problem);
    }
  }
  return (
    <section className="geometryStudio" ref={box}>
      <StudyButton data={{title:models[kind]!,given:"a = "+a+" · h = "+body.h,
        tasks:[["V",body.volume,["a³","a²h","a²h/3","√3 a²h/4","√3 a²h/12"][kind]!]]}}/>
      {!net && cut && <StudyButton data={polygonStudy(t("Thiết diện","Section"),cut.flat.map(([x,y])=>({x,y})),vi)}/>}
      <div className="read-switch">
        {modes.map((m, i) => (
          <button
            key={m}
            aria-pressed={mode === i}
            onClick={() =>
              edit({
                mode: i,
                ...(i === 0
                  ? { n: ["1", "1", "1", String(a + body.h / 2)] }
                  : {}),
              })
            }
          >
            {m}
          </button>
        ))}
        <button onClick={() => look([32, 26, 1])}>
          ⌂ {t("Góc gốc", "Reset view")}
        </button>
        {typeof document !== "undefined" && document.fullscreenEnabled && (
          <button
            onClick={() =>
              document.fullscreenElement
                ? document.exitFullscreen()
                : box.current?.requestFullscreen()
            }
          >
            ⛶ {t("Toàn màn hình", "Fullscreen")}
          </button>
        )}
      </div>
      <div className="studioGrid">
        <div>
          <svg
            ref={svg}
            viewBox="0 0 560 420"
            role="img"
            aria-label={models[kind]}
            style={{ width: "100%", touchAction: "none", cursor: "grab" }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              pointers.current.set(e.pointerId, [e.clientX, e.clientY]);
            }}
            onLostPointerCapture={(e) => pointers.current.delete(e.pointerId)}
            onPointerMove={(e) => {
              const map = pointers.current,
                old = map.get(e.pointerId);
              if (!old) return;
              const other = [...map].find(([id]) => id !== e.pointerId)?.[1];
              const dx = e.clientX - old[0],
                dy = e.clientY - old[1];
              map.set(e.pointerId, [e.clientX, e.clientY]);
              if (other) {
                const dist = (x: number, b: number) =>
                  Math.hypot(x - other[0], b - other[1]);
                look([
                  yaw,
                  pitch,
                  Math.min(
                    3,
                    Math.max(
                      0.5,
                      (zoom * dist(e.clientX, e.clientY)) /
                        Math.max(1, dist(...old)),
                    ),
                  ),
                ]);
              } else if (mode === 0 && dragPlane) {
                edit({
                  n: [
                    "1",
                    "1",
                    fmt(Math.max(-10, Math.min(10, N[2] + dx / 80))),
                    fmt(
                      Math.max(
                        -10 * body.h,
                        Math.min(2 * a + 10 * body.h, d - (dy * a) / 120),
                      ),
                    ),
                  ],
                });
              } else if (!net || opening < 100)
                look([
                  (((yaw + dx * 0.5) % 360) + 360) % 360,
                  Math.max(-90, Math.min(90, pitch + dy * 0.5)),
                  zoom,
                ]);
            }}
          >
            <rect width="560" height="420" rx="12" fill="#f2f7fa" />
            {net ? (
              unfolded.map((f, i) => (
                <polygon
                  key={i}
                  points={poly(f)}
                  stroke="#153850"
                  strokeWidth="2"
                  fillOpacity={opening === 100 ? 1 : 0.66}
                  fill={i ? "#a6d9ec" : "#50bda8"}
                />
              ))
            ) : (
              <>
                {front.map((f, i) => (
                  <polygon
                    key={i}
                    points={poly(f)}
                    fill="#62b5ce"
                    fillOpacity={clear ? 0.13 : 0.65}
                  />
                ))}
                {unique.map(([q, r], i) => {
                  const visible = front.some(
                    (f) => f.includes(q) && f.includes(r),
                  );
                  return (
                    (visible || clear) && (
                      <polyline
                        key={i}
                        points={poly([q, r])}
                        stroke={visible ? "#173b54" : "#718798"}
                        strokeWidth="2"
                        strokeDasharray={visible ? "" : "6 5"}
                      />
                    )
                  );
                })}
                {cut && (
                  <>
                    <polygon
                      points={poly(cut.cut)}
                      fill="#ffab42"
                      fillOpacity=".65"
                      stroke="#a94405"
                      strokeWidth="2"
                    />
                    {cut.cut.map((q, i) => (
                      <g key={i} transform={"translate(" + xy(q) + ")"}>
                        <circle r="4" fill="#a94405" />
                        <text y="17" fill="#823507">
                          M{i + 1}
                        </text>
                      </g>
                    ))}
                    {axes && cut.cut.length > 2 && (
                      <polyline
                        points={poly([
                          mean(cut.cut),
                          add(mean(cut.cut), mul(unit(N), a * 0.4)),
                        ])}
                        stroke="#7531a7"
                        strokeWidth="3"
                      />
                    )}
                  </>
                )}
                {vertices.map(
                  (q, i) =>
                    (clear || front.some((f) => f.includes(q))) && (
                      <g key={i} transform={"translate(" + xy(q) + ")"}>
                        <circle
                          r="4"
                          fill={
                            mode === 2 && ids.includes(i)
                              ? "#048052"
                              : "#146bb8"
                          }
                        />
                        <text x="6" y="-6" fill="#142f43">
                          {names[i]}
                        </text>
                      </g>
                    ),
                )}
                {axes && (
                  <g transform="translate(50 52)" stroke="#71319a">
                    <text x="-6" y="12" stroke="none" fill="#71319a">
                      O
                    </text>
                    {dir.map((q, i) => {
                      const [x, b] = project(add(center, q));
                      return (
                        <g key={i}>
                          <line x2={32 * x} y2={-32 * b} />
                          <text
                            x={40 * x}
                            y={-40 * b}
                            stroke="none"
                            fill="#71319a"
                          >
                            {"xyz"[i]}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}
              </>
            )}
          </svg>
          <div className="read-switch">
            {!net && (
              <>
                <button onClick={() => look([0, 0, 1])}>
                  {t("Mặt trước", "Front")}
                </button>
                <button onClick={() => look([0, 90, 1])}>
                  {t("Từ trên", "Top")}
                </button>
                <button
                  aria-pressed={clear}
                  onClick={() => transparent(!clear)}
                >
                  {t("Nét khuất", "Hidden edges")}
                </button>
                <button aria-pressed={axes} onClick={() => showAxes(!axes)}>
                  Oxyz
                </button>
              </>
            )}
            <button
              onClick={() => look([yaw, pitch, Math.max(0.5, zoom - 0.1)])}
            >
              −
            </button>
            <button onClick={() => look([yaw, pitch, Math.min(3, zoom + 0.1)])}>
              +
            </button>
          </div>
          {!net && (
            <details>
              <summary>
                {t("Góc nhìn và tọa độ", "View and coordinates")}
              </summary>
              {range(t("Xoay", "Yaw"), yaw, 0, 360, (v) =>
                look([v, pitch, zoom]),
              )}
              {range(t("Nâng", "Pitch"), pitch, -90, 90, (v) =>
                look([yaw, v, zoom]),
              )}
              {vertices.map((q, i) => (
                <span key={i}>
                  {names[i]} ({q.map(fmt).join(", ")}){" "}
                </span>
              ))}
            </details>
          )}
        </div>
        <aside>
          <select
            aria-label={t("Hình khối", "Solid")}
            value={kind}
            onChange={(e) => {
              const k = +e.target.value;
              edit({
                kind: k,
                ids: [0, 1, 2],
                n: [
                  "1",
                  "1",
                  "1",
                  fmt(dot(mean(solid(k, a, h).vertices), [1, 1, 1])),
                ],
              });
            }}
          >
            {models.map((m, i) => (
              <option key={m} value={i}>
                {m}
              </option>
            ))}
          </select>
          {net &&
            range(
              t("Khai triển (%)", "Unfold (%)"),
              opening,
              0,
              100,
              (opening) => edit({ opening }),
            )}
          {range(t("Cạnh đáy", "Base edge"), a, dimension.min, dimension.max, (v) => edit({ a: v }), dimension.step)}
          {kind !== 0 &&
            kind !== 4 &&
            range(t("Chiều cao", "Height"), h, dimension.min, dimension.max, (v) => edit({ h: v }), dimension.step)}
          <strong>
            V ≈ {fmt(body.volume)} · S ≈{" "}
            {fmt(faces.reduce((s, f) => s + area(f), 0))}
          </strong>
          {!net && (
            <>
              {mode === 0 && (
                <>
                  {range(
                    t("Độ nghiêng k", "Slope k"),
                    +n[2]!,
                    -10,
                    10,
                    (v) => field(2, String(v)),
                    0.1,
                  )}
                  {range(
                    t("Vị trí d", "Offset d"),
                    +n[3]!,
                    -10 * body.h,
                    2 * a + 10 * body.h,
                    (v) => field(3, String(v)),
                    0.05,
                  )}
                  <button
                    onClick={() => field(3, String(dot(mean(vertices), N)))}
                  >
                    {t("Qua trung bình các đỉnh", "Through vertex average")}
                  </button>
                </>
              )}
              {mode === 0 && (
                <button
                  aria-pressed={dragPlane}
                  onClick={() => setDragPlane(!dragPlane)}
                >
                  {dragPlane
                    ? t(
                        "Kéo ngang đổi k, dọc đổi d",
                        "Drag horizontally for k, vertically for d",
                      )
                    : t("Bật kéo mặt cắt", "Drag cutting plane")}
                </button>
              )}
              {mode === 1 && (
                <>
                  <p>ax + by + cz = d</p>
                  <div className="coeff">
                    {n.map((v, i) => (
                      <label key={i}>
                        {"abcd"[i]}
                        <input
                          type="number"
                          step="any"
                          value={v}
                          onChange={(e) => field(i, e.target.value)}
                        />
                      </label>
                    ))}
                  </div>
                </>
              )}
              {mode === 2 &&
                ids.map((id, i) => (
                  <select
                    key={i}
                    aria-label={t("Đỉnh ", "Vertex ") + (i + 1)}
                    value={id}
                    onChange={(e) =>
                      edit({
                        ids: ids.map((x, j) => (j === i ? +e.target.value : x)),
                      })
                    }
                  >
                    {vertices.map((_, j) => (
                      <option key={j} value={j}>
                        {names[j]}
                      </option>
                    ))}
                  </select>
                ))}
              {mode === 2 && cut && (
                <details>
                  <summary>{t("Vector và góc", "Vectors and angle")}</summary>
                  <p>
                    u = {names[ids[0]!]}
                    {names[ids[1]!]} ≈ ({u.map(fmt).join(", ")})<br />v ={" "}
                    {names[ids[0]!]}
                    {names[ids[2]!]} ≈ ({v.map(fmt).join(", ")})
                  </p>
                  <p>
                    u · v ≈ {fmt(dot(u, v))}
                    <br />
                    ∠(u,v) ≈{" "}
                    {fmt(
                      Math.acos(
                        Math.max(-1, Math.min(1, dot(u, v) / len(u) / len(v))),
                      ) / rad,
                    )}
                    °<br />n = u × v
                  </p>
                </details>
              )}
              {!cut ? (
                <p role="alert">
                  {mode === 2
                    ? t(
                        "Chọn ba đỉnh không thẳng hàng.",
                        "Choose three noncollinear vertices.",
                      )
                    : t(
                        "Nhập đủ hệ số từ −10000 đến 10000 và pháp tuyến khác 0.",
                        "Enter coefficients within ±10000 and a nonzero normal.",
                      )}
                </p>
              ) : (
                <>
                  <p>
                    n ≈ ({N.map(fmt).join(", ")}) · d ≈ {fmt(d)}
                    <br />n · (x, y, z) = d
                  </p>
                  <strong aria-live="polite">
                    {[
                      t("Không giao", "No intersection"),
                      t("Chạm đỉnh", "Vertex contact"),
                      t("Trùng cạnh", "Edge contact"),
                    ][cut.cut.length] ?? cut.cut.length + t(" cạnh", " sides")}
                  </strong>
                  {cut.cut.length >= 3 && (
                    <>
                      <svg
                        viewBox="0 0 220 144"
                        width="100%"
                        aria-label={t("Hình thật", "True shape")}
                      >
                        <polygon
                          points={cut.flat
                            .map((q) => flat(q).join(","))
                            .join(" ")}
                          fill="#ffa638"
                          stroke="currentColor"
                        />
                        {cut.flat.map((q, i) => (
                          <text
                            key={i}
                            transform={"translate(" + flat(q) + ")"}
                            y="-4"
                            fill="currentColor"
                          >
                            M{i + 1}
                          </text>
                        ))}
                      </svg>
                      <p>
                        {t("Diện tích", "Area")} ≈ {fmt(cut.area)}
                        <br />
                        {t("Chu vi", "Perimeter")} ≈{" "}
                        {fmt(cut.lengths.reduce((s, x) => s + x, 0))}
                      </p>
                      <details>
                        <summary>{t("Đo cạnh", "Side lengths")}</summary>
                        {cut.lengths.map((x, i) => (
                          <div key={i}>
                            M{i + 1}M{((i + 1) % cut.lengths.length) + 1} ≈{" "}
                            {fmt(x)}
                          </div>
                        ))}
                      </details>
                    </>
                  )}
                  <p>
                    {t("Góc với đáy", "Base angle")} ≈{" "}
                    {fmt(Math.acos(Math.min(1, Math.abs(unit(N)[2]))) / rad)}°
                  </p>
                  <p>
                    V(n·X ≤ d) ≈ {fmt(cut.volume)}
                    <br />
                    V(n·X ≥ d) ≈ {fmt(body.volume - cut.volume)}
                  </p>
                </>
              )}
            </>
          )}
        </aside>
      </div>
      <div className="read-switch">
        <button disabled={!index} onClick={() => go(index - 1)}>
          ↶ {t("Hoàn tác", "Undo")}
        </button>
        <button
          disabled={index === log.length - 1}
          onClick={() => go(index + 1)}
        >
          ↷ {t("Làm lại", "Redo")}
        </button>
        <button onClick={() => save(false)}>
          {t("Lưu hình", "Save solid")}
        </button>
        <button onClick={() => save(true)}>{t("Mở hình", "Load solid")}</button>
        {["SVG", "PNG", "PDF"].map((x) => (
          <button
            key={x}
            onClick={() => download(svg.current!, x).catch(() => say(problem))}
          >
            {x}
          </button>
        ))}
      </div>
      <small role="status">{msg}</small>
      <details>
        <summary>
          {t("Lịch sử", "History")} · {index + 1}/{log.length}
        </summary>
        {log.map((s, i) => (
          <div key={i}>
            <button aria-pressed={index === i} onClick={() => go(i)}>
              {i + 1}. {models[s.kind]} · {modes[s.mode]} · a={s.a}, h=
              {fmt(solid(s.kind, s.a, s.h).h)} ·{" "}
              {s.mode === 2
                ? s.ids.map((j) => names[j]).join("")
                : s.mode === 3
                  ? ""
                  : s.n.join(", ")}
            </button>
          </div>
        ))}
      </details>
      <details>
        <summary>
          {t(
            "Vì sao gấp đôi mọi chiều thì thể tích gấp tám?",
            "Why does doubling all dimensions multiply volume by eight?",
          )}
        </summary>
        <p>
          {t(
            "Thử lập phương cạnh 2 rồi cạnh 4. Mỗi lớp xếp được 2 × 2 khối nhỏ và có hai lớp. Với các khối ở đây, khi phóng theo tỉ số k > 0, đáy có hai chiều cùng nhân k nên diện tích nhân k². Chiều cao nhân k. Từ V = Bh với lăng trụ hoặc V = Bh/3 với hình chóp, thể tích nhân k³. Chỉ tăng cạnh đáy và giữ chiều cao thì sao?",
            "Try cube sides 2 and 4. Each layer fits 2 × 2 small cubes, with two layers. For scale k > 0, both base dimensions scale by k, hence base area B scales by k². Height scales by k. Thus V = Bh for prisms or Bh/3 for pyramids scales by k³. What if only the base changes?",
          )}
        </p>
      </details>
    </section>
  );
}
