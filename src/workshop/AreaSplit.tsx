import { distance } from "./planarMeasures.ts";
import { useLang } from "../ui/useLang.ts";
import { t } from "../lib/text.ts";
import type { Pt } from "./plane.ts";
import type { BoardSvgView, NamedPoint } from "./planeDraft.ts";
import type { SegRef } from "./select.ts";
import type { Regions, useAreaSplit } from "./useAreaSplit.ts";
import { missingDiagonals, type Split } from "./splitPolygon.ts";
import "./areaSplit.css";

const colors = ["#128479", "#cd7533", "#567abe", "#ad5075", "#7c63aa"];

// Use the incircle so that a badge cannot obscure a diagonal or the altitude.
function badge(a: Pt, b: Pt, c: Pt) {
  const x = distance(b,c), y = distance(a,c), z = distance(a,b);
  const total = x + y + z;
  const radius = Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))/total;
  return {x:(x*a.x+y*b.x+z*c.x)/total,y:(x*a.y+y*b.y+z*c.y)/total,radius};
}

export function SplitLayer({split, index, view}: {split: Split; index: number; view: BoardSvgView}) {
  const project = (p: Pt) => ({x:view.x+p.x*view.zoom, y:view.y+p.y*view.zoom});
  const coords = (points: Pt[]) => points.map(project).map(p=>p.x+","+p.y).join(" ");
  const part = split.parts[index]!;
  const h = project(part.h), c = project(part.c);
  const baseEnd = project(part.a);
  const u = Math.hypot(baseEnd.x-h.x,baseEnd.y-h.y);
  const v = Math.hypot(c.x-h.x,c.y-h.y);
  const dx = 8*(baseEnd.x-h.x)/(u || 1), dy = 8*(baseEnd.y-h.y)/(u || 1);
  const hx = 8*(c.x-h.x)/(v || 1), hy = 8*(c.y-h.y)/(v || 1);
  return <svg className="freePathLayer splitLayer" aria-hidden="true" fill="none" strokeLinejoin="round">
    {split.parts.map(({a,b,c},i) => <polygon key={i} points={coords([a,b,c])}
      fill={colors[i%colors.length]} fillOpacity={i===index ? .36 : .12}/>)}
    {split.diagonals.map(([a,b],i)=><polyline key={i} points={coords([a,b])}
      stroke="var(--ink)" strokeDasharray="6 4" strokeWidth="1.8"/>)}
    <polyline points={coords([part.a,part.b])} stroke="var(--accent)" strokeWidth="4"/>
    <polyline points={coords([part.c,part.h])} stroke="var(--clay)" strokeWidth="2.5" strokeDasharray="4 3"/>
    {Math.min(u,v)>13 && <polyline stroke="var(--clay)" strokeWidth="1.7"
      points={[h.x+dx,h.y+dy,h.x+dx+hx,h.y+dy+hy,h.x+hx,h.y+hy].join(" ")}/>}
    {split.parts.map(({a,b,c,h},i)=>{
      const spot = i!==index ? badge(a,b,c) :
        distance(a,h)>distance(b,h) ? badge(a,h,c) : badge(b,h,c);
      const radius = Math.min(i===index?12:10,spot.radius*view.zoom-2);
      if (radius<8 || !Number.isFinite(radius)) return null;
      const center=project(spot);
      return <g key={i} transform={`translate(${center.x} ${center.y})`}>
        <circle r={radius} fill={i===index?"var(--ink)":"var(--plot-bg)"} stroke="var(--ink)"/>
        <text fill={i===index?"var(--plot-bg)":"var(--ink)"} textAnchor="middle" y="4" fontWeight="700" fontSize="12">{i+1}</text>
      </g>;
    })}
  </svg>;
}

export function SplitPanel({state, regions, points, segs, save, busy, sample}: {
  state: ReturnType<typeof useAreaSplit>; regions: Regions; points: NamedPoint[]; segs: SegRef[];
  save: (edges: SegRef[]) => void; busy: boolean; sample?: () => void;
}) {
  const lang = useLang();
  const label = (vi:string,en:string) => t(lang,vi,en);
  const {region, split, index, select, choose} = state;
  if (!region) return <div className="areaSplit">
    {label("Dùng Hình bất kỳ để vẽ một đa giác rồi chọn Khép hình.", "Draw a custom shape and choose Close polygon.")}
    {sample && <button type="button" onClick={sample}>{label("Thử hình chữ L","Try an L shape")}</button>}
  </div>;
  const picker = regions.length > 1 && <label>{label("Chọn hình","Choose polygon")}{" "}
    <select value={regions.indexOf(region)} onChange={e=>choose(regions[Number(e.target.value)]!.names)}>
      {regions.map(({names},i)=><option key={i} value={i}>{names.join(" · ")}</option>)}
    </select>
  </label>;
  if (!split) return <div className="areaSplit">{picker}
    <span role="status">{label("Chưa chia được hình. Kéo các đỉnh để tránh cạnh tự cắt, đỉnh trùng hoặc gần thẳng hàng.",
      "Cannot split this shape. Drag vertices apart to avoid crossings, coincident points or near-collinearity.")}</span>
  </div>;
  const {parts,area} = split;
  const part = parts[index]!;
  const extra = missingDiagonals(split,points,segs);
  const fmt = (n:number) => n.toLocaleString(lang,{maximumFractionDigits:3});
  return <section className="areaSplit" aria-label={label("Diện tích từng phần","Area breakdown")}>
    {picker}
    <div className="splitTotal">
      <strong>{region.names.length} {label("đỉnh","vertices")} · {parts.length} {label("tam giác",parts.length===1?"triangle":"triangles")}</strong>
      <b>S ≈ {fmt(area)} {label("ô vuông","square units")}</b>
    </div>
    <div className="splitParts">
      {parts.map(({a,b,c,area},i)=><button type="button" key={i} onClick={()=>select(i)} aria-pressed={index===i}>
        <span style={{borderColor:colors[i%colors.length]}}>{i+1}</span>
        <b>△{a.name}{b.name}{c.name}</b>
        <small>≈ {fmt(area)}</small>
      </button>)}
    </div>
    <div className="splitFormula" aria-live="polite">
      <span>{label("Đáy","Base")} {part.a.name}{part.b.name} ≈ {fmt(part.base)}</span>
      <span>{label("Đường cao từ","Altitude from")} {part.c.name} ≈ {fmt(part.height)}</span>
      <strong>S{index+1} = ½ × {label("đáy × chiều cao","base × height")} ≈ {fmt(part.area)} {label("ô vuông","square units")}</strong>
    </div>
    <details>
      <summary>{label("Vì sao cộng được các diện tích?","Why can we add the areas?")}</summary>
      <div>{label("Mỗi đường chéo nét đứt nằm trong hình và tách một tam giác. Các mảnh phủ kín hình và không chồng phần trong. Đa giác đơn n đỉnh được chia thành n − 2 tam giác.",
        "Each dashed diagonal lies inside the polygon and cuts off a triangle. The pieces cover the polygon without overlapping interiors. A simple polygon with n vertices splits into n − 2 triangles.")}</div>
      <b>S = {parts.map((_,i)=>"S"+(i+1)).join(" + ")} ≈ {fmt(area)}</b>
      <small>{label("Tổng được tính trước khi làm tròn từng phần.","The total uses unrounded areas.")}</small>
    </details>
    {split.diagonals.length>0 && <div className="splitSave">
      <button type="button" disabled={!extra.length || busy} onClick={()=>save(extra)}>
        {extra.length ? label("Giữ đường chéo","Keep diagonals")+" ("+extra.length+")" : label("Đã có các đường chéo","Diagonals already drawn")}
      </button>
      <small>{label("Chỉ các đoạn đã giữ mới được lưu và xuất cùng hình.", "Only kept segments are saved and exported with the drawing.")}</small>
    </div>}
  </section>;
}
