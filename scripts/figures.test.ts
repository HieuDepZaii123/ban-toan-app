/**
 * Bộ vẽ hình từ mô tả: đọc đúng, vẽ đúng số đo, chèn vào bản xem, TXT, DOCX và PDF.
 * Run with: tsx scripts/figures.test.ts
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describeFigure, normalizeFormula } from "../src/docs/figures/describe.ts";
import { drawFigure, pretty } from "../src/docs/figures/draw.ts";
import { FIGURE_EXAMPLES, figureFrom, figureLine } from "../src/docs/figures/index.ts";
import { fromSides, foot, circumcircle, dist } from "../src/docs/figures/geometry.ts";
import { parseDoc } from "../src/docs/model.ts";
import { renderDoc } from "../src/docs/render.ts";
import { docToPlain } from "../src/docs/plain.ts";
import { docToDocx } from "../src/docs/docx.ts";
import { buildPdf } from "../src/docs/pdf.ts";
import { readStoredZip } from "../src/docs/zip.ts";
import { PDFDocument } from "pdf-lib";

// Hình học nền.
const tri = fromSides(3, 4, 5)!;
assert.ok(Math.abs(dist(tri[0], tri[1]) - 3) < 1e-9 && Math.abs(dist(tri[0], tri[2]) - 4) < 1e-9 && Math.abs(dist(tri[1], tri[2]) - 5) < 1e-9);
assert.equal(fromSides(1, 1, 5), null);
const h = foot(tri[0], tri[1], tri[2]);
assert.ok(Math.abs(dist(tri[0], h) - 2.4) < 1e-9, "đường cao 3·4/5 = 2,4");
const cc = circumcircle(tri[0], tri[1], tri[2])!;
assert.ok(Math.abs(cc.r - 2.5) < 1e-9, "tam giác vuông: bán kính ngoại tiếp bằng nửa cạnh huyền");

// Đọc mô tả.
const right = describeFigure("tam giác ABC vuông tại A, AB = 3, AC = 4, đường cao AH");
assert.ok(right.ok && right.spec.kind === "triangle");
if (right.ok && right.spec.kind === "triangle") {
  assert.equal(right.spec.type, "vuong");
  assert.equal(right.spec.at, "A");
  assert.deepEqual(right.spec.sides, { AB: 3, AC: 4 });
  assert.equal(right.spec.altitude, "AH");
}
const equi = describeFigure("tam giác đều MNP cạnh 4");
assert.ok(equi.ok && equi.spec.kind === "triangle" && equi.spec.type === "deu" && equi.spec.names.join("") === "MNP");
const decimal = describeFigure("hình chữ nhật ABCD, AB = 2,5, BC = 1,5");
assert.ok(decimal.ok && decimal.spec.kind === "quad" && decimal.spec.width === 2.5 && decimal.spec.height === 1.5);
const graph = describeFigure("đồ thị y = x^2 - 2x - 3 trên [-2; 4]");
assert.ok(graph.ok && graph.spec.kind === "graph" && graph.spec.from === -2 && graph.spec.to === 4);
if (graph.ok && graph.spec.kind === "graph") assert.equal(graph.spec.curve(3, 0), 0);
assert.equal(normalizeFormula("2x(x-1)"), "2*x*(x-1)");
assert.equal(pretty("x^2-3*x"), "x²-3·x");
const line = describeFigure("trục số từ -3 đến 4, khoảng (-1; 2]");
assert.ok(line.ok && line.spec.kind === "numberline" && line.spec.interval?.openA === true && line.spec.interval.openB === false);
const bar = describeFigure("biểu đồ cột: Toán 8, Văn 6,5, Anh 9");
assert.ok(bar.ok && bar.spec.kind === "bar" && bar.spec.items.length === 3 && bar.spec.items[1]!.value === 6.5);
assert.equal(describeFigure("con mèo").ok, false);
assert.equal(describeFigure("biểu đồ cột: Toán").ok, false);

// Vẽ: SVG chỉ có phần tử vẽ, không có mã chạy.
for (const example of FIGURE_EXAMPLES) {
  const made = figureFrom(example);
  assert.ok(made.ok, example);
  if (!made.ok) continue;
  assert.match(made.figure.svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.doesNotMatch(made.figure.svg, /<script|on[a-z]+=|javascript:|href=/i, example);
  assert.ok(made.figure.alt.length > 5);
}
const bad = figureFrom("tam giác ABC, AB = 1, AC = 1, BC = 5");
assert.ok(!bad.ok && /không lập được/.test(bad.message));
const xss = figureFrom("biểu đồ cột: <script>alert(1)</script> 3, B 4");
assert.ok(xss.ok && !xss.figure.svg.includes("<script>"));
const drawn = drawFigure((describeFigure("tam giác ABC cân tại A") as { ok: true; spec: Parameters<typeof drawFigure>[0] }).spec);
assert.ok(typeof drawn !== "string" && drawn.alt === "Tam giác ABC cân tại A");

// Bản soạn.
assert.equal(figureLine("tam giác ABC"), "[[Hình: tam giác ABC]]");
const source = "# Phiếu\n\nĐề bài.\n\n[[Hình: tam giác ABC vuông tại A, AB = 3, AC = 4]]\n\n[[Hình: con mèo]]\n\nHết.";
const blocks = parseDoc(source);
assert.deepEqual(blocks.filter((block) => block.kind === "figure").map((block) => block.kind === "figure" && block.description), ["tam giác ABC vuông tại A, AB = 3, AC = 4", "con mèo"]);
const html = renderDoc(source);
assert.match(html, /<figure class="doc-figure"><svg/);
assert.match(html, /<figcaption>tam giác ABC vuông tại A, AB = 3, AC = 4<\/figcaption>/);
assert.match(html, /Chưa vẽ được hình “con mèo”/);
assert.match(docToPlain(source), /\[Hình: tam giác ABC vuông tại A, AB = 3, AC = 4\]/);

// DOCX: có ảnh thì nhúng PNG, không có thì ghi mô tả.
const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const withImage = readStoredZip(docToDocx(source, [{ png, width: 360, height: 260 }, null]));
assert.ok(withImage.has("word/media/hinh-1.png"));
assert.ok(!withImage.has("word/media/hinh-2.png"));
const docXml = new TextDecoder().decode(withImage.get("word/document.xml"));
assert.match(docXml, /<w:drawing>.*r:embed="rIdFig1"/);
assert.match(docXml, /\[Hình: con mèo\]/);
const rels = new TextDecoder().decode(withImage.get("word/_rels/document.xml.rels"));
assert.match(rels, /Id="rIdFig1".*Target="media\/hinh-1\.png"/);
assert.doesNotMatch(rels, /rIdFig2/);
assert.match(new TextDecoder().decode(withImage.get("[Content_Types].xml")), /Extension="png"/);
const noImage = new TextDecoder().decode(readStoredZip(docToDocx(source)).get("word/document.xml"));
assert.match(noImage, /\[Hình: tam giác ABC vuông tại A/);

// PDF: ảnh thật được nhúng.
function bytes(name: string): Uint8Array {
  const file = readFileSync(new URL(`../src/docs/fonts/${name}`, import.meta.url));
  return new Uint8Array(file.buffer, file.byteOffset, file.byteLength);
}
const tiny = await PDFDocument.create();
tiny.addPage([10, 10]);
// PNG 1×1 trắng hợp lệ.
const pixel = Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="), (c) => c.charCodeAt(0));
const pdfBytes = await buildPdf(source, { regular: bytes("Sans-Regular.ttf"), bold: bytes("Sans-Bold.ttf"), italic: bytes("Sans-Italic.ttf") }, [{ png: pixel, width: 360, height: 260 }, null]);
assert.equal(new TextDecoder().decode(pdfBytes.slice(0, 5)), "%PDF-");
assert.match(new TextDecoder("latin1").decode(pdfBytes), /\/Subtype \/Image/);

console.log(`figures ok (${FIGURE_EXAMPLES.length} mẫu mô tả)`);
