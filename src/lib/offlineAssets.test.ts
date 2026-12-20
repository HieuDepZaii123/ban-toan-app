import { expect, test } from "vitest";
import { optionalAssets } from "../../scripts/build/offlineAssets.ts";

function chunk(fileName: string, imports: string[] = [], dynamicImports: string[] = [], facadeModuleId = fileName) {
  return { fileName, isEntry: fileName === "main", imports, dynamicImports, facadeModuleId };
}

test("defers only diagram and PDF dependencies while keeping lessons, shared code and KaTeX", () => {
  const chunks = [
    chunk("main", ["ui"], ["lesson", "chat", "drawing", "doc"]),
    chunk("lesson", ["katex", "shared"]),
    chunk("chat", [], ["mermaid"]),
    chunk("mermaid", ["shared", "parser"], ["elk"], "/node_modules/mermaid/dist/mermaid.core.mjs"),
    chunk("elk", ["parser", "mermaid"]),
    chunk("parser", ["shared"]),
    chunk("drawing", [], ["es"]),
    chunk("es", ["shared"], [], "C:\\app\\node_modules\\pdf-lib\\es\\index.js"),
    chunk("doc", [], ["pdf"]),
    chunk("pdf", ["es", "fontkit"], [], "/app/src/docs/pdf.ts"),
    chunk("fontkit"),
    chunk("katex"), chunk("ui"), chunk("shared"), chunk("unrelated"),
  ];
  expect([...optionalAssets(chunks)].sort()).toEqual(["elk", "es", "fontkit", "mermaid", "parser", "pdf"]);
});

test("a statically required library stays available even if another page loads it lazily", () => {
  expect(optionalAssets([
    chunk("main", ["es"], ["es"]),
    chunk("es", ["shared"], [], "/app/node_modules/pdf-lib/es/index.js"),
    chunk("shared"),
  ]).size).toBe(0);
});
