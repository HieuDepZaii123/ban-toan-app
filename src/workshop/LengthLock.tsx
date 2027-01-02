import { useState } from "react";
import type { LockedPair } from "./lockedDistance.ts";
import type { NamedPoint } from "./planeDraft.ts";

type Props = {
  additional?:boolean;
  points: NamedPoint[];
  lock: LockedPair | null;
  change: (value: LockedPair | null) => void;
  vi: boolean;
  scale: number;
};

export function LengthLock({points, lock, change, vi, scale,additional=false}: Props) {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const a = points.find(p => p.name === (lock?.a ?? first)) ?? points[0];
  const b = points.find(p => p.name === (lock?.b ?? second) && p !== a) ?? points.find(p => p !== a);
  if (!a || !b) return null;
  const radius = Math.hypot(a.x - b.x, a.y - b.y);
  const units = (radius / scale).toLocaleString(vi ? "vi" : "en", { maximumSignificantDigits: 5 });
  return <div className="read-switch" style={{display:"flex", flexWrap:"wrap", alignItems:"center", gap:8}}>
    <strong>{vi ? "Giữ độ dài" : "Keep distance"}</strong>
    <select aria-label={additional?(vi?"Đầu thanh mới":"New start"):vi ? "Đầu mút thứ nhất" : "First endpoint"} disabled={!!lock} value={a.name}
      onChange={e => { setFirst(e.target.value); setSecond(e.target.value === b.name ? a.name : b.name); }}>
      {points.map(p => <option key={p.name}>{p.name}</option>)}
    </select>
    <select aria-label={additional?(vi?"Cuối thanh mới":"New end"):vi ? "Đầu mút thứ hai" : "Second endpoint"} disabled={!!lock} value={b.name}
      onChange={e => setSecond(e.target.value)}>
      {points.filter(p => p !== a).map(p => <option key={p.name}>{p.name}</option>)}
    </select>
    <span>{units} {vi ? "ô" : "grid units"}</span>
    <button type="button" disabled={!lock && !(radius > 0)} aria-pressed={!!lock}
      onClick={() => {setFirst(a.name); setSecond(b.name); change(lock ? null : {a:a.name, b:b.name, radius});}}>
      {lock ? (vi ? "Mở khóa" : "Unlock") : (vi ? "Khóa độ dài" : "Lock length")}
    </button>
    <small style={{flexBasis:"100%"}}>
      {lock ? (vi
        ? "Kéo một đầu mút theo đường tròn nét đứt quanh đầu kia. Độ dài được ưu tiên hơn hút lưới. Khóa được lưu cùng hình."
        : "Drag either endpoint along the dashed circle around the other. Length takes priority over grid snap. The lock is saved with the figure.")
        : radius > 0 ? (vi ? "Chọn hai điểm tự do để thử giữ nguyên khoảng cách khi kéo." : "Choose two free points to keep their distance while dragging.")
        : (vi ? "Tách hai điểm trùng nhau trước khi khóa." : "Separate coincident points before locking.")}
    </small>
  </div>;
}
