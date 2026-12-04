import { useState } from "react";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { linePlane, planeFrom3, planeIntersection, type Plane, type Pt3 } from "./space.ts";

type Mode = "mp" | "tuyến" | "giao";
const NAMES = "ABCDEFGHJKLMNPQRSTUVWXYZ";

const SAMPLES: Pt3[] = [
  { x: 0, y: 0, z: 0 },
  { x: 2, y: 0, z: 0 },
  { x: 0, y: 2, z: 0 },
  { x: 0, y: 0, z: 2 },
  { x: 1, y: 1, z: 2 },
  { x: 1, y: -1, z: 2 },
];

function fmt(p: Pt3) {
  return `(${p.x.toFixed(1)}; ${p.y.toFixed(1)}; ${p.z.toFixed(1)})`;
}

function at(indices: number[], place: number): Pt3 | null {
  const index = indices[place];
  return index === undefined ? null : SAMPLES[index] ?? null;
}

export function SolidConstruct() {
  const lang = useLang();
  const [mode, setMode] = useState<Mode>("mp");
  const [picked, setPicked] = useState<number[]>([]);
  const [planes, setPlanes] = useState<Plane[]>([]);
  const [message, setMessage] = useState("");

  const need = 3;
  const label = mode === "mp" ? t(lang, "Mặt phẳng", "Plane")
    : mode === "tuyến" ? t(lang, "Giao tuyến", "Line of intersection")
    : t(lang, "Đường và mặt phẳng", "Line and plane");
  const hint = mode === "mp" ? t(lang, "Chọn ba điểm không thẳng hàng để dựng mặt phẳng.", "Pick three non-collinear points to define a plane.")
    : mode === "tuyến" ? t(lang, "Chọn sáu điểm: mỗi ba điểm xác định một mặt phẳng.", "Pick six points: each triple defines one plane.")
    : t(lang, "Chọn năm điểm: hai điểm đầu xác định đường thẳng, ba điểm sau xác định mặt phẳng.", "Pick five points: the first two define a line, the last three a plane.");

  function choose(index: number) {
    const next = [...picked, index];
    if (next.length < (mode === "tuyến" ? 6 : mode === "giao" ? 5 : need)) {
      setPicked(next);
      setMessage("");
      return;
    }
    if (mode === "mp") {
      const p = at(next, 0);
      const q = at(next, 1);
      const r = at(next, 2);
      const plane = p && q && r ? planeFrom3(p, q, r) : null;
      if (!plane) setMessage(t(lang, "Ba điểm thẳng hàng không xác định mặt phẳng.", "Three collinear points do not define a plane."));
      else {
        setPlanes((current) => [...current, plane]);
        setMessage(t(lang, "Đã dựng mặt phẳng.", "Plane constructed."));
      }
    } else if (mode === "tuyến") {
      const p1 = at(next, 0);
      const q1 = at(next, 1);
      const r1 = at(next, 2);
      const p2 = at(next, 3);
      const q2 = at(next, 4);
      const r2 = at(next, 5);
      const a = p1 && q1 && r1 ? planeFrom3(p1, q1, r1) : null;
      const b = p2 && q2 && r2 ? planeFrom3(p2, q2, r2) : null;
      if (!a || !b) setMessage(t(lang, "Cần hai bộ ba điểm không thẳng hàng.", "Each triple must be non-collinear."));
      else {
        const hit = planeIntersection(a, b);
        if (!hit) setMessage(t(lang, "Hai mặt phẳng song song nên không có giao tuyến.", "The planes are parallel, so there is no line of intersection."));
        else setMessage(`${t(lang, "Giao tuyến qua", "Line through")} ${fmt(hit.point)} ${t(lang, "theo phương", "in direction")} ${fmt(hit.dir)}`);
      }
    } else {
      const a = at(next, 0);
      const b = at(next, 1);
      const p = at(next, 2);
      const q = at(next, 3);
      const r = at(next, 4);
      const plane = p && q && r ? planeFrom3(p, q, r) : null;
      if (!a || !b || !plane) setMessage(t(lang, "Ba điểm cuối thẳng hàng không xác định mặt phẳng.", "The last three points are collinear."));
      else {
        const dir = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
        const hit = linePlane(a, dir, plane);
        if (!hit) setMessage(t(lang, "Đường thẳng song song với mặt phẳng nên không cắt nhau.", "The line is parallel to the plane, so there is no intersection."));
        else setMessage(`${t(lang, "Giao điểm", "Intersection")} ${fmt(hit)}`);
      }
    }
    setPicked([]);
  }

  return (
    <section className="solid-construct">
      <h2>{t(lang, "Dựng hình không gian", "Solid construction")}</h2>
      <div className="read-switch" role="toolbar" aria-label={label}>
        {(["mp", "tuyến", "giao"] as Mode[]).map((item) => (
          <button key={item} type="button" aria-pressed={mode === item} onClick={() => { setMode(item); setPicked([]); setMessage(""); }}>
            {item === "mp" ? t(lang, "Mặt phẳng", "Plane") : item === "tuyến" ? t(lang, "Giao tuyến", "Intersection line") : t(lang, "Giao điểm", "Intersection point")}
          </button>
        ))}
      </div>
      <p className="lecture-note">{hint} {t(lang, "Đã chọn", "Picked")}: {picked.map((index) => NAMES[index]).join(", ") || t(lang, "chưa có", "none")}</p>
      <div className="solid-points" role="group" aria-label={t(lang, "Các điểm mẫu", "Sample points")}>
        {SAMPLES.map((point, index) => (
          <button key={index} type="button" aria-pressed={picked.includes(index)} onClick={() => choose(index)}>
            {NAMES[index]} {fmt(point)}
          </button>
        ))}
      </div>
      <p role="status">{message}</p>
      <p className="lecture-note"><MathText text={"Mặt phẳng qua A,B,C có pháp tuyến n = AB × AC; giao tuyến của hai mặt phẳng có phương n₁ × n₂."} /></p>
      {planes.length > 0 && <p className="lecture-note">{t(lang, "Số mặt phẳng đã dựng", "Planes built")}: {planes.length}</p>}
    </section>
  );
}
