import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import ts from "typescript";

// Both packages ship as prebundled files. Separate literal data from executable
// code so browsers can cache the tables independently of the engines.
export function separateTables(code: string, kind: "fonts" | "grammars") {
  const file = ts.createSourceFile("vendor.js", code, ts.ScriptTarget.Latest, false, ts.ScriptKind.JS);
  const literals: string[] = [];
  const parts: string[] = [];
  let cursor = 0;
  function extract(node: ts.Node) {
    const expression = code.slice(node.getStart(file), node.end);
    parts.push(code.slice(cursor, node.getStart(file)), `__btTables[${literals.length}]`);
    literals.push(expression);
    cursor = node.end;
  }
  if (kind === "fonts") {
    for (const statement of file.statements) {
      if (!ts.isVariableStatement(statement)) continue;
      for (const declaration of statement.declarationList.declarations) {
        const value = declaration.initializer;
        if (!value || value.end - value.pos < 512) continue;
        if (!ts.isArrayLiteralExpression(value) && !ts.isObjectLiteralExpression(value) && !ts.isStringLiteral(value)) continue;
        // Exclude functions, references, computed keys and other runtime expressions.
        try { JSON.parse(value.getText(file)); } catch { continue; }
        extract(value);
      }
    }
  } else {
    function visit(node: ts.Node) {
      if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)
        && node.expression.text === "loadGrammarFromJson" && node.arguments.length === 1) {
        const arg = node.arguments[0]!;
        if (ts.isStringLiteralLike(arg)) extract(arg);
        return;
      }
      ts.forEachChild(node, visit);
    }
    visit(file);
  }
  if (!literals.length) return null;
  parts.push(code.slice(cursor));
  return { body: parts.join(""), data: `export default [${literals.join(",\n")}];` };
}

export function vendorData(): Plugin {
  const tables = new Map<string, string>();
  return {
    name: "vendor-data",
    apply: "build",
    enforce: "pre",
    resolveId(id) {
      if (id === "elkjs/lib/elk.bundled.js") return fileURLToPath(new URL("../../src/chat/elkWorker.ts", import.meta.url));
      if (tables.has(id)) return "\0" + id;
    },
    load(id) {
      if (id.startsWith("\0bt-data-")) return tables.get(id.slice(1));
    },
    transform(code, id) {
      const path = id.replaceAll("\\", "/");
      const kind = path.endsWith("/@pdf-lib/fontkit/dist/fontkit.es.js") ? "fonts"
        : path.includes("/@mermaid-js/parser/") && code.includes("loadGrammarFromJson") ? "grammars" : null;
      if (!kind) return;
      const result = separateTables(code, kind);
      if (!result) return;
      // A future parser release may spread its grammars over several modules.
      const key = "bt-data-" + kind + ":" + encodeURIComponent(path.split("/node_modules/").pop()!);
      tables.set(key, result.data);
      return { code: `import __btTables from "${key}";\n${result.body}`, map: null };
    },
  };
}
