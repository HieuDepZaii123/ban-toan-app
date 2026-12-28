import { useRef, useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { FillGauge } from "./FillGauge.tsx";
import type { Point as P } from "./cubeGeometry.ts";
import { download } from "./downloadDrawing.ts";

import { initialFigure } from "./figureDraft.ts";
import { FigureAddress } from "./FigureAddress.tsx";
import { dimension, validDimension } from "./dimensions.ts";
import { coneOpening, roundValues } from "./roundValues.ts";
import { StudyButton, diskStudy } from "./FigureStudy.tsx";

function validRound(fields:unknown): fields is number[] {
  return Array.isArray(fields) && fields.length===6 &&
    Number.isInteger(fields[0]) && fields[0]>=0 && fields[0]<=2 &&
    validDimension(fields[1]) && validDimension(fields[2]) &&
    fields.slice(3,5).every(v=>Number.isInteger(v) && v>=0 && v<=100) &&
    Number.isInteger(fields[5]) && fields[5]>=5 && fields[5]<=85;
}

export function RoundLab() {
  const vi = useLang() === "vi",
    t = (a: string, b: string) => (vi ? a : b);
  const [initial] = useState(()=>initialFigure("tron-xoay",[0,3,6,40,0,25],validRound));
  const [k, K] = useState(initial[0]!),
    [r, R] = useState(initial[1]!),
    [h, H] = useState(initial[2]!),
    [level, F] = useState(initial[3]!),
    [open, O] = useState(initial[4]!),
    [tilt, T] = useState(initial[5]!);
  const svg = useRef<SVGSVGElement>(null),
    [error, fail] = useState(false);
  const [message, say] = useState("");
  function save(load: boolean) {
    const key = "bt.round.v1";
    try {
      if (load) {
        const fields: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
        if (!validRound(fields)) throw Error();
        [K, R, H, F, O, T].forEach((set, i) => set(fields[i]!));
      } else
        localStorage.setItem(key, JSON.stringify([k, r, h, level, open, tilt]));
      say(
        load
          ? t("Đã mở khối.", "Solid loaded.")
          : t("Đã lưu khối trên thiết bị.", "Solid saved locally."),
      );
    } catch {
      say(t("Không thể lưu hoặc mở khối.", "Unable to save or load solid."));
    }
  }
  const labels = vi
    ? ["Hình trụ", "Hình nón", "Hình cầu"]
    : ["Cylinder", "Cone", "Sphere"];
  const f = level / 100,
    w = k === 2 ? 0 : open / 100,
    { V, S, l, radius, below } = roundValues(k, r, h, f);
  const pi = Math.PI,
    cos = Math.cos,
    sin = Math.sin;
  const cone = coneOpening(r, h, w);
  const rings: { p: P[]; color: string }[] = [];
  const sample = (fn: (a: number) => P) =>
    Array.from({ length: 121 }, (_, i) => fn(pi * (i / 60 - 1)));
  const ring = (rad: number, z: number) =>
    sample((a) => [rad * sin(a), -rad * cos(a), z]);
  const blue = "#6ebad2",
    green = "#42b3a0",
    orange = "#ff9f25";
  if (k === 2) {
    for (let i = -5; i <= 5; i++) {
      const u = (pi * i) / 12;
      rings.push({ p: ring(r * cos(u), r * sin(u)), color: blue });
    }
    for (let i = 0; i < 6; i++)
      rings.push({
        p: sample((a) => [
          r * sin(a) * cos((i * pi) / 6),
          r * sin(a) * sin((i * pi) / 6),
          r * cos(a),
        ]),
        color: "none",
      });
  } else if (k === 0) {
    // Preserve arc length as curvature decreases to zero.
    const edge = (z: number) =>
      sample((a) =>
        w === 1
          ? [r * a, 0, z]
          : [
              (r * sin(a * (1 - w))) / (1 - w),
              (r * (1 - cos(a * (1 - w)))) / (1 - w),
              z,
            ],
      );
    rings.push({ p: edge(0).concat(edge(h).reverse()), color: blue });
    for (const s of [-1, 1])
      rings.push({
        p: sample((a) => [
          r * sin(a),
          r * (1 - cos(a)) * cos((w * pi) / 2),
          (s === 1 ? h : 0) + s * r * (1 - cos(a)) * sin((w * pi) / 2),
        ]),
        color: green,
      });
  } else {
    // Cone slant length and arc length stay constant throughout opening.
    const { b, z, angle } = cone;
    const q = angle / (2 * pi);
    rings.push({
      p: [[0, 0, 0], ...sample((a) => [b * sin(a * q), -b * cos(a * q), -z])],
      color: blue,
    });
    rings.push({
      p: sample((a) => [
        r * sin(a),
        -b + r * (1 - cos(a)) * cos(pi * w),
        -z - r * (1 - cos(a)) * sin(pi * w),
      ]),
      color: green,
    });
  }
  if (!w)
    rings.push({
      p: sample((a) => [
        radius * sin(a),
        (k === 0 ? r : 0) - radius * cos(a),
        k === 2 ? r * (2 * f - 1) : k === 1 ? h * (f - 1) : h * f,
      ]),
      color: orange,
    });
  const angle = ((tilt * (1 - w) + (k === 1 ? 90 : 0) * w) * pi) / 180;
  const project = ([x, y, z]: P) =>
    [x, y * sin(angle) + z * cos(angle)] as const;
  const all = rings.flatMap((o) => o.p.map(project));
  const xs = all.map((p) => p[0]),
    ys = all.map((p) => p[1]),
    x = Math.min(...xs),
    y = Math.min(...ys),
    dx = Math.max(...xs) - x,
    dy = Math.max(...ys) - y;
  const scale = Math.min(500 / dx, 360 / dy);
  const pt = (p: P) => {
    const [u, v] = project(p);
    return [280 + (u - x - dx / 2) * scale, 210 - (v - y - dy / 2) * scale];
  };
  const range = (
    label: string,
    v: number,
    set: (x: number) => void,
    min = 0,
    max = 100,
    step = 1,
  ) => (
    <label>
      {label} · {v}
      <input
        type="range"
        step={step}
        value={v}
        min={min}
        max={max}
        onChange={(e) => set(+e.target.value)}
      />
    </label>
  );
  const num = (x: number) => +x.toFixed(4);
  return (
    <section className="geometryStudio">
      <StudyButton data={{title:labels[k]!,given:"r = "+r+(k===2?"":" · h = "+h),
        tasks:[["V",V,["πr²h","πr²h/3","4πr³/3"][k]!],["S",S,["2πr(r+h)","πr(r+√(r²+h²))","4πr²"][k]!]]}}/>
      <StudyButton data={diskStudy(t("Mặt cắt tròn","Circular section"),radius)}/>
      <div className="read-switch">
        {labels.map((s, i) => (
          <button
            key={s}
            aria-pressed={k === i}
            onClick={() => {
              K(i);
              O(0);
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="studioGrid">
        <div>
          <svg
            viewBox="0 0 560 420"
            width="100%"
            ref={svg}
            role="img"
            aria-label={labels[k]}
          >
            <rect width="560" height="420" fill="#f2f7fa" />
            {rings.map(({ p, color }, i) => (
              <polygon
                key={i}
                points={p.map(pt).join(" ")}
                fill={color}
                stroke={color === orange ? "#a84f08" : "#165471"}
                strokeWidth={color === orange ? 2 : 1.2}
                fillOpacity={color === orange ? 0.8 : k === 2 ? 0.04 : 0.42}
              />
            ))}
            {!w &&
              k !== 2 &&
              [-1, 1].map((s) => (
                <polyline
                  key={s}
                  points={[
                    [s * r, k === 0 ? r : 0, k === 0 ? 0 : -h] as P,
                    [
                      k === 0 ? s * r : 0,
                      k === 0 ? r : 0,
                      k === 0 ? h : 0,
                    ] as P,
                  ]
                    .map(pt)
                    .join(" ")}
                  stroke="#165471"
                />
              ))}
          </svg>
          <div className="read-switch">
            <button onClick={() => save(false)}>
              {t("Lưu khối", "Save round solid")}
            </button>
            <button onClick={() => save(true)}>
              {t("Mở khối", "Load round solid")}
            </button>
            {["SVG", "PNG", "PDF"].map((x) => (
              <button
                key={x}
                onClick={() =>
                  download(svg.current!, x).catch(() => fail(true))
                }
              >
                {x}
              </button>
            ))}
          </div>
          <FigureAddress tool="tron-xoay" values={[k,r,h,level,open,tilt]} />
          <small role="status">{message}</small>
          {error && (
            <p role="alert">{t("Xuất hình thất bại", "Export failed")}</p>
          )}
        </div>
        <aside>
          {range(t("Bán kính r", "Radius r"), r, R, dimension.min, dimension.max, dimension.step)}
          {k !== 2 && range(t("Chiều cao h", "Height h"), h, H, dimension.min, dimension.max, dimension.step)}
          {!w &&
            range(
              t("Độ cao mặt cắt (%)", "Slice height (%)"),
              level,
              F,
              0,
              100,
            )}
          {k !== 2 ? (
            range(t("Khai triển (%)", "Unfold (%)"), open, O, 0, 100)
          ) : (
            <p>
              {t(
                "Mặt cầu có độ cong Gauss dương, nên không thể trải phẳng mà giữ nguyên mọi độ dài trên mặt.",
                "A sphere has positive Gaussian curvature and cannot be flattened while preserving all surface lengths.",
              )}
            </p>
          )}
          {w < 1 && range(t("Góc nhìn (°)", "Elevation (°)"), tilt, T, 5, 85)}
          <p>
            V = {["πr²h", "πr²h/3", "4πr³/3"][k]} ≈ {num(V)}
            <br />S = {["2πr(r+h)", "πr(r+ℓ)", "4πr²"][k]} ≈ {num(S)}
          </p>
          {w ? (
            <p>
              {k === 0
                ? t("Mặt bên là hình chữ nhật", "Lateral rectangle") +
                  " 2πr × h"
                : t("Khi trải phẳng, hình quạt có", "The flat sector has") +
                  " ℓ ≈ " +
                  num(l) +
                  ", α = 360°r/ℓ ≈ " +
                  num((360 * r) / l) +
                  "°"}
              {k === 1 && <>
                <br />{t("Độ dài cung", "Arc length")} = 2πr ≈ {num(2 * pi * r)}
                {w < 1 && <><br />{t("Góc cung hiện tại", "Current rim angle")} ≈ {num(cone.angle * 180 / pi)}°</>}
              </>}
            </p>
          ) : (
            <p>
              {t("Bán kính thiết diện", "Slice radius")} ≈ {num(radius)}
              <br />S ≈ {num(pi * radius ** 2)}
              <br />
              {t("Thể tích dưới / trên", "Volume below / above")} ≈ {num(below)}{" "}
              / {num(V - below)}
            </p>
          )}
        </aside>
      </div>
      {!w && <FillGauge vi={vi} k={k} level={level} onApply={F}/>}
    </section>
  );
}
