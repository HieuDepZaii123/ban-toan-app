import { derive, freshName, type FigureLink, type Named } from "./linkedFigures.ts";
import type { SegRef } from "./select.ts";
import type { Relation } from "./symbolic.ts";
import { measureGoal, newGoals } from "./theoremGoals.ts";

// Vietnamese, English, conclusion to present, reusable on a chosen triangle.
export const examples = {
  mid: ["Ba đường trung tuyến", "Three medians", "concurrent", true],
  perp: ["Ba đường cao", "Three altitudes", "concurrent", true],
  bisect: ["Ba đường phân giác trong", "Three internal bisectors", "concurrent", true],
  mediatrix: ["Ba đường trung trực", "Three perpendicular bisectors", "concurrent", true],
  lineCircle: ["Hai dây cung cắt nhau", "Intersecting chords", "product", false],
  ceva: ["Ceva với ba phân giác", "Ceva with three bisectors", "ceva", true],
  menelaus: ["Menelaus và đường cắt", "Menelaus and a transversal", "menelaus", true],
  stewart: ["Stewart với phân giác", "Stewart with a bisector", "stewart", true],
  ptolemy: ["Ptolemy và tứ giác nội tiếp", "Ptolemy and a cyclic quadrilateral", "ptolemy", false],
  angle: ["Hai góc nội tiếp cùng chắn dây", "Inscribed angles on a common chord", "angle", false],
  varignon: ["Varignon và bốn trung điểm", "Varignon and four midpoints", "parallelogram", false],
  midsegment: [...newGoals.midsegment, "midsegment", true],
  thales: [...newGoals.thales, "thales", false],
  isosceles: [...newGoals.isosceles, "isosceles", false],
  perpBisector: [...newGoals.perpBisector, "perpBisector", false],
  equalChords: [...newGoals.equalChords, "equalChords", false],
  twoTangents: [...newGoals.twoTangents, "twoTangents", false],
  polar: [...newGoals.polar, "polar", false],
  inverse: [...newGoals.inverse, "inverse", false],
  leibniz: [...newGoals.leibniz, "leibniz", true],
  euler: [...newGoals.euler, "euler", true],
  ninePoint: [...newGoals.ninePoint, "ninePoint", true],
  simson: ["Đường thẳng Simson", "Simson line", "collinear", false],
} as const satisfies Record<string, readonly [string, string, Relation, boolean]>;
export type Example = keyof typeof examples;
export type ExampleBoard = { points: Named[]; segs: SegRef[]; circles: SegRef[]; links: FigureLink[] };

// Work entirely on copies. A missing output or a degenerate intersection
// must never leave half a theorem on the user's board.
export function prepareExample(demo: Example, old: ExampleBoard, triangle: string[] = []) {
  if (old.points.length && (!examples[demo][3] || triangle.length !== 3)) return null;
  const points = old.points.slice(), links = old.links.slice();
  const segs = old.segs.slice(), circles = old.circles.slice();
  const used = new Set(points.map(p => p.name));
  const invalid = new Error("Undefined construction");
  function point(x: number, y: number, preferred?: string) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) throw invalid;
    const name = freshName(used, preferred);
    used.add(name);
    return points.push({ x, y, name }) - 1;
  }
  function add(shape: FigureLink["shape"], ids: number[], keys: string, labels = "") {
    const inputs = ids.map(i => points[i]!);
    const drawing = derive(shape, inputs);
    if (!drawing) throw invalid;
    const outputs: Record<string, string> = {};
    const made = [...keys].map((k,i) => {
      const p = drawing[k];
      if (!p) throw invalid;
      const idx = point(p.x, p.y, labels[i]);
      outputs[k] = points[idx]!.name;
      return idx;
    });
    links.push({shape, sides: 0, anchors: inputs.map(p => p.name), outputs});
    return made;
  }
  const mid = (a: number, b: number, name?: string) => add("mid", [a,b], "M", name)[0]!;
  function draw(...ids: number[]) {
    for (let i = 1; i < ids.length; i++) {
      const a = Math.min(ids[i-1]!, ids[i]!), b = Math.max(ids[i-1]!, ids[i]!);
      if (a !== b && !segs.some(s => s.a === a && s.b === b)) segs.push({a,b});
    }
  }
  function circle(a: number, b: number) {
    if (!circles.some(s => s.a === a && s.b === b)) circles.push({a,b});
  }
  function build(): number[] {
    switch (demo) {
      case "varignon": {
        const corners = [point(45,202),point(166,42),point(372,112),point(273,318)];
        const mids = corners.map((a,i) => mid(a,corners[(i+1)%4]!));
        draw(...corners,corners[0]!);
        draw(...mids,mids[0]!);
        return mids;
      }
      case "simson":
      case "lineCircle":
      case "ptolemy":
      case "angle": {
        const o = point(210,190,"O"), r = point(342,190,"R"), x = point(178,167,"X");
        const [a,c] = add("lineCircle", [x,point(282,115,"Y"),o,r], "PQ","AC") as [number,number];
        const [b,d] = add("lineCircle", [x,point(241,264,"Z"),o,r], "PQ","BD") as [number,number];
        circle(o,r);
        if (demo === "simson") {
          const feet = [[b,c],[c,a],[a,b]].map((s,i) => add("perp",[...s,d],"H","EFG"[i])[0]!);
          draw(a,b,c,a);
          feet.forEach(h => draw(d,h));
          draw(...feet);
          return feet;
        }
        draw(a,c);
        draw(b,d);
        if (demo === "lineCircle") return [x,a,c,b,d];
        draw(a,b,c,d,a);
        return demo === "angle" ? [a,b,c,a,d,c] : [a,b,c,d];
      }
      case "thales": {
        const a = point(62,195), b = point(362,195), m = mid(a,b,"M");
        const c = add("lineCircle", [point(142,33,"X"),point(253,296,"Y"),m,a], "P","C")[0]!;
        circle(m,a);
        draw(a,b,c,a);
        draw(m,c);
        return [a,b,c,m];
      }
      case "perpBisector":
      case "isosceles": {
        const a = point(108,257), b = point(314,237);
        const [m,p] = add("mediatrix", [a,b], "MP", demo === "isosceles" ? "MC" : "MP") as [number,number];
        draw(a,b,p,a);
        draw(m,p);
        return demo === "isosceles" ? [p,a,b] : [p,a,b,m];
      }
      case "equalChords": {
        const a = point(78,270), b = point(335,270);
        const [c,d,o] = add("rectangle", [a,b], "CDO","CDO") as [number,number,number];
        circle(o,a);
        draw(a,b); draw(c,d); draw(a,o,b); draw(c,o,d);
        return [o,a,b,c,d];
      }
      case "inverse":
      case "twoTangents":
      case "polar": {
        const o = point(147,192,"O"), r = point(117,78,"R"), p = point(366,165,"P");
        circle(o,r);
        draw(o,p);
        if (demo === "inverse") {
          const q = add("invert", [o,r,p], "Q","Q")[0]!;
          draw(o,r);
          return [o,r,p,q];
        }
        const [t,u,h] = add("tangents", [o,r,p], "TUH","TUH") as [number,number,number];
        draw(o,t,p,u,o); draw(t,u);
        return demo === "polar" ? [o,r,p,t,u,h] : [o,r,p,t,u];
      }
    }

    const ids = triangle.length ? triangle.map(name => points.findIndex(p => p.name === name))
      : [point(62,304),point(166,40),point(378,248)];
    if (ids.length !== 3 || ids.some(i => i < 0) || !derive("perp", ids.map(i => points[i]!))) throw invalid;
    const [a,b,c] = ids as [number,number,number];
    draw(a,b,c,a);
    if (demo === "midsegment") {
      const m = mid(a,b,"M"), n = mid(a,c,"N");
      draw(m,n);
      return [a,b,c,m,n];
    }
    if (demo === "menelaus") {
      const d = mid(b,c), m = mid(c,a), e = mid(c,m);
      const f = add("intersect",[d,e,a,b],"P")[0]!;
      draw(b,f,e);
      return [a,b,c,d,e,f];
    }
    if (demo === "leibniz") {
      const g = add("centroid",ids,"G","G")[0]!, p = point(330,65,"P");
      for (const end of [a,b,c,g]) draw(p,end);
      return [a,b,c,g,p];
    }
    if (demo === "euler" || demo === "ninePoint") {
      const [o,g,h,n] = add("centers",ids,"OGHN","OGHN") as [number,number,number,number];
      draw(o,h);
      if (demo === "euler") {
        circle(o,a);
        return [a,b,c,o,g,h];
      }
      const sides = [[b,c],[c,a],[a,b]] as const;
      const mids = sides.map(([i,j]) => mid(i,j));
      circle(n,mids[0]!);
      ids.forEach((v,i) => {
        const endpoints = sides[i]!;
        const foot = add("perp",[...endpoints,v],"H")[0]!;
        draw(v,foot);
        mid(v,h);
      });
      return [a,b,c,o,h,n];
    }
    const path: number[] = [];
    const tool = demo === "ceva" || demo === "stewart" ? "bisect" : demo;
    for (let i = 0; i < 3; i++) {
      const x = ids[i]!, y = ids[(i+1)%3]!, z = ids[(i+2)%3]!;
      if (tool === "mediatrix") {
        const bisector = add(tool, [y,z], "MP");
        draw(...bisector);
        path.push(...bisector);
        continue;
      }
      const args = tool === "bisect" ? [y,x,z] : tool === "perp" ? [y,z,x] : [y,z];
      const to = add(tool, args, tool === "bisect" ? "D" : tool === "perp" ? "H" : "M")[0]!;
      draw(x,to);
      if (demo === "stewart") return [a,b,c,to];
      if (demo === "ceva") path.push(to);
      else path.push(x,to);
    }
    return demo === "ceva" ? [...ids,...path] : path;
  }
  try {
    const selected = build().map(i => points[i]!);
    // An equilateral triangle has no unique Euler line. Keep the user's
    // original drawing when the requested statement is undefined.
    if (demo === "euler" && !measureGoal("euler", selected)) return null;
    const order = selected.map(p => p.name);
    return { board: { points, segs, circles, links }, order };
  } catch (e) {
    if (e === invalid) return null;
    throw e;
  }
}
