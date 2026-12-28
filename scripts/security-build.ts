/** Offline build guard. No requests and no credential text in failure messages. */
import { checkDocument } from "./build/scriptPolicy.ts";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const headers: { key: string; value: string }[] = JSON.parse(readFileSync("vercel.json", "utf8")).headers
  .find((group: { source: string }) => group.source === "/(.*)")?.headers ?? [];
const rules = new Map(headers.map(({ key, value }) => [key.toLowerCase(), value]));
if (rules.get("x-content-type-options") !== "nosniff" || rules.get("x-frame-options") !== "DENY" ||
    rules.get("referrer-policy") !== "no-referrer" || !rules.get("content-security-policy")?.includes("frame-ancestors 'none'") ||
    !rules.get("permissions-policy")?.includes("camera=(self)")) throw new Error("Missing protection for static pages");

// Built files under /assets carry a content hash in their name, so browsers may keep them for a year.
const assetCache = JSON.parse(readFileSync("vercel.json", "utf8")).headers
  .find((group: { source: string }) => group.source === "/assets/(.*)")?.headers
  ?.find(({ key }: { key: string }) => key.toLowerCase() === "cache-control")?.value ?? "";
if (!/max-age=31536000/.test(assetCache) || !/immutable/.test(assetCache)) throw new Error("Missing long cache for /assets");
for (const name of readdirSync(join("dist", "assets"))) {
  // A file without a hash would be cached for a year and never update.
  if (!/-[A-Za-z0-9_-]{8}\.[a-z0-9]+$/.test(name)) throw new Error(`Unhashed file in dist/assets: ${name}`);
}

function checkPublicText(path: string, source: string) {
  // Only high-confidence indicators. This is not an exhaustive secret scanner.
  const privateMarker = /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bsb_secret_[A-Za-z0-9_-]{16,}|\bgh[pousr]_[A-Za-z0-9]{36,}|\bgithub_pat_[A-Za-z0-9_]{70,}|\bsk-proj-[A-Za-z0-9_-]{40,}|\bpostgres(?:ql)?:\/\/[^/\s"'<>:]+:[^/\s"'<>@]+@/;
  if (privateMarker.test(source)) throw new Error(`Possible private credential in ${path}. Inspect locally.`);
  for (const [, payload] of source.matchAll(/\beyJ[A-Za-z0-9_-]{8,}\.([A-Za-z0-9_-]{8,})\.[A-Za-z0-9_-]{12,}/g)) {
    if (/"role"\s*:\s*"service_role"/.test(Buffer.from(payload!, "base64url").toString("utf8"))) {
      throw new Error(`Privileged database credential in ${path}`);
    }
  }
  if (source.includes("/api/premium/status?license=")) throw new Error(`Key in old request URL in ${path}`);
}

const files = readdirSync("dist", { recursive: true, encoding: "utf8", withFileTypes: true });
let pages = 0, count = 0;
for (const entry of files) {
  if (!entry.isFile()) continue;
  if (/^\.env(?:\.|$)|\.(?:sqlite|pem|key|map)$/i.test(entry.name)) throw new Error("Private or source-only file in dist");
  if (!/\.(?:js|html|css|json|svg|webmanifest|xml|txt)$/i.test(entry.name)) continue;
  const path = join(entry.parentPath, entry.name);
  const source = readFileSync(path, "utf8");
  count++;
  checkPublicText(path, source);
  if (entry.name.endsWith(".html")) {
    if (entry.name === "offline.html" && /<script>/i.test(source)) throw new Error("Inline script blocked by hosting CSP");
    checkDocument(path, source);
    pages++;
  }
}
for (const required of ["index.html", "offline.html", "offline-reader.js", "offline-preload.js", "404.html", "sw.js"]) {
  if (!statSync(join("dist", required), { throwIfNoEntry: false })?.isFile()) throw new Error("Missing " + required);
}
console.log(`Security build check OK: ${pages} HTML documents, ${count} text assets in total.`);
