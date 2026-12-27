import { createContext, useContext, useEffect, useState } from "react";
import { useLang } from "../ui/useLang.ts";

type Vertex = { name: string; x: number; y: number };
export function triangleData(vertices: Vertex[], scale: number) {
  if (vertices.length !== 3 || !(scale > 0)) return null;
  const [a,b,c] = vertices as [Vertex, Vertex, Vertex];
  // Local Cartesian frame, first vertex at the origin, y upwards.
  const points = vertices.map(p => ({name:p.name, x:(p.x-a.x)/scale, y:(a.y-p.y)/scale}));
  const area2 = Math.abs((b.x-a.x)*(c.y-a.y)-(c.x-a.x)*(b.y-a.y));
  if (!Number.isFinite(area2) || area2 < 1e-8) return null;
  const edges = vertices.map((p,i) => {
    const q = vertices[(i+1)%3]!;
    return { name:p.name+q.name, square:((p.x-q.x)**2+(p.y-q.y)**2)/scale**2 };
  }).sort((u,v) => u.square-v.square);
  const [u,v,w] = edges as [typeof edges[number],typeof edges[number],typeof edges[number]];
  const delta = w.square-u.square-v.square;
  if (!Number.isFinite(delta)) return null;
  return { points, name:vertices.map(p=>p.name).join(""), u,v,w,delta,area:area2/(2*scale**2) };
}
export type Triangle = ReturnType<typeof triangleData>;
export const BoardContext = createContext<{triangle: Triangle; publish: (value: Triangle)=>void}>({
  triangle:null, publish:()=>{}
});
export function useBoardTriangle(points: Vertex[], ids: number[] | null, scale: number) {
  const {publish} = useContext(BoardContext);
  useEffect(()=>{
    const vertices = ids?.map(i=>points[i]).filter((p):p is Vertex=>!!p) ?? [];
    publish(triangleData(vertices,scale));
  },[points,ids,scale,publish]);
}

export function TriangleLesson() {
  const {triangle} = useContext(BoardContext);
  return triangle ? <Practice key={JSON.stringify(triangle.points)} data={triangle}/> : null;
}
function Practice({data}: {data:NonNullable<Triangle>}) {
  const vi = useLang()==="vi";
  const [reply,answer] = useState("");
  const [checked,check] = useState(false);
  const {name,points,u,v,w,delta}=data;
  const approx = Math.abs(delta)<=1e-10*w.square;
  const kind = approx ? (vi?"gần vuông hoặc vuông":"near right or right")
    : delta>0 ? (vi?"tù":"obtuse") : (vi?"nhọn":"acute");
  const coords = points.map(p=>p.name+"("+p.x+"; "+p.y+")").join(", ");
  const prompt = vi ? "Cho "+coords+". Hãy gợi ý từng bước cách phân loại tam giác theo góc và kiểm tra bằng tích vô hướng."
    : "Given "+coords+", guide me through classifying this triangle by angles and checking with a dot product.";
  const value=reply.trim().replace(",",".");
  const valid=/^\d+(\.\d+)?$/.test(value) && Number.isFinite(Number(value));
  const correct=valid && Math.abs(Number(value)-Math.sqrt(w.square))<=0.0050000001;
  return <section className="triangleLesson">
    <h3>{vi?"Từ bảng vẽ":"From the board"} · △{name}</h3>
    <p>{vi?"Theo số đo, tam giác ":"By measurement, the triangle is "}<strong>{kind}</strong>.
      {" "}{w.name}² {approx?"≈":delta>0?">":"<"} {u.name}² + {v.name}²</p>
    <details>
      <summary>{vi?"Vì sao?":"Why?"}</summary>
      <p>{vi?"Theo định lý cosin, với góc γ đối diện cạnh dài nhất c, ta có":"By the cosine rule, for the angle γ opposite the longest side c,"}
      {" "}c² − a² − b² = −2ab cos γ. {vi?"Hiệu dương ứng với góc tù, âm ứng với góc nhọn. Chỉ khi hiệu bằng đúng 0 mới kết luận góc vuông theo định lý Pythagoras đảo.":"Positive means obtuse, negative means acute. Only exact equality proves a right angle by the converse of Pythagoras."}</p>
      <p>{vi?"Tọa độ theo ô lưới, trục y hướng lên":"Grid coordinates, y upwards"} · {coords}</p>
    </details>
    <form onSubmit={e=>{e.preventDefault();check(true)}}>
      <label>{vi?"Tính độ dài ":"Find "}{w.name} {vi?"theo ô, làm tròn đến hàng phần trăm":"in grid units, to two decimals"}
        <input inputMode="decimal" value={reply} onChange={e=>{answer(e.target.value);check(false)}}/>
      </label>
      <button type="submit">{vi?"Kiểm tra":"Check answer"}</button>
    </form>
    {checked && <p role="status">{!valid ? (vi?"Nhập số không âm.":"Enter a nonnegative number.")
      : correct ? (vi?"Chính xác!":"Correct!") : (vi?"Thử lại. Dùng công thức khoảng cách √(Δx² + Δy²).":"Try again using √(Δx² + Δy²).")}</p>}
    <button type="button" onClick={()=>window.dispatchEvent(new CustomEvent("workshop:draft",{detail:prompt}))}>
      {vi?"Soạn câu hỏi cho gia sư":"Draft a tutor question"}
    </button>
  </section>;
}
