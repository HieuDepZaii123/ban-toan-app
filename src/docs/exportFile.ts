import regularUrl from "./fonts/Sans-Regular.ttf";
import boldUrl from "./fonts/Sans-Bold.ttf";
import italicUrl from "./fonts/Sans-Italic.ttf";
import { downloadBytes } from "./download.ts";
import type { FigureImage } from "./figureImage.ts";
import { figureFrom } from "./figures/index.ts";
import { parseDoc } from "./model.ts";

/** Vẽ SVG lên canvas để có ảnh PNG cho PDF và Word. Trả null khi trình duyệt không vẽ được. */
async function rasterize(svg: string, width: number, height: number, scale = 2): Promise<Uint8Array | null> {
  if (typeof document === "undefined" || typeof Image === "undefined") return null;
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("svg"));
      img.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Ảnh PNG của từng dòng [[Hình: ...]], theo thứ tự trong bản soạn. */
export async function figureImages(source: string): Promise<Array<FigureImage | null>> {
  const out: Array<FigureImage | null> = [];
  for (const block of parseDoc(source)) {
    if (block.kind !== "figure") continue;
    const made = figureFrom(block.description);
    if (!made.ok) { out.push(null); continue; }
    const png = await rasterize(made.figure.svg, made.figure.width, made.figure.height);
    out.push(png ? { png, width: made.figure.width, height: made.figure.height } : null);
  }
  return out;
}

async function fontBytes(url: string): Promise<Uint8Array> {
  const response = await fetch(url);
  if (!response.ok) throw new Error("font");
  return new Uint8Array(await response.arrayBuffer());
}

/** Build a doc source into a PDF or DOCX and hand it to the browser as a download. The exporters load on demand. */
export async function exportDoc(kind: "pdf" | "docx", source: string, basename: string): Promise<string> {
  const filename = `${basename}.${kind}`;
  const images = await figureImages(source);
  if (kind === "docx") {
    const { docToDocx } = await import("./docx.ts");
    downloadBytes(docToDocx(source, images), filename, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
  } else {
    const [{ buildPdf }, regular, bold, italic] = await Promise.all([
      import("./pdf.ts"), fontBytes(regularUrl), fontBytes(boldUrl), fontBytes(italicUrl),
    ]);
    downloadBytes(await buildPdf(source, { regular, bold, italic }, images), filename, "application/pdf");
  }
  return filename;
}
