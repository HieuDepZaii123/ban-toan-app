import { useEffect, useMemo, useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { A } from "../lib/route.tsx";
import { MathText } from "../ui/MathText.tsx";
import { diagramBlocks, sanitizeSvg } from "./diagram.ts";
import { saveDrawing } from "./saveImage.ts";

type Piece =
  | { kind: "text"; text: string }
  | { kind: "link"; href: string; label: string };

const TOKEN = /\$[^$]+\$|\[[^\]]+\]\(\/(?:(?:t\/[a-z0-9-]+|kien-thuc\/\d+\/[a-z0-9-]+)(?:\?tab=mo-phong)?|nang-cap)\)/g;

function pieces(text: string): Piece[] {
  const out: Piece[] = [];
  let cursor = 0;
  for (const match of text.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > cursor) out.push({ kind: "text", text: text.slice(cursor, start) });
    const token = match[0];
    if (token.startsWith("$")) out.push({ kind: "text", text: token });
    else {
      const link = /^\[([^\]]+)\]\((\/(?:(?:t\/[a-z0-9-]+|kien-thuc\/\d+\/[a-z0-9-]+)(?:\?tab=mo-phong)?|nang-cap))\)$/.exec(token);
      if (link?.[1] && link[2]) out.push({ kind: "link", label: link[1], href: link[2] });
    }
    cursor = start + token.length;
  }
  if (cursor < text.length) out.push({ kind: "text", text: text.slice(cursor) });
  return out;
}

function Prose({ text }: { text: string }) {
  const lines = text.split("\n").filter((line) => line.length > 0);
  return (
    <>
      {lines.map((line, index) => (
        <p key={index}>
          {pieces(line).map((piece, pieceIndex) => piece.kind === "link"
            ? <A key={pieceIndex} href={piece.href}>{piece.label}</A>
            : <MathText key={pieceIndex} text={piece.text} />)}
        </p>
      ))}
    </>
  );
}

// Render drawings in an image context: no SVG markup, styles or identifiers
// from a chat response become part of the page's own DOM.
function DiagramImage({ svg, fallback }: { svg: string; fallback: string }) {
  const lang = useLang();
  const [bad, setBad] = useState(false);
  const drawing = useMemo(() => {
    const clean = sanitizeSvg(svg);
    if (!clean) return null;
    const doc = new DOMParser().parseFromString(clean, "image/svg+xml");
    if (doc.documentElement.localName !== "svg" || doc.querySelector("parsererror")) return null;
    const label = doc.querySelector("title")?.textContent || doc.documentElement.getAttribute("aria-label") ||
      Array.from(doc.querySelectorAll("text"), el => el.textContent).join(" ").trim();
    const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(doc));
    return { label: label.slice(0, 500), url };
  }, [svg]);
  if (!drawing || bad) return <pre className="chat-ascii">{fallback}</pre>;
  return (
    <div className="chat-diagram">
      <img
        src={drawing.url}
        alt={drawing.label || (lang === "en" ? "Math diagram" : "Sơ đồ toán học")}
        style={{ maxWidth: "100%", height: "auto" }}
        onError={() => setBad(true)}
      />
      <button type="button" className="text-btn" onClick={() => void saveDrawing(drawing.url)}>
        {lang === "en" ? "Save image" : "Tải ảnh về"}
      </button>
    </div>
  );
}

function MermaidBlock({ source }: { source: string }) {
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let cancel = false;
    const id = `mmd-${Math.random().toString(36).slice(2)}`;
    void (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        if (cancel) return;
        mermaid.initialize({
          startOnLoad: false,
          suppressErrorRendering: true,
          securityLevel: "strict",
          fontFamily: "inherit",
          // The SVG filter removes foreignObject. Keep labels as native SVG text.
          htmlLabels: false,
          layout: "dagre",
        });
        const drawn = await mermaid.render(id, source);
        if (cancel) return;
        setSvg(drawn.svg);
        if (!drawn.svg) setFailed(true);
      } catch {
        if (!cancel) setFailed(true);
      }
    })();
    return () => { cancel = true; };
  }, [source]);
  if (failed) return <pre className="chat-ascii">{source}</pre>;
  return svg ? <DiagramImage svg={svg} fallback={source} /> : <div className="chat-diagram" />;
}

export function ChatText({ text }: { text: string }) {
  return (
    <div className="chat-copy">
      {diagramBlocks(text).map((block, index) => {
        if (block.kind === "mermaid") return <MermaidBlock key={`${index}:${block.text}`} source={block.text} />;
        if (block.kind === "svg") return <DiagramImage key={`${index}:${block.text}`} svg={block.text} fallback={block.text} />;
        if (block.kind === "ascii") return <pre key={index} className="chat-ascii">{block.text}</pre>;
        return <Prose key={index} text={block.text} />;
      })}
    </div>
  );
}
