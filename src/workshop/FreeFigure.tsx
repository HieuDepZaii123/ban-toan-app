import {DeepSearch} from "./DeepSearch.tsx";
import {DiameterPractice} from "./DiameterPractice.tsx";
import {LeanFigureCheck} from "./LeanFigureCheck.tsx";
import {WrittenProof} from "./WrittenProof.tsx";
import {isLeanKind, prepareLean} from "./leanCheck.ts";
import type {Auxiliary} from "./auxiliary.ts";
import { useMemo, useState } from "react";
import { ReasoningPanel } from "./ReasoningPanel.tsx";
import {QuadReview} from "./QuadReview.tsx";
import {GeometryGuide} from "./GeometryGuide.tsx";
import {classifyQuad} from "./quadrilateral.ts";
import { useLang } from "../ui/useLang.ts";
import {
  boardDeductions,
  constructionIssue,
  discoverProperties,
  examine,
  polygon,
  probeCounterexample,
  type DiscoveredProperty,
} from "./analyzeFigure.ts";
import { arity, relations, type Relation } from "./symbolic.ts";
import type { FigureLink, Named } from "./linkedFigures.ts";
import { intersectLines, midpoint, ninePoints, type Pt } from "./plane.ts";
import { diagrams, extended, guidance, reasons } from "./theoremGoals.ts";

import { examples, prepareExample, type Example, type ExampleBoard } from "./theoremExamples.ts";

type Props = {
  board: ExampleBoard;
  pristine: boolean;
  scale: number;
  example: () => string[];
  loadExample: (board: ExampleBoard | null) => void;
  join: (names: string[], withMids: boolean) => string[];
};

function sharedVertex(path: Named[], links: FigureLink[]) {
  if (path.length !== 4) return null;
  const [m, n, p, r] = path as [Named, Named, Named, Named];
  const pair = (name: string) => links.find((l) => l.shape === "mid" && l.outputs.M === name)?.anchors;
  const x = pair(m.name),
    y = pair(n.name);
  if (!x?.includes(p.name) || !y?.includes(r.name)) return null;
  return x.find((name) => name !== p.name && name !== r.name && y.includes(name)) ?? null;
}

type SupportGeometry = {
  pedal?: { points: Named[]; sides: number[][] };
  triangle?: Named[];
  outline?: Named[];
} & ({ center: Named; radius: number } | { center?: undefined; radius?: undefined });

function supportGeometry(
  kind: Relation | "polygon",
  path: Named[],
  links: FigureLink[],
  board: Map<string, Named>,
): SupportGeometry | undefined {
  const linkedCircle = (names: string[]) => {
    const circles = new Map<string, Set<string>>();
    for (const link of links) {
      if (link.shape !== "lineCircle") continue;
      const [, , center, rim] = link.anchors;
      if (!center || !rim) continue;
      const key = JSON.stringify([center, rim]);
      const hits = circles.get(key) ?? new Set([rim]);
      for (const name of Object.values(link.outputs)) hits.add(name);
      circles.set(key, hits);
      if (names.every(n => hits.has(n))) {
        const o = board.get(center), r = board.get(rim);
        if (o && r) return { center: o, radius: Math.hypot(r.x - o.x, r.y - o.y) };
      }
    }
    return undefined;
  };
  // Only show a supporting circle or triangle when the selected lines
  // actually come from those constructions, never from a numerical fit.
  if (kind === "collinear" && path.length === 3) {
    const feet = path.map(pt => links.find(l => l.shape === "perp" && l.outputs.H === pt.name));
    const from = feet[0]?.anchors[2];
    if (from && feet.every(l => l?.anchors[2] === from)) {
      const sides = feet.map(l => l!.anchors.slice(0,2));
      const vertices = [...new Set(sides.flat())];
      if (vertices.length === 3 && new Set(sides.map(s => s.sort().join(":"))).size === 3 &&
        [...vertices, from].every(n => board.has(n))) {
        const names = [...vertices, from];
        const circle = linkedCircle(names);
        const pedal = {
          points: names.map(n => board.get(n)!),
          sides: sides.map(side => side.map(name => vertices.indexOf(name))),
        };
        return circle ? { pedal, ...circle } : { pedal };
      }
    }
  }
  if (kind === "parallelogram" && path.length === 4) {
    const edges = path.map((p) => links.find((l) => l.shape === "mid" && l.outputs.M === p.name)?.anchors);
    const corners = edges.map((edge, i) => edge?.find((n) => edges[(i + 3) % 4]?.includes(n)));
    if (new Set(corners).size === 4 && corners.every((n) => n && board.has(n))) {
      return { outline: corners.map((n) => board.get(n!)!) };
    }
  }
  if (kind === "ptolemy" || kind === "angle") {
    return linkedCircle(path.map(p => p.name));
  }
  if (kind === "product") {
    const secant = (i: number) =>
      links.find(
        (l) =>
          l.shape === "lineCircle" &&
          l.anchors.slice(0, 2).includes(path[0]!.name) &&
          l.outputs.P &&
          l.outputs.Q &&
          [path[i]!, path[i + 1]!].every((p) => Object.values(l.outputs).includes(p.name)),
      );
    const first = secant(1),
      second = secant(3);
    if (first && second && first.anchors[2] === second.anchors[2] && first.anchors[3] === second.anchors[3]) {
      const o = board.get(first.anchors[2]!),
        r = board.get(first.anchors[3]!);
      if (o && r) return { center: o, radius: Math.hypot(o.x - r.x, o.y - r.y) };
    }
  }
  if (kind === "concurrent") {
    const anchors = new Set<string>();
    for (const i of [0, 2, 4]) {
      const pair = [path[i]!.name, path[i + 1]!.name];
      const source = links.find((l) => {
        if (l.shape === "mediatrix") return pair.every((n) => n === l.outputs.P || n === l.outputs.M);
        const target =
          l.shape === "mid"
            ? l.outputs.M
            : l.shape === "perp"
              ? l.outputs.H
              : l.shape === "bisect"
                ? l.outputs.D
                : null;
        return target && pair.includes(target);
      });
      if (!source) return;
      for (const n of source.anchors) anchors.add(n);
    }
    const triangle = [...anchors].map((n) => board.get(n)!);
    if (triangle.length === 3 && triangle.every(Boolean)) return { triangle };
  }
}

function angleArc(a: Named, b: Named, c: Named) {
  const u = { x: a.x - b.x, y: a.y - b.y };
  const v = { x: c.x - b.x, y: c.y - b.y };
  const du = Math.hypot(u.x, u.y), dv = Math.hypot(v.x, v.y);
  const cross = u.x * v.y - u.y * v.x;
  const r = Math.min(19, du / 3, dv / 3);
  if (r < 2 || Math.abs(cross) <= 1e-9 * du * dv) return null;
  return `M${b.x + u.x * r / du} ${b.y + u.y * r / du} A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${b.x + v.x * r / dv} ${b.y + v.y * r / dv}`;
}

// Only annotate constructed perpendiculars. Leave the corner blank if either
// ray is too short at this zoom, or the drawing no longer has a right angle.
function rightAngle(a: Pt, at: Pt, b: Pt) {
  const x = a.x - at.x, y = a.y - at.y, u = b.x - at.x, v = b.y - at.y;
  const s = Math.hypot(x,y), t = Math.hypot(u,v);
  const r = Math.min(8, s / 3, t / 3);
  if (r < 4 || Math.abs(x*u + y*v) > 1e-8*s*t) return null;
  const dx = x*r/s, dy = y*r/s, du = u*r/t, dv = v*r/t;
  return <path className="rightAngleMark" fill="none" stroke="currentColor" strokeWidth="1.5"
    d={`M${at.x+dx} ${at.y+dy} l${du} ${dv} l${-dx} ${-dy}`}/>;
}

function PedalLeg({ foot, source, a, b }: { foot: Pt; source: Pt; a: Pt; b: Pt }) {
  const [near, far] = Math.hypot(a.x-foot.x, a.y-foot.y) <= Math.hypot(b.x-foot.x, b.y-foot.y)
    ? [a,b] : [b,a];
  const outside = (a.x-foot.x)*(b.x-foot.x) + (a.y-foot.y)*(b.y-foot.y) > 1e-6;
  return <g stroke="currentColor" strokeWidth="1.5" fill="none">
    {outside && <line className="sideExtension" x1={near.x} y1={near.y} x2={foot.x} y2={foot.y} strokeDasharray="3 3"/>}
    <line x1={foot.x} y1={foot.y} x2={source.x} y2={source.y} strokeDasharray="4 3"/>
    {rightAngle(source, foot, far)}
  </g>;
}

// Labels on the Euler line and on projections can be closer than one glyph.
function placeLabels(points: Named[], obstacles: Pt[]) {
  const boxes: Array<{x: number; y: number; width: number}> = [];
  return points.filter((p,i) => points.findIndex(q => p.name === q.name) === i).map(p => {
    const width = Math.max(8, p.name.length * 4.8);
    const angle = Math.atan2(p.y - 119, p.x - 180);
    let best = { x: p.x, y: p.y, cost: Infinity };
    candidates: for (const radius of [17, 25, 35, 46]) {
      for (const step of [0,1,-1,2,-2,3,-3,4]) {
        const theta = angle + step * Math.PI / 4;
        const x = Math.min(356-width, Math.max(4+width, p.x + radius*Math.cos(theta)));
        const y = Math.min(226, Math.max(12, p.y + radius*Math.sin(theta)));
        let cost = radius + Math.abs(step);
        for (const q of obstacles) if (Math.abs(q.x-x) < width+5 && Math.abs(q.y-y) < 14) cost += 100;
        for (const q of boxes) if (Math.abs(q.x-x) < width+q.width+2 && Math.abs(q.y-y) < 18) cost += 200;
        if (cost < best.cost) best = {x,y,cost};
        if (cost === 17) break candidates;
      }
    }
    boxes.push({...best,width});
    return {p, tag: best};
  });
}

function Sketch({
  support,
  example,
  path,
  kind,
  label,
  extra,
}: {
  path: Named[];
  kind: Relation | "polygon";
  support?: ReturnType<typeof supportGeometry>;
  example?: Example | undefined;
  label: string;
  extra?: Named;
}) {
  const all = [
    ...path,
    ...(extra ? [extra] : []),
    ...(support?.outline ?? []),
    ...(support?.triangle ?? []),
    ...(support?.pedal?.points ?? []),
    ...(support?.center ? [support.center] : []),
  ];
  const xs = all.map((p) => p.x),
    ys = all.map((p) => p.y);
  const disk = kind === "thales" || kind === "euler" ? [3, 0, 1]
    : kind === "ninePoint" ? [5, 0, .5]
    : ["circle","tangent","twoTangents","polar","inverse","equalChords"].includes(kind) ? [0,1,1] : null;
  const origin = disk ? path[disk[0]!] : undefined;
  const rim = disk ? path[disk[1]!] : undefined;
  const base = kind === "ninePoint" ? path[3] : origin;
  const radius = base && rim && disk ? Math.hypot(base.x-rim.x, base.y-rim.y) * disk[2]! : 0;
  if (origin) {
    xs.push(origin.x - radius, origin.x + radius);
    ys.push(origin.y - radius, origin.y + radius);
  }
  if (support?.center) {
    const { center: o, radius: r } = support;
    xs.push(o.x - r, o.x + r);
    ys.push(o.y - r, o.y + r);
  }
  const hit =
    kind === "ceva" && path.length === 6
      ? intersectLines(path[0]!, path[3]!, path[1]!, path[4]!)
      : kind === "concurrent" && path.length === 6
        ? intersectLines(path[0]!, path[1]!, path[2]!, path[3]!)
        : null;
  const showHit =
    hit &&
    Math.hypot(hit.x - path[0]!.x, hit.y - path[0]!.y) <=
      2 * Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  if (showHit) {
    xs.push(hit.x);
    ys.push(hit.y);
  }
  const x = Math.min(...xs),
    y = Math.min(...ys);
  const w = Math.max(...xs) - x,
    h = Math.max(...ys) - y;
  const f = Math.min(284 / Math.max(w, 1), 174 / Math.max(h, 1));
  const project = (p: Pt) => ({
    x: 180 + f * (p.x - x - w / 2),
    y: 119 + f * (p.y - y - h / 2),
  });
  const pts = all.map(p => ({...project(p), name: p.name}));
  const nine = kind === "ninePoint" ? ninePoints(pts[0]!,pts[1]!,pts[2]!,pts[4]!) : [];
  const tags = placeLabels(pts, [...pts, ...nine]);
  const crossing = showHit ? { x: 180 + f * (hit.x - x - w / 2), y: 119 + f * (hit.y - y - h / 2) } : null;
  const pair = (p: Named) => p.x + "," + p.y;
  const loop = kind === "polygon" || kind === "cyclic";
  const mids = pts.map((p, i) => midpoint(p, pts[(i + 1) % pts.length]!));
  return (
    <svg viewBox="0 0 360 238" role="img" aria-label={label}>
      {support?.outline && (
        <polygon points={pts.slice(-4).map(pair).join(" ")} fill="none"
          stroke="currentColor" strokeDasharray="5 3" strokeWidth="1.6" />
      )}
      {support?.triangle && (
        <polygon
          points={pts.slice(-3).map(pair).join(" ")}
          stroke="currentColor"
          strokeOpacity=".55"
          fill="none"
          strokeDasharray="5 3"
          strokeWidth="1.6"
        />
      )}
      {support?.center && (
        <circle
          className="supportCircle"
          cx={pts.at(-1)!.x}
          cy={pts.at(-1)!.y}
          r={support.radius * f}
          stroke="currentColor"
          strokeOpacity=".65"
          fill="none"
          strokeWidth="1.6"
        />
      )}
      {extra && (
        <polyline
          points={[pts[2]!, pts[4]!, pts[3]!].map(pair).join(" ")}
          fill="none"
          stroke="currentColor"
          strokeDasharray="5 4"
          strokeWidth="1.6"
        />
      )}
      {origin && radius > 0 && (
        <circle cx={project(origin).x} cy={project(origin).y} r={radius * f}
          stroke="var(--accent)" strokeOpacity=".75" strokeWidth="1.8" fill="none" />
      )}
      {support?.pedal && (
        <g stroke="currentColor" strokeWidth="1.5" fill="none" strokeOpacity=".7">
          <polygon points={pts.slice(3,6).map(pair).join(" ")} />
          {support.pedal.sides.map(([a,b],i) => (
            <PedalLeg key={i} foot={pts[i]!} source={pts[6]!} a={pts[3+a!]!} b={pts[3+b!]!}/>
          ))}
        </g>
      )}
      {extended(kind) ? (
        <>
          {diagrams[kind].map((indices, i) => {
            const line = [...indices].map((index) => pts[Number(index)]!);
            const color =
              ["var(--accent)", "var(--clay)", "currentColor"][i] ??
              (kind === "ceva" ? "var(--clay)" : "var(--accent)");
            const start = line[0]!,
              end = line[1]!;
            const dx = end.x - start.x,
              dy = end.y - start.y,
              length = Math.hypot(dx, dy);
            const arc = kind === "angle" && line.length === 3
              ? angleArc(start, end, line[2]!)
              : null;
            const along =
              crossing && length
                ? ((crossing.x - start.x) * dx + (crossing.y - start.y) * dy) / length ** 2
                : 0;
            const projected = { x: start.x + along * dx, y: start.y + along * dy };
            return (
              <g key={indices} stroke={color} strokeWidth="2.5" strokeLinejoin="round">
                <polyline
                  points={line.map(pair).join(" ")}
                  fill={indices.length === 4 ? color : "none"}
                  fillOpacity=".08"
                />
                {arc && <path d={arc} fill="none" strokeWidth="2" />}
                {crossing && line.length === 2 && (along < 0 || along > 1) && (
                  <line
                    x1={along < 0 ? start.x : end.x}
                    y1={along < 0 ? start.y : end.y}
                    x2={projected.x}
                    y2={projected.y}
                    strokeDasharray="4 4"
                  />
                )}
              </g>
            );
          })}
          {crossing && (
            <circle
              cx={crossing.x}
              cy={crossing.y}
              r="4"
              stroke="var(--plot-bg)"
              strokeWidth="1.5"
              fill="currentColor"
            />
          )}
        </>
      ) : kind === "collinear" ? (
        <polyline points={pts.slice(0,3).map(pair).join(" ")} stroke="var(--accent)" strokeWidth="2.6" fill="none"/>
      ) : loop ? (
        <polygon
          points={pts.map(pair).join(" ")}
          stroke="var(--accent)"
          strokeWidth="2.4"
          fill="var(--accent)"
          fillOpacity=".07"
        />
      ) : (
        <>
          <polyline
            points={pts.slice(0, 2).map(pair).join(" ")}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
          />
          {pts.length >= 4 && (
            <polyline
              points={pts.slice(2, 4).map(pair).join(" ")}
              stroke="var(--clay)"
              strokeWidth="3"
              fill="none"
            />
          )}
        </>
      )}
      {kind === "polygon" && (
        <polygon
          points={mids.map((p) => p.x + "," + p.y).join(" ")}
          strokeDasharray="5 4"
          strokeWidth="2"
          stroke="var(--clay)"
          fill="none"
        />
      )}
      {example === "thales" && rightAngle(pts[0]!, pts[2]!, pts[1]!)}
      {example === "perpBisector" && rightAngle(pts[0]!, pts[3]!, pts[1]!)}
      {(example === "twoTangents" || example === "polar") && <>
        {rightAngle(pts[0]!, pts[3]!, pts[2]!)}
        {rightAngle(pts[0]!, pts[4]!, pts[2]!)}
        {example === "polar" && rightAngle(pts[0]!, pts[5]!, pts[3]!)}
      </>}
      {example === "equalChords" && [1,3].map(i => (
        <PedalLeg key={i} foot={mids[i]!} source={pts[0]!} a={pts[i]!} b={pts[i+1]!}/>
      ))}
      {nine.map((p, i) => (
        <circle key={i} className="ninePointMark" cx={p.x} cy={p.y} r="3.6"
          stroke="var(--plot-bg)" strokeWidth="1.3" fill={i < 3 ? "var(--accent)" : i < 6 ? "var(--clay)" : "currentColor"} />
      ))}
      {tags.map(({p,tag}) => (
          <g key={p.name} fill="currentColor">
            {Math.hypot(tag.x-p.x,tag.y-p.y) > 19 &&
              <line x1={p.x} y1={p.y} x2={tag.x} y2={tag.y} stroke="currentColor" strokeOpacity=".55" />}
            <circle cx={p.x} cy={p.y} r="3.8" />
            <text
              x={tag.x}
              y={tag.y + 5}
              fontSize="14"
              textAnchor="middle"
              fontWeight="bold"
              paintOrder="stroke"
              stroke="var(--plot-bg)"
              strokeWidth="4"
            >
              {p.name}
            </text>
          </g>
        ))}
    </svg>
  );
}

const explanations = {
  ...reasons,
  parallel: [
    "Hai hướng khác 0 có định thức bằng 0 thì cùng phương. Để hai đường song song phân biệt, điểm thứ ba phải nằm ngoài đường thứ nhất.",
    "Zero determinant means the two nonzero directions are proportional. For distinct parallel lines, the third point must be off the first line.",
  ],
  perpendicular: [
    "Hai vectơ khác 0 vuông góc khi và chỉ khi tích vô hướng bằng 0.",
    "Two nonzero vectors are perpendicular exactly when their dot product vanishes.",
  ],
  equal: [
    "Độ dài không âm nên có thể so sánh bình phương độ dài bằng tích vô hướng.",
    "Lengths are nonnegative, so it suffices to compare their squares using dot products.",
  ],
  half: [
    "Hai độ dài dương. Bình phương hai vế biến hệ số 2 thành 4.",
    "Both lengths are positive. Squaring the equality turns the factor 2 into 4.",
  ],
  midpoint: [
    "Lấy điểm đầu làm gốc. Vectơ tới trung điểm bằng nửa vectơ tới điểm cuối.",
    "With the first point as origin, the midpoint vector is half the vector to the second point.",
  ],
  collinear: [
    "Hai vectơ chung gốc có định thức bằng 0 thì cùng phương, nên ba điểm thẳng hàng.",
    "Two vectors from the same origin with zero determinant are proportional, so the three points lie on a line.",
  ],
  circle: [
    "Chọn tâm, một điểm trên đường tròn rồi điểm cần xét. Khoảng cách từ điểm đó đến tâm phải bằng bán kính.",
    "Choose the center, a radius point, then the test point. Its distance from the center must equal the radius.",
  ],
  cyclic: [
    "Lấy điểm đầu làm gốc. Nếu ba điểm đầu không thẳng hàng, đường tròn qua chúng có dạng x² + y² = ux + vy với u, v duy nhất. Ba hàng ứng với ba điểm sau có định thức bằng 0 khi và chỉ khi điểm cuối cũng thỏa phương trình.",
    "Take the first point as origin. For three non-collinear initial points their circle has equation x² + y² = ux + vy with unique u, v. The rows for the other three points have zero determinant exactly when the last point also satisfies it.",
  ],
} as const;

export function Verdict({
  kind,
  path,
  allPoints,
  links,
  db,
}: {
  kind: Relation;
  path: Named[];
  allPoints: Named[];
  db: ReturnType<typeof boardDeductions>;
  links: FigureLink[];
}) {
  const lang = useLang() === "vi" ? 0 : 1;
  const t = (vi: string, en: string) => (lang === 0 ? vi : en);
  const signature=JSON.stringify([kind,path,links]);
  const [deep,remember]=useState<{signature:string;plan:Auxiliary}|null>(null);
  const base=useMemo(()=>examine(kind,path,links,db),[kind,path,links,db]);
  const found=deep?.signature===signature?deep.plan:null;
  const result=found&&base?{...base,status:"proved" as const,synthetic:found.steps,auxiliary:found}:base;
  // The classical proof panel needs a convex quadrilateral. The general
  // inequality and the exact equality test need only four points.
  if (!result && kind === "ptolemy" && path.length === 4)
    return <LeanFigureCheck kind={kind} path={path} links={links} points={allPoints}/>;
  if (!result)
    return (
      <p role="status">
        {t("Kiểm tra lại điều kiện dựng hình.", "Check the construction conditions.")}{" "}
        {constructionIssue(kind,path,lang===0) ?? (extended(kind)
          ? guidance[kind][lang]
          : kind === "parallel"
            ? t("Điểm thứ ba phải nằm ngoài đường thứ nhất.", "The third point must lie off the first line.")
            : kind === "cyclic"
              ? t(
                  "Cần bốn điểm phân biệt và ba điểm đầu không thẳng hàng.",
                  "Use four distinct points with the first three non-collinear.",
                )
              : t("Tránh điểm trùng hoặc quá sát nhau.", "Avoid coincident or nearly coincident points."))}
      </p>
    );
  const { goal, formula, proof, synthetic, status, error } = result;
  const fmt = (v: number) => v.toLocaleString(lang === 0 ? "vi-VN" : "en-US", { maximumSignificantDigits: 5 });
  const title = kind === "cyclic" ? goal + t(" đồng viên", " are concyclic") : goal;
  const joint = (kind === "half" || kind === "parallel") && sharedVertex(path, links);
  const [m, n, p, r] = path.map((point) => point.name) as [string, string, string, string];
  const probe =
    status === "observed"
      ? probeCounterexample(
          kind,
          path.map((pt) => pt.name),
          allPoints,
          links,
        )
      : null;
  return (
    <section>
      <h3>{title}</h3>
      <p className={"proofResult " + status} role="status">
        {status === "proved"
          ? t("Đã chứng minh từ cách dựng", "Proved from the construction")
          : status === "observed"
            ? t("Khớp số đo, chưa có chứng minh tổng quát", "Numerical match only, no general proof")
            : t("Số đo hiện tại không khớp", "Current measurements disagree")}
      </p>
      {status==="observed" && result.snapshot===false && <p>{t("Chỉ khớp trong sai số. Tọa độ đã lưu không thỏa đẳng thức chính xác.","Within tolerance only. Stored coordinates fail exact equality.")}</p>}
      {base && base.status!=="different" && base.snapshot!==false && links.length>0 &&
        ["parallel","perpendicular","circle","cyclic","midpoint","collinear","equal","half"].includes(kind) &&
        <DeepSearch key={"search:"+signature} kind={kind} links={links} path={path}
          depth={base.auxiliary?3:1} accept={plan=>remember({signature,plan})}/>}
      {base?.auxiliary?.radius && <DiameterPractice key={"diameter:"+signature} plan={base.auxiliary} vi={lang===0}/>}
      {result.auxiliary && <details className="tool-card">
        <summary>{t("Xem đường phụ và chứng minh","Show auxiliary construction and proof")}</summary>
        {result.auxiliary.strategy && <p><strong>{t("Vì sao dựng thêm?","Why this construction?")}</strong>{" "}{lang===0?result.auxiliary.strategy.vi:result.auxiliary.strategy.en}</p>}
        <AuxSketch plan={result.auxiliary} path={path}/>
        <ol style={{overflowWrap:"anywhere"}}>{result.auxiliary.steps.map((s,i)=><li key={i}>{lang===0?s.vi:s.en}</li>)}</ol>
      </details>}
      {base?.alternative && <details className="tool-card">
        <summary>{t("Cách khác bằng đường phụ nối hai điểm","Alternative proof with a connecting line")}</summary>
        <AuxSketch plan={base.alternative} path={path}/>
        <ol style={{overflowWrap:"anywhere"}}>{base.alternative.steps.map((s,i)=><li key={i}>{lang===0?s.vi:s.en}</li>)}</ol>
      </details>}
      <ReasoningPanel result={result} path={path} links={links} probe={probe} />
      {result.signedRatios ? (
        <p className="signedRatios">
          {t("Tỉ số có hướng", "Signed ratios")}{" "}
          <strong>
            {result.signedRatios.map((v) => v < 0 ? "(" + fmt(v) + ")" : fmt(v)).join(" · ")}
            {" ≈ "}{fmt(result.signedRatios.reduce((a, b) => a * b, 1))}
          </strong>
          <br />
          {t("Tỉ số âm ứng với điểm nằm ngoài đoạn.", "A negative ratio means the point lies outside the segment.")}
        </p>
      ) : (kind === "ceva" || kind === "menelaus") && (
        <p>{t("Có điểm nằm lệch đường chứa cạnh. Hãy kiểm tra thứ tự sáu điểm.",
              "A point lies off its side line. Check the order of the six points.")}</p>
      )}
      {status === "proved" && synthetic && synthetic!==result.auxiliary?.steps && synthetic.length > 0 && (
        <div className="syntheticProof">
          <strong>{t("Lập luận hình học từng bước", "Step-by-step geometric reasoning")}</strong>
          <ol>
            {synthetic.map((step, idx) => (
              <li key={idx}>{lang === 0 ? step.vi : step.en}</li>
            ))}
          </ol>
        </div>
      )}
      <ol>
        <li>
          {status === "proved"
            ? synthetic && extended(kind)
              ? t("Hệ thức dùng để kiểm tra", "Verification formula")
              : explanations[kind][lang]
            : t("Điều kiện cần kiểm tra", "Check this condition")} <strong>{formula}</strong>.
        </li>
        {!!proof.trace.length && (
          <li>
            {proof.incidence
              ? t("Theo định nghĩa của phép dựng", "By construction")
              : t("Thay tọa độ theo thứ tự dựng.", "Substitute coordinates in construction order.")}
            {proof.trace.some((s) => s.includes("R(")) && " R(x, y) = (y, −x)."}
            <div className="proofTrace">
              {proof.trace.map((step) => (
                <span key={step}>{step}</span>
              ))}
            </div>
          </li>
        )}
        {status === "proved" && joint ? (
          <li>
            2({n} − {m}) = ({joint} + {r}) − ({p} + {joint}) = {r} − {p}.{" "}
            {kind === "half"
              ? t("Lấy độ dài hai vế được ", "Taking lengths gives ")
              : t(
                  "Khi hai đường phân biệt, hai vectơ cùng phương cho ",
                  "For distinct lines, proportional directions give ",
                )}
            <strong>{goal}</strong>.
          </li>
        ) : status === "proved" && proof.incidence ? (
          <li>
            {t(
              "Kết luận vẫn đúng khi di chuyển các điểm gốc, miễn phép dựng còn xác định.",
              "The result holds under all moves for which the construction remains defined.",
            )}
          </li>
        ) : status === "proved" && proof.zero ? (
          <li>
            {proof.inputs.length > 0
              ? t("Giữ tọa độ các điểm ", "Keep the coordinates of ") + proof.inputs.join(", ") + " "
              : ""}
            {t(
              "làm biến và chọn một điểm tự do làm gốc tọa độ. Sau khi quy đồng các mẫu khác 0 và dùng các phương trình của phép dựng để rút gọn, mọi hệ số ở tử đều bằng 0.",
              "as variables and choose a free point as the origin. Clearing nonzero denominators and simplifying with the construction equations leaves every numerator coefficient zero.",
            )}
            {proof.conditions.length > 0 && (
              <>
                {" "}
                {t("Điều kiện xác định:", "Domain conditions:")} {proof.conditions.join("; ")}.
              </>
            )}
          </li>
        ) : status === "proved" ? (
          <li>
            {t(
              "Kết luận được suy ra từ các tiên đề và định lý hình học của phép dựng.",
              "The result follows deductively from the construction axioms.",
            )}
          </li>
        ) : (
          <li>
            {t("Sai lệch chuẩn hóa", "Normalized residual")} ≈ {error.toExponential(2)} ·{" "}
            {t("ngưỡng thử", "tolerance")} 10⁻⁹.{" "}
            {probe?.unstable
              ? t(
                  `Thử dời ${probe.moved} theo vectơ (${probe.offset?.join(", ")}) trên bảng, sai lệch tăng lên ${probe.maxError.toExponential(2)}. Quan hệ không còn khớp sau khi dời điểm.`,
                  `Moving ${probe.moved} by (${probe.offset?.join(", ")}) on the board raises the residual to ${probe.maxError.toExponential(2)}. This suggests a coincidence at the current position.`,
                )
              : probe?.tested
                ? t(
                    "Chưa thấy sai lệch lớn qua các lần dời thử. Các phép thử này chưa đủ để chứng minh.",
                    "No large discrepancy was found in these trials. This does not prove the relation.",
                  )
                : t(
                    "Thử kéo một điểm gốc hoặc dùng điểm có liên kết.",
                    "Try moving a free point or using linked points.",
                  )}
          </li>
        )}
      </ol>
      {isLeanKind(kind) && <LeanFigureCheck kind={kind} path={path} links={links} points={allPoints}/>}
      {(["midpoint","equal","half","parallel","perpendicular","collinear","cyclic"] as Relation[]).includes(kind) &&
        path.length===arity(kind) && path.every(p=>p.name) &&
        new Set(path.map(p=>p.name)).size===path.length && (
        <WrittenProof
          key={"written:"+JSON.stringify([kind,path.map(p=>p.name),allPoints,links])}
          goal={{kind,names:path.map(p=>p.name)}}
          points={allPoints} links={links} db={db}/>
      )}
      {proof.limited ? (
        <p>
          {t(
            "Biểu thức vượt giới hạn khai triển. Chưa có kết luận từ phép biến đổi đại số.",
            "Expansion limit reached. The algebraic check is inconclusive.",
          )}
        </p>
      ) : (
        proof.incomplete &&
        !synthetic && (
          <p>
            {t(
              "Một số phép dựng chưa có quy tắc đại số. Các điểm đó được coi là biến tự do.",
              "Some constructions lack algebraic rules. Their outputs are treated as free variables.",
            )}
          </p>
        )
      )}
    </section>
  );
}

export function FreeFigure({ board, pristine, scale, example, loadExample, join }: Props) {
  const { points, links } = board;
  const [invalidDemo, setInvalidDemo] = useState(false);
  const lang = useLang() === "vi" ? 0 : 1;
  const t = (vi: string, en: string) => (lang === 0 ? vi : en);
  const [demo, setDemo] = useState<Example>("mid");
  const [loaded, setLoaded] = useState<{ id: Example; order: string[] } | null>(null);
  const [mode, change] = useState<"polygon" | Relation>("polygon");
  const [order, choose] = useState<string[] | null>(null);
  const [picks, pick] = useState<string[]>([]);
  const byName = new Map(points.map((p) => [p.name, p]));
  const names = points.map((p) => p.name);
  const boundary = order?.filter((s) => byName.has(s)) ?? names;
  const loop = mode === "polygon";
  const chosen = loop
    ? boundary
    : Array.from({ length: arity(mode) }, (_, i) =>
        byName.has(picks[i]!) ? picks[i]! : (names[i] ?? names[i % names.length]!),
      );
  const path = chosen.map((s) => byName.get(s)!).filter(Boolean);
  const joint = (mode === "half" || mode === "parallel") && sharedVertex(path, links);
  const poly = loop ? polygon(path, scale) : null;
  const roles: Partial<Record<Relation,string>> = {
    thales: "ABCM", isosceles: "ABC", perpBisector: "PABM", equalChords: "OABCD",
    midsegment: "ABCMN", twoTangents: "ORPTU", polar: "ORPTUH", inverse: "ORPQ",
    euler: "ABCOGH", ninePoint: "ABCOHN", leibniz: "ABCGP",
  };
  const roleOrder = mode !== "polygon" && roles[mode];
  const label = chosen.join(" · ");
  const activeExample = pristine && loaded && mode === examples[loaded.id][2] &&
    chosen.length === loaded.order.length && chosen.every((n,i) => n === loaded.order[i])
    ? loaded.id : undefined;
  const num = (v: number) => v.toLocaleString(lang === 0 ? "vi-VN" : "en-US", { maximumSignificantDigits: 6 });
  const db = useMemo(() => boardDeductions(points, links), [points, links]);
  const discovered = useMemo(
    () => (points.length >= 3 ? discoverProperties(points, links, 14, 6, db) : { proved: [], observed: [] }),
    [points, links, db],
  );

  const canDemo = !points.length || (loop && boundary.length === 3 && poly && !poly.issue);
  const selectedDemo = points.length && !examples[demo][3] ? "mid" : demo;
  const describe = (item: DiscoveredProperty) => {
    if (item.kind === "cyclic") return item.goal + t(" đồng viên", " are concyclic");
    // These statements have stricter hypotheses than the equal lengths
    // alone. Keep both actions and distinguish their proof paths.
    if (item.kind === "twoTangents") return t("Hai tiếp tuyến", "Two tangents") + " · " + item.goal;
    if (item.kind === "perpBisector") return t("Trung trực", "Perpendicular bisector") + " · " + item.goal;
    return item.goal;
  };
  const inspectDiscovered = (item: DiscoveredProperty) => {
    pick(item.names);
    change(item.kind);
  };

  return (
    <div className="freeFigure">
      <GeometryGuide/>
      <div className="read-switch">
        <button type="button" aria-pressed={loop} onClick={() => change("polygon")}>
          {t("Đa giác tự chọn", "Custom polygon")}
        </button>
        <button
          type="button"
          aria-pressed={!loop}
          onClick={() => {
            void prepareLean();
            if (loop) change("parallel");
          }}
        >
          {t("Kiểm tra quan hệ", "Check a relation")}
        </button>
        {pristine && (
          <button type="button" onClick={() => {
            loadExample(null);
            choose(null);
            pick([]);
            change("polygon");
            setInvalidDemo(false);
          }}>
            {t("Trở lại danh sách mẫu", "Back to examples")}
          </button>
        )}
        {!points.length && (
          <button
            type="button"
            onClick={() => {
              choose(example());
              change("polygon");
            }}
          >
            {t("Thử với 4 điểm", "Try four points")}
          </button>
        )}
      </div>
      {canDemo && (
        <div className="theoremExample">
          <label>
            {points.length
              ? t("Dùng tam giác đã chọn", "Use the selected triangle")
              : t("Thử một định lý", "Try a theorem")}
            <select value={selectedDemo} onChange={(e) => { setInvalidDemo(false); setDemo(e.target.value as Example); }}>
              {(Object.keys(examples) as Example[])
                .filter((k) => !points.length || examples[k][3])
                .map((k) => (
                  <option key={k} value={k}>
                    {examples[k][lang]}
                  </option>
                ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => {
              const plan = prepareExample(selectedDemo, board, points.length ? boundary : []);
              setInvalidDemo(!plan);
              if (!plan) return;
              setLoaded({id: selectedDemo, order: plan.order});
              loadExample(plan.board);
              pick(plan.order);
              change(examples[selectedDemo][2]);
            }}
          >
            {t("Dựng và chứng minh", "Construct and prove theorem")}
          </button>
          {invalidDemo && <p role="status">{selectedDemo === "euler"
            ? t("Cần tam giác có ba tâm O, G, H phân biệt. Với tam giác đều, ba tâm trùng nhau nên không xác định duy nhất đường Euler. Hình cũ được giữ nguyên.",
                "O, G and H must be distinct. In an equilateral triangle they coincide, so there is no unique Euler line. The previous drawing was kept.")
            : t("Không thể dựng mẫu với các điểm đã chọn. Hình cũ được giữ nguyên.",
                "The selected points do not define this example. The previous drawing was kept.")}</p>}
        </div>
      )}
      {!points.length ? (
        <p>
          {t(
            "Đặt các điểm trên bảng bên dưới hoặc thử với bốn điểm mẫu.",
            "Place points on the board below or try four sample points.",
          )}
        </p>
      ) : (
        <>
          <div className="construction-body">
            <div>
              {loop ? (
                <>
                  <p>
                    {t(
                      "Chọn các đỉnh theo thứ tự đi quanh hình. Bấm lại để bỏ một đỉnh.",
                      "Choose vertices in boundary order. Press again to remove a vertex.",
                    )}
                  </p>
                  <div className="read-switch pointOrder">
                    <button type="button" onClick={() => choose([])}>
                      {t("Chọn lại", "Clear order")}
                    </button>
                    <button type="button" onClick={() => choose(null)}>
                      {t("Tất cả", "All points")}
                    </button>
                    {names.map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={boundary.includes(s)}
                        onClick={() =>
                          choose(boundary.includes(s) ? boundary.filter((k) => k !== s) : [...boundary, s])
                        }
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <label>
                    {t("Tính chất cần xét", "Property to check")}
                    <select value={mode} onChange={(e) => change(e.target.value as Relation)}>
                      {(Object.keys(relations) as Relation[]).map((k) => (
                        <option key={k} value={k}>
                          {relations[k][lang]}
                        </option>
                      ))}
                    </select>
                  </label>
                  {extended(mode) && <p>{guidance[mode][lang]}</p>}
                  <div className={"construction-picks" + (chosen.length > 4 ? " manyPoints" : "")}>
                    {chosen.map((value, i) => (
                      <label key={i}>
                        {t("Điểm ", "Point ")}
                        {i + 1}{roleOrder && <> · {roleOrder[i]}</>}
                        <select
                          aria-label={t("Điểm ", "Point ") + (i+1)}
                          value={value}
                          onChange={(e) => pick(chosen.map((v, j) => (i === j ? e.target.value : v)))}
                        >
                          {names.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                </>
              )}
              <p>
                <strong>{activeExample && <span className="theoremTitle">{examples[activeExample][lang]}</span>}
                  {activeExample && " · "}{label}</strong>
              </p>
              {path.length > 1 && (
                <Sketch
                  path={path}
                  example={activeExample}
                  extra={joint ? byName.get(joint) : undefined}
                  support={supportGeometry(mode, path, links, byName)}
                  kind={mode}
                  label={(loop ? t("Đa giác ", "Polygon ") : relations[mode][lang] + " ") + label}
                />
              )}
              {mode === "ninePoint" && <p className="nineLegend">
                <span>{t("Trung điểm cạnh", "Side midpoints")}</span>
                <span>{t("Trung điểm nối đỉnh với trực tâm", "Vertex–orthocenter midpoints")}</span>
                <span>{t("Chân đường cao", "Altitude feet")}</span>
              </p>}
              {poly && !poly.issue && (
                <>
                  <p>{t("Nét đứt nối các trung điểm cạnh.", "The dashed path joins the side midpoints.")}</p>
                  <div className="read-switch">
                    <button
                      type="button"
                      onClick={() => {
                        choose(boundary);
                        join(boundary, false);
                      }}
                    >
                      {t("Nối các đỉnh trên bảng", "Connect on board")}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const mid = join(boundary, true);
                        choose(boundary);
                        pick([mid[0]!, mid[1]!, boundary[0]!, boundary[2]!]);
                        change("half");
                      }}
                    >
                      {t("Dựng và chứng minh đường trung bình", "Build and prove a midsegment")}
                    </button>
                  </div>
                </>
              )}
            </div>
            {!loop ? (
              <Verdict db={db} kind={mode} path={path} allPoints={points} links={links} />
            ) : (
              poly &&
              (poly.issue ? (
                <p role="status">
                  {
                    {
                      input: t("Cần ít nhất ba đỉnh hợp lệ.", "Choose at least three valid vertices."),
                      duplicate: t(
                        "Có hai đỉnh trùng hoặc quá sát nhau.",
                        "Two vertices coincide or are too close.",
                      ),
                      flat: t(
                        "Ba đỉnh liên tiếp gần thẳng hàng. Hãy bỏ đỉnh thừa hoặc kéo điểm.",
                        "Three consecutive vertices are nearly collinear. Remove one or move a point.",
                      ),
                      crossing: t(
                        "Các cạnh tự cắt hoặc chạm nhau. Chọn lại thứ tự đỉnh trước khi tính diện tích.",
                        "Edges cross or touch. Reorder the vertices before computing area.",
                      ),
                    }[poly.issue]
                  }
                </p>
              ) : (
                <section>
                  <h3>
                    {poly.convex ? t("Đa giác lồi", "Convex polygon") : t("Đa giác lõm", "Concave polygon")} ·{" "}
                    {path.length} {t("cạnh", "sides")}
                  </h3>
                  {path.length===4 && <QuadReview result={classifyQuad(path)} labels={chosen} />}
                  <p className="polygonMetrics">
                    {t("Chu vi", "Perimeter")} ≈ {num(poly.perimeter)} {t("ô", "units")}
                    <br />
                    {t("Diện tích", "Area")} ≈ {num(poly.area)} {t("ô vuông", "square units")}
                  </p>
                  <details>
                    <summary>{t("Vì sao tính được diện tích?", "Why does the area formula work?")}</summary>
                    <p>S = ½ |Σ (xᵢ yᵢ₊₁ − yᵢ xᵢ₊₁)|</p>
                    <p>
                      {t(
                        "Đo tọa độ theo ô lưới, lấy đỉnh đầu ngay sau đỉnh cuối. Chia đa giác đơn thành các tam giác cùng chiều. Mỗi tam giác có diện tích có hướng bằng nửa tổng các định thức của ba cặp đỉnh liên tiếp. Mỗi cạnh trong xuất hiện hai lần ngược chiều nên triệt tiêu. Chỉ còn các cạnh biên. Lấy giá trị tuyệt đối để được diện tích.",
                        "Use grid units and wrap the last vertex back to the first. Triangulate the simple polygon with consistent orientation. Each signed triangle area is half the sum of the determinants of successive vertex pairs. Interior edges occur twice in opposite directions and cancel, leaving only boundary edges. Take the absolute value for area.",
                      )}
                    </p>
                  </details>
                  <h3>{t("Tính chất và chứng minh", "Properties and proofs")}</h3>
                  <ol>
                    <li>
                      {t(
                        "Đa giác đơn có thể chia bằng các đường chéo trong thành n − 2 tam giác không chồng lấn. Cộng các góc tam giác được",
                        "A simple polygon can be triangulated by internal diagonals into n − 2 non-overlapping triangles. Summing their angles gives",
                      )}{" "}
                      ({path.length} − 2) × 180° = <strong>{poly.sum}°</strong>.
                    </li>
                    <li>
                      {t(
                        "Mỗi đỉnh có n − 3 đỉnh không kề để nối. Mỗi cặp được đếm hai lần, nên có",
                        "Each vertex has n − 3 nonadjacent partners. Each pair is counted twice, giving",
                      )}{" "}
                      n(n − 3)/2 = <strong>{poly.pairs}</strong>{" "}
                      {t(
                        "đường chéo, kể cả đoạn nằm ngoài hình lõm.",
                        "diagonals, including exterior ones in a concave figure.",
                      )}
                    </li>
                    <li>
                      {t(
                        "Gọi M, N là trung điểm hai cạnh liên tiếp PQ, QR. Trừ 2M = P + Q khỏi 2N = Q + R được 2(N − M) = R − P. Vì thế MN song song và dài bằng nửa PR.",
                        "Let M and N be midpoints of successive sides PQ and QR. Subtract 2M = P + Q from 2N = Q + R to get 2(N − M) = R − P. Thus MN is parallel to PR and half as long.",
                      )}
                    </li>
                    {path.length === 4 && (
                      <li>
                        {t(
                          "Hai cặp cạnh đối của hình trung điểm lần lượt cùng song song với hai đường chéo. Do đó bốn trung điểm tạo thành hình bình hành.",
                          "Opposite sides of the midpoint figure are parallel in pairs to the original diagonals. The four midpoints therefore form a parallelogram.",
                        )}
                      </li>
                    )}
                  </ol>
                </section>
              ))
            )}
          </div>
          {(discovered.proved.length > 0 || discovered.observed.length > 0) && (
            <section className="discoveryPanel" aria-label={t("Suy luận tự động", "Automatic inferences")}>
              <h3>{t("Suy luận tự động trên hình hiện tại", "Automatic inferences on this figure")}</h3>
              {discovered.proved.length > 0 && (
                <div className="discoveryGroup">
                  <strong>{t("Đã chứng minh", "Proved")}</strong>
                  <div className="read-switch">
                    {discovered.proved.map((item) => (
                      <button
                        key={item.kind + ":" + item.names.join(",")}
                        type="button"
                        className="provedChip"
                        onClick={() => inspectDiscovered(item)}
                      >
                        {describe(item)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {discovered.observed.length > 0 && (
                <div className="discoveryGroup">
                  <strong>{t("Khớp số đo, cần kiểm chứng", "Numerical matches to investigate")}</strong>
                  <div className="read-switch">
                    {discovered.observed.map((item) => (
                      <button
                        key={item.kind + ":" + item.names.join(",")}
                        type="button"
                        className="observedChip"
                        onClick={() => inspectDiscovered(item)}
                      >
                        {describe(item)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}

export type PinnedBoard = {points:Named[];links:FigureLink[];selected:string[]};

export function BoardProof({board}:{board:PinnedBoard}) {
  const [open,toggle]=useState(false);
  const vi=useLang()==="vi";
  return <details onToggle={e=>{
    if (e.currentTarget.open) void prepareLean();
    toggle(e.currentTarget.open);
  }}>
    <summary>{vi?"Suy luận từ phép dựng trên bảng":"Reason from board constructions"}</summary>
    {open && <PinnedGoals board={board}/>}
  </details>;
}

function PinnedGoals({board:{points,links,selected}}:{board:PinnedBoard}) {
  const lang=useLang()==="vi"?0:1;
  const tr=(v:string,e:string)=>lang===0?v:e;
  const db=useMemo(()=>boardDeductions(points,links),[points,links]);
  const facts=useMemo(()=>discoverProperties(points,links,12,5,db),[points,links,db]);
  const [choice,choose]=useState<{kind:Relation; names:string[]}|null>(null);
  const first=choice??facts.proved[0]??facts.observed[0];
  const kind=first?.kind??"collinear";
  const names=Array.from({length:arity(kind)},(_,i)=>first?.names[i]??selected[i]??points[i]?.name??"");
  const path=names.flatMap(n=>points.filter(p=>p.name===n));
  const group=(items:DiscoveredProperty[],label:string)=>items.length>0 && <>
    <strong>{label}</strong>
    <div className="read-switch">{items.map(item=>
      <button type="button" key={item.kind+":"+item.names.join(",")}
        onClick={()=>choose({kind:item.kind,names:item.names})}>
        {relations[item.kind][lang]} · {item.goal}
      </button>)}</div>
  </>;
  return <section className="discoveryPanel">
    <p>{tr("Các điểm trên bảng","Board points")} · {points.map(p=>p.name).join(", ")}</p>
    {group(facts.proved,tr("Đã chứng minh từ phép dựng","Proved from links"))}
    {group(facts.observed,tr("Dự đoán từ số đo","Measurement conjectures"))}
    <label>{tr("Quan hệ cần xét","Relation to check")}
      <select style={{maxWidth:"100%"}} value={kind} onChange={e=>choose({kind:e.target.value as Relation,names:[...selected]})}>
        {(Object.keys(relations) as Relation[]).map(k=><option key={k} value={k}>{relations[k][lang]}</option>)}
      </select>
    </label>
    {extended(kind) && <p>{guidance[kind][lang]}</p>}
    <div className="read-switch">{names.map((n,i)=>
      <label key={i}>{tr("Điểm ","Point ")}{i+1}
        <select value={points.some(p=>p.name===n)?n:""} onChange={e=>choose({kind,names:names.map((x,j)=>i===j?e.target.value:x)})}>
          <option value="">…</option>
          {points.map(p=><option key={p.name} value={p.name}>{p.name}</option>)}
        </select>
      </label>)}</div>
    {path.length===arity(kind)?<Verdict kind={kind} path={path} allPoints={points} links={links} db={db}/>:
      <p>{tr("Chọn đủ điểm để kiểm tra.","Choose all required points.")}</p>}
  </section>;
}

function AuxSketch({plan,path}:{plan:import("./auxiliary.ts").Auxiliary;path:Named[]}) {
  const {point:k,ends}=plan;
  const construction=plan.construction??[{point:k,ends}];
  const pts=[...new Map([...path,...construction.map(n=>n.point)].map(p=>[p.name,p])).values()];
  const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y);
  if(plan.radius){
    xs.push(k.x-plan.radius,k.x+plan.radius);
    ys.push(k.y-plan.radius,k.y+plan.radius);
  }
  const left=Math.min(...xs),top=Math.min(...ys);
  const w=Math.max(...xs)-left,h=Math.max(...ys)-top;
  const scale=Math.min(252/w,148/h);
  const x=(p:Named)=>150+(p.x-left-w/2)*scale;
  const y=(p:Named)=>95+(p.y-top-h/2)*scale;
  const vi=useLang()==="vi";
  return <svg role="img" aria-label={(vi?"Điểm phụ ":"Auxiliary point ")+k.name}
    viewBox="0 0 300 190" width="100%" style={{maxHeight:220}}>
    {plan.radius && <circle cx={x(k)} cy={y(k)} r={plan.radius*scale} stroke="var(--accent)" strokeWidth="1.5" fill="none"/>}
    {(path.length===3?[0,1]:[0,2]).map(i=><line key={i} stroke="currentColor" strokeWidth="2"
      x1={x(path[i]!)} y1={y(path[i]!)} x2={x(path[i+1]!)} y2={y(path[i+1]!)}/>)}
    {construction.map(({point,ends:targets})=><g key={point.name}>{targets.map((p,i)=><line key={i} stroke="var(--accent)" strokeDasharray="5 3" strokeWidth="2"
      x1={x(point)} y1={y(point)} x2={x(p)} y2={y(p)}/>)}</g>)}
    {plan.bridge && <line stroke="var(--accent)" strokeWidth="3"
      x1={x(plan.bridge[0])} y1={y(plan.bridge[0])} x2={x(plan.bridge[1])} y2={y(plan.bridge[1])}/>}
    {pts.map(p=><g key={p.name} fill={construction.some(n=>n.point===p)?"var(--accent)":"currentColor"}>
      <circle cx={x(p)} cy={y(p)} r={3}/>
      <text x={x(p)} y={y(p)+(construction.some(n=>n.point===p)?16:-7)} fontSize="12" textAnchor="middle">{p.name}</text>
    </g>)}
  </svg>;
}
