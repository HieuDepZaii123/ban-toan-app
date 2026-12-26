import { lazy, Suspense, useState } from "react";
import { A } from "../lib/route.tsx";
import { useLang } from "../ui/useLang.ts";
import { dateLabel, read } from "./recallStore.ts";
import "./recall.css";

// KaTeX is large; load it only when a saved title actually holds a formula.
const MathText = lazy(() => import("../ui/MathText.tsx").then((mod) => ({ default: mod.MathText })));

function Title({ text }: { text: string }) {
  if (!text.includes("$") && !text.includes("{{plot")) return <>{text}</>;
  return <Suspense fallback={<span className="mathline">{text.replace(/\$/g, "")}</span>}><MathText text={text} /></Suspense>;
}

export function RecallList() {
  const en = useLang() === "en";
  const [rows] = useState(() => read().sort((a,b) => a.due - b.due));
  const [today] = useState(Date.now);
  if (!rows.length) return null;
  const count = rows.filter(row => row.due <= today).length;
  return <details className="recall-list" open={count > 0}>
    <summary>{en ? "Review plan" : "Lịch tự ôn"} · {count} {en ? "due" : "bài đến hạn"}</summary>
    <ul>{rows.map(row => <li key={row.path}>
      <A href={row.path}><Title text={en && row.titleEn || row.title} /></A>
      {" · "}{row.due <= today ? (en ? "Review now" : "Ôn ngay") : dateLabel(row.due,en)}
    </li>)}</ul>
  </details>;
}
