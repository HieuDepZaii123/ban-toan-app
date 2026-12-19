import type { ReactNode } from "react";
import type { Lang } from "../../lib/math.ts";

export const ink = "#213c49", green = "#00695e", rust = "#a44422", mint = "#cae8db", sand = "#f9dcc7";
export const pi = Math.PI;
export const fmt = (n: number, lang: Lang, digits = 2) =>
  Number(n.toFixed(digits)).toLocaleString(lang === "vi" ? "vi-VN" : "en-GB", { maximumFractionDigits: digits, useGrouping: false });
export type Point = [number, number];
export type Diagram = {
  label: [string, string];
  description: [string, string];
  min: number; max: number; step: number; start: number;
  draw: (value: number, lang: Lang) => { art: ReactNode; result: string };
};

export function line(a: Point, b: Point, color = ink, dashed = false, width = 1.6) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color}
    strokeWidth={width} strokeDasharray={dashed ? "4 4" : undefined}/>;
}
export function dot(p: Point, color = rust, r = 3.4, open = false) {
  return <circle cx={p[0]} cy={p[1]} r={r} stroke={color} strokeWidth={1.8} fill={open ? "#fff" : color}/>;
}
export function label(p: Point, text: string | number, color = ink, anchor: "start" | "middle" | "end" = "middle") {
  return <text x={p[0]} y={p[1]} fill={color} textAnchor={anchor} fontSize={12} fontWeight={600}>{text}</text>;
}
export function path(points: Point[], color = green, fill = "none", width = 2.2, dashed = false) {
  const Tag = fill === "none" ? "polyline" : "polygon";
  return <Tag points={points.map(p => p.join(",")).join(" ")} stroke={color} fill={fill}
    strokeWidth={width} strokeDasharray={dashed ? "5 4" : undefined} strokeLinejoin="round"/>;
}
export function samples(a: number, b: number, f: (x: number) => Point, n = 80) {
  return Array.from({length: n+1}, (_, i) => f(a+(b-a)*i/n));
}
export function plot(x0: number, x1: number, y0: number, y1: number, xName = "x", yName = "y") {
  const X = (x: number) => 22+265*(x-x0)/(x1-x0);
  const Y = (y: number) => 132-111*(y-y0)/(y1-y0);
  const pt = (x: number, y: number): Point => [X(x), Y(y)];
  const zeroX = Math.min(x1, Math.max(x0, 0)), zeroY = Math.min(y1, Math.max(y0, 0));
  const axes = <>
    {line([16,Y(zeroY)],[293,Y(zeroY)],ink,false,1)}
    {line([X(zeroX),138],[X(zeroX),15],ink,false,1)}
    {label([303,Y(zeroY)+4],xName)}
    {label([X(zeroX),11],yName)}
    {x0<=0 && y0<=0 && label([X(0)-9,Y(0)+14],"O")}
  </>;
  const curve = (f: (x:number)=>number, a=x0, b=x1, color=green, dashed=false) =>
    path(samples(a,b,x=>pt(x,f(x))),color,"none",2.2,dashed);
  return { X, Y, pt, axes, curve };
}
