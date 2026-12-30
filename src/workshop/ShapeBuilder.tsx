import { useState, type ReactNode } from "react";
import type { Pt } from "./plane.ts";
import { useLang } from "../ui/useLang.ts";
import {
  buildCustomShape, type ShapeFamily, type ShapeIssue, type ShapeSpec,
} from "./customShapeBuilder.ts";
import "./shapeBuilder.css";

const FAMILIES: { id: ShapeFamily; vi: string; en: string }[] = [
  { id: "regular", vi: "Đa giác đều", en: "Regular polygon" },
  { id: "rectangle", vi: "Hình chữ nhật", en: "Rectangle" },
  { id: "rhombus", vi: "Hình thoi", en: "Rhombus" },
  { id: "parallelogram", vi: "Hình bình hành", en: "Parallelogram" },
  { id: "trapezoid", vi: "Hình thang cân", en: "Isosceles trapezoid" },
];

const DEFAULT_VALUES: Record<ShapeFamily, Record<string, string>> = {
  regular: { side: "4", sides: "4", rotation: "0" },
  rectangle: { a: "6", b: "4", rotation: "0" },
  rhombus: { a: "4", angle: "60", rotation: "0" },
  parallelogram: { a: "6", b: "4", angle: "60", rotation: "0" },
  trapezoid: { a: "6", b: "3", h: "3", rotation: "0" },
};

type FieldMode = "length" | "sides" | "angle" | "rotation";
type FieldDef = { key: string; vi: string; en: string; mode: FieldMode };
const FIELDS: Record<ShapeFamily, FieldDef[]> = {
  regular: [
    { key: "side", vi: "Cạnh a", en: "Side a", mode: "length" },
    { key: "sides", vi: "Số cạnh n", en: "Number of sides n", mode: "sides" },
    { key: "rotation", vi: "Góc xoay (°)", en: "Rotation (°)", mode: "rotation" },
  ],
  rectangle: [
    { key: "a", vi: "Chiều dài a", en: "Length a", mode: "length" },
    { key: "b", vi: "Chiều rộng b", en: "Width b", mode: "length" },
    { key: "rotation", vi: "Góc xoay (°)", en: "Rotation (°)", mode: "rotation" },
  ],
  rhombus: [
    { key: "a", vi: "Cạnh a", en: "Side a", mode: "length" },
    { key: "angle", vi: "Góc A (°)", en: "Angle A (°)", mode: "angle" },
    { key: "rotation", vi: "Góc xoay (°)", en: "Rotation (°)", mode: "rotation" },
  ],
  parallelogram: [
    { key: "a", vi: "Cạnh đáy a", en: "Base a", mode: "length" },
    { key: "b", vi: "Cạnh bên b", en: "Side b", mode: "length" },
    { key: "angle", vi: "Góc A (°)", en: "Angle A (°)", mode: "angle" },
    { key: "rotation", vi: "Góc xoay (°)", en: "Rotation (°)", mode: "rotation" },
  ],
  trapezoid: [
    { key: "a", vi: "Đáy lớn a", en: "Larger base a", mode: "length" },
    { key: "b", vi: "Đáy nhỏ b", en: "Smaller base b", mode: "length" },
    { key: "h", vi: "Chiều cao h", en: "Height h", mode: "length" },
    { key: "rotation", vi: "Góc xoay (°)", en: "Rotation (°)", mode: "rotation" },
  ],
};

const PRESETS: { sides: number; vi: string; en: string }[] = [
  { sides: 3, vi: "Tam giác đều", en: "Equilateral triangle" },
  { sides: 4, vi: "Hình vuông", en: "Square" },
  { sides: 5, vi: "Ngũ giác đều", en: "Regular pentagon" },
  { sides: 6, vi: "Lục giác đều", en: "Regular hexagon" },
  { sides: 8, vi: "Bát giác đều", en: "Regular octagon" },
];

const ISSUE_TEXT: Record<ShapeIssue, [string, string]> = {
  numbers: ["Nhập số hợp lệ cho mọi trường.", "Enter a valid number in every field."],
  size: ["Độ dài phải từ 0,1 đến 100 ô.", "Lengths must be between 0.1 and 100 grid units."],
  sides: ["Số cạnh là số nguyên từ 3 đến 12.", "Use a whole number of sides from 3 to 12."],
  angle: ["Góc phải lớn hơn 0° và nhỏ hơn 180°.", "The angle must be between 0° and 180°."],
  trapezoid: ["Đáy nhỏ phải ngắn hơn đáy lớn.", "The smaller base must be shorter than the larger base."],
};

function toNumber(value: string | undefined) {
  return value === undefined || value.trim() === "" ? NaN : Number(value);
}

function makeSpec(family: ShapeFamily, values: Record<string, string>): ShapeSpec {
  const rotation = toNumber(values.rotation);
  if (family === "regular") {
    return { kind: "regular", sides: toNumber(values.sides), side: toNumber(values.side), rotation };
  }
  if (family === "rectangle") {
    return { kind: "rectangle", a: toNumber(values.a), b: toNumber(values.b), rotation };
  }
  if (family === "rhombus") {
    return { kind: "rhombus", a: toNumber(values.a), angle: toNumber(values.angle), rotation };
  }
  if (family === "parallelogram") {
    return {
      kind: "parallelogram", a: toNumber(values.a), b: toNumber(values.b),
      angle: toNumber(values.angle), rotation,
    };
  }
  return {
    kind: "trapezoid", a: toNumber(values.a), b: toNumber(values.b),
    h: toNumber(values.h), rotation,
  };
}

const FORMAT: Intl.NumberFormatOptions = { maximumSignificantDigits: 5 };

export function ShapeBuilder({ onInsert }: { onInsert: (points: Pt[]) => void }) {
  const vi = useLang() === "vi";
  const t = (vn: string, en: string) => vi ? vn : en;
  const [family, setFamily] = useState<ShapeFamily>("regular");
  const [drafts, setDrafts] = useState<Partial<Record<ShapeFamily, Record<string, string>>>>({});
  const values = { ...DEFAULT_VALUES[family], ...drafts[family] };
  const result = buildCustomShape(makeSpec(family, values));
  const shape = result.shape;
  const familyLabel = FAMILIES.find(item => item.id === family)!;
  const fmt = (value: number) => value.toLocaleString(vi ? "vi-VN" : "en", FORMAT);

  function change(key: string, value: string) {
    setDrafts(old => ({ ...old, [family]: { ...values, [key]: value } }));
  }

  function pickPreset(sides: number) {
    const regular = { ...DEFAULT_VALUES.regular, ...drafts.regular, sides: String(sides) };
    setDrafts(old => ({ ...old, regular }));
    setFamily("regular");
  }

  let preview: ReactNode = <p className="sbEmpty">{t("Chỉnh số đo để xem trước hình.", "Adjust the dimensions to preview the shape.")}</p>;
  if (shape) {
    const xs = shape.points.map(p => p.x), ys = shape.points.map(p => p.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const width = Math.max(maxX - minX, 1e-9), height = Math.max(maxY - minY, 1e-9);
    const k = Math.min(236 / width, 128 / height);
    const xy = shape.points.map(p => ({ x: 150 + (p.x - cx) * k, y: 86 + (p.y - cy) * k }));
    preview = <svg viewBox="0 0 300 172" role="img" aria-label={t("Xem trước ","Preview ")+t(familyLabel.vi, familyLabel.en)}>
      <polygon points={xy.map(p => `${p.x},${p.y}`).join(" ")} fill="var(--accent)" fillOpacity=".12"
        stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      {xy.map((p, i) => {
        const dx = p.x - 150, dy = p.y - 86, len = Math.hypot(dx, dy) || 1;
        const tx = Math.min(288, Math.max(12, p.x + dx / len * 15));
        const ty = Math.min(162, Math.max(14, p.y + dy / len * 15 + 4));
        return <g key={i}>
          <circle cx={p.x} cy={p.y} r="3.6" fill="var(--accent)"/>
          <text x={tx} y={ty} textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
            {String.fromCharCode(65 + i)}
          </text>
        </g>;
      })}
    </svg>;
  }

  return <section className="shapeBuilder" aria-label={t("Bộ dựng hình chuẩn", "Shape builder")}>
    <details>
      <summary>
        <span>{t("Dựng nhanh hình chuẩn theo kích thước", "Build an exact shape")}</span>
        <small>{t("Đặt thẳng lên bảng, không cần kẻ từng đỉnh.", "Place a precise shape on the board without plotting vertices.")}</small>
      </summary>
      <div className="sbBody">
        <div className="sbTop">
          <div className="read-switch sbFamilies" role="group" aria-label={t("Loại hình", "Shape family")}>
            {FAMILIES.map(item => <button key={item.id} type="button" aria-pressed={family === item.id}
              onClick={() => setFamily(item.id)}>{t(item.vi, item.en)}</button>)}
          </div>
          {family === "regular" && <div className="read-switch sbPresets" role="group"
            aria-label={t("Đa giác đều thường gặp", "Common regular polygons")}>
            {PRESETS.map(item => <button key={item.sides} type="button"
              aria-pressed={toNumber(values.sides) === item.sides}
              onClick={() => pickPreset(item.sides)}>{t(item.vi, item.en)}</button>)}
          </div>}
        </div>
        <div className="sbGrid">
          <div className="sbFields">
            {FIELDS[family].map(field => {
              const min = field.mode === "sides" ? 3 : field.mode === "angle" ? 1 : field.mode === "rotation" ? 0 : 0.1;
              const max = field.mode === "sides" ? 12 : field.mode === "angle" ? 179 : field.mode === "rotation" ? 360 : 100;
              const rangeMin = field.mode === "sides" ? 3 : field.mode === "angle" ? 10 : field.mode === "rotation" ? 0 : 0.5;
              const rangeMax = field.mode === "sides" ? 12 : field.mode === "angle" ? 170 : field.mode === "rotation" ? 360 : 12;
              const numeric = toNumber(values[field.key]);
              const rangeValue = Number.isFinite(numeric) ? Math.min(rangeMax, Math.max(rangeMin, numeric)) : rangeMin;
              const label = t(field.vi, field.en);
              return <div className="sbField" key={field.key}>
                <label>{label}
                  <input type="number" min={min} max={max} step={field.mode === "sides" ? 1 : "any"}
                    value={values[field.key]} onChange={e => change(field.key, e.target.value)}/>
                </label>
                <input type="range" aria-label={t("Điều chỉnh ", "Adjust ") + label}
                  min={rangeMin} max={rangeMax} step={field.mode === "sides" ? 1 : field.mode === "angle" ? 1 : 0.1}
                  value={rangeValue} onChange={e => change(field.key, e.target.value)}/>
              </div>;
            })}
            {result.issue && <p className="sbIssue" role="alert">{t(...ISSUE_TEXT[result.issue])}</p>}
          </div>
          <div className="sbPreview">
            {preview}
            {shape && <p className="sbMetrics" aria-live="polite">
              <strong>{t(familyLabel.vi, familyLabel.en)}</strong>
              <span>{t("Diện tích","Area")} ≈ {fmt(shape.area)} {t("ô²","u²")}</span>
              <span>{t("Chu vi","Perimeter")} ≈ {fmt(shape.perimeter)} {t("ô","u")}</span>
            </p>}
            <button type="button" className="sbInsert" disabled={!shape}
              onClick={() => { if (shape) onInsert(shape.points); }}>
              {t("Đặt lên bảng", "Place on board")}
            </button>
            <small>{t("Hình được đặt giữa vùng đang xem. Các đỉnh tự nhận tên mới và có thể kéo chỉnh sau.",
              "The shape lands at the centre of the current view. Vertices get new names and stay draggable.")}</small>
          </div>
        </div>
      </div>
    </details>
  </section>;
}
