import { createHash } from "node:crypto";

export const staticPolicy = `<meta http-equiv="Content-Security-Policy" content="script-src 'none'; base-uri 'none'; object-src 'none'">`;

function sourceHash(code: string) {
  const digest = createHash("sha256").update(code.replace(/\r\n?/g, "\n")).digest("base64");
  return `'sha256-${digest}'`;
}

/** Hash only the bundled shell's own inline boot scripts, before SEO content
 * is added. Browsers normalize CRLF in script text before checking the hash. */
export function protectScripts(html: string): string {
  const hashes = new Set<string>();
  for (const [, code] of html.matchAll(/<script>([\s\S]*?)<\/script>/gi)) {
    hashes.add(sourceHash(code ?? ""));
  }
  const policy = ["script-src 'self'", ...hashes].join(" ") + "; script-src-attr 'none'; base-uri 'none'; object-src 'none'";
  const marker = '<meta charset="UTF-8" />';
  if (!html.includes(marker) || html.indexOf(marker) > html.indexOf("<script")) throw new Error("Missing early charset marker in browser shell");
  return html.replace(marker, () => `${marker}\n    <meta http-equiv="Content-Security-Policy" content="${policy}">`);
}

// Check the exact template grammar emitted by this build. This check is
// deliberately read-only: a missing policy should stop publication.
export function checkDocument(path: string, doc: string) {
  const meta = /<meta http-equiv="Content-Security-Policy" content="([^"]+)">/i.exec(doc);
  if (!meta || !/^script-src (?:'none'|'self'(?: 'sha256-[a-zA-Z0-9+/]{43}=')*); (?:script-src-attr 'none'; )?base-uri 'none'; object-src 'none'$/.test(meta[1]!)) {
    throw new Error(`Missing or unexpected script policy in ${path}`);
  }
  const sources = meta[1]!.split(";")[0]!.split(" ");
  for (const match of doc.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (match.index < meta.index) throw new Error(`CSP is too late in ${path}`);
    const attrs = match[1]!.trim();
    if (attrs === 'type="application/ld+json"') {
      JSON.parse(match[2]!);
      continue;
    }
    if (attrs) {
      if (/^src="\/(?:boot|offline-reader|offline-preload)\.js"$/.test(attrs) && sources.includes("'self'") && !match[2]) continue;
      if (!sources.includes("'self'") || !/^type="module" (?:crossorigin )?src="\/assets\/[A-Za-z0-9_.-]+\.js"$/.test(attrs)) {
        throw new Error(`Unexpected script URL or attributes in ${path}`);
      }
    } else if (!sources.includes(sourceHash(match[2]!))) {
      throw new Error(`Unapproved inline script in ${path}`);
    }
  }
}

