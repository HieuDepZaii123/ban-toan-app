import { useEffect, useMemo, useState } from "react";
import { OrthographicCamera, Vector3 } from "three";
import { fmt } from "../lib/format.ts";
import { Slider } from "../ui/Slider.tsx";
import { flight } from "./scienceModels.ts";

const ticks = Array.from({ length: 9 }, (_, i) => 5 * i);

// Project the two lanes with one camera. SVG keeps text legible without a WebGL context.
function projection(yaw: number) {
  const camera = new OrthographicCamera(-26, 26, 18, -18, 0.1, 200);
  const turn = yaw * Math.PI / 180;
  camera.position.set(20 + 60 * Math.sin(turn), 32, 60 * Math.cos(turn));
  camera.lookAt(20, 8, 0);
  camera.updateMatrixWorld();
  return (x: number, y: number, z: number) => {
    const p = new Vector3(x, y, z).project(camera);
    return [260 * (1 + p.x), 180 * (1 - p.y)] as const;
  };
}

export default function ProjectileComparison({ angle, lang }: { angle: number; lang: "vi" | "en" }) {
  const vi = lang === "vi";
  const number = (n: number) => vi ? fmt(n) : fmt(n).replace(",", ".");
  const [yaw, setYaw] = useState(24);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const project = useMemo(() => projection(yaw), [yaw]);
  const lanes = useMemo(() => [angle, 90 - angle].map((a, index) => {
    const arc = flight(a);
    const z = index ? 3 : -3;
    const points = Array.from({ length: 61 }, (_, i) => {
      const { x, y } = arc.at(arc.duration * i / 60);
      return project(x, y, z).join(",");
    }).join(" ");
    return { ...arc, angle: a, name: index ? "B" : "A", z, points, color: index ? "var(--clay)" : "var(--accent)" };
  }), [angle, project]);
  const end = Math.max(...lanes.map(l => l.duration));

  useEffect(() => {
    if (!playing) return;
    let frame: number;
    let start: number | undefined;
    function move(now: number) {
      start ??= now;
      const elapsed = Math.min(end, (now - start) / 1000);
      setTime(elapsed);
      if (elapsed < end) frame = requestAnimationFrame(move);
      else setPlaying(false);
    }
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [playing, end]);

  return (
    <section className="flight-compare" aria-label={vi ? "So sánh hai góc ném" : "Compare launch angles"}>
      <p>{vi
        ? "Hai bóng được ném cùng lúc với tốc độ 20 m/s từ hai làn song song. Dự đoán bóng nào chạm đất trước và bóng nào đi xa hơn."
        : "Two balls launch together at 20 m/s in parallel lanes. Predict which lands first and which travels farther."}</p>
      <svg viewBox="0 0 520 360" className="model-chart" role="img"
        aria-label={vi ? `Quỹ đạo ném ở góc ${angle}° và ${90 - angle}°` : `Trajectories at ${angle}° and ${90 - angle}°`}>
        <polygon points={[[0,-6],[40,-6],[40,6],[0,6]].map(([x,z]) => project(x!, 0, z!).join(",")).join(" ")} fill="var(--accent-soft)" />
        {ticks.map(x => {
          const [tx, ty] = project(x, 0, 6);
          return <g key={x}>
            <polyline className="grid" points={[-6, 6].map(z => project(x, 0, z).join(",")).join(" ")} />
            {x % 10 === 0 && <text className="flight-label" x={tx} y={ty + 20} textAnchor="middle">{x} m</text>}
          </g>;
        })}
        {lanes.map(lane => {
          const { x, y } = lane.at(time);
          const [cx, cy] = project(x, y, lane.z);
          const [sx, sy] = project(x, 0, lane.z);
          const [bx, by] = project(lane.distance, 0, lane.z);
          return <g key={lane.name}>
            <polyline points={lane.points} fill="none" stroke={lane.color} strokeWidth="3" strokeDasharray={lane.name === "B" ? "8 5" : undefined} />
            <circle cx={bx} cy={by} r="6" fill="none" stroke={lane.color} strokeWidth="2" />
            <ellipse cx={sx} cy={sy} rx="11" ry="4" fill="var(--ink)" opacity=".2" />
            <line x1={cx} y1={cy} x2={sx} y2={sy} stroke={lane.color} strokeDasharray="4 4" />
            <circle cx={cx} cy={cy} r="9" fill={lane.color} stroke="var(--sheet)" strokeWidth="2" />
            <text x={cx} y={cy - 13} textAnchor="middle" className="flight-label">{lane.name}</text>
          </g>;
        })}
      </svg>
      <button type="button" className="model-check" onClick={() => {
        if (!playing) setTime(0);
        setPlaying(!playing);
      }}>{playing ? (vi ? "Dừng" : "Stop") : (vi ? "Ném hai bóng" : "Launch both")}</button>
      <Slider label={vi ? "Thời gian" : "Time"} min={0} max={Math.ceil(end * 100) / 100} step={0.01} suffix=" s"
        value={time} onChange={s => { setPlaying(false); setTime(s); }} />
      <Slider label={vi ? "Xoay góc nhìn" : "Rotate view"} min={-40} max={40} step={1} suffix="°" value={yaw} onChange={setYaw} />
      {lanes.map(l => (
        <p key={l.name}>
          <strong style={{ color: l.color }}>{l.name} · {l.angle}°</strong>
          {" · "}{vi ? "Đang ở độ cao" : "Current height"} {number(l.at(time).y)} m
          {" · "}{vi ? "Thời gian bay" : "Flight time"} {number(l.duration)} s
          {" · "}{vi ? "Tầm xa" : "Range"} {number(l.distance)} m
        </p>
      ))}
      <p>{vi
        ? "Đổi góc ném ở thanh trượt phía trên. Hai góc có tổng 90° cho cùng tầm xa trên mặt đất phẳng. Góc lớn hơn cho thời gian bay dài hơn. Thử 45° để hai bóng chạm đất cùng lúc."
        : "Change the launch angle above. Complementary angles give the same range on level ground. The steeper launch stays aloft longer. Try 45° to land both balls together."}</p>
    </section>
  );
}
