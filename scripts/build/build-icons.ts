import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

// All app, search and installation icons derive from the same font-free artwork.
const source = readFileSync(new URL("../../public/favicon.svg", import.meta.url), "utf8");
for (const size of [180, 192, 512]) {
  const png = new Resvg(source, { fitTo: { mode: "width", value: size } }).render().asPng();
  writeFileSync(new URL(`../../public/icon-${size}.png`, import.meta.url), png);
}
// Keep the complete mark inside the maskable icon's central 80% safe circle.
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#0e6b5e"/><g transform="translate(12 12) scale(.625)">${source}</g></svg>`;
writeFileSync(new URL("../../public/icon-maskable-512.png", import.meta.url),
  new Resvg(maskable, { fitTo: { mode: "width", value: 512 } }).render().asPng());
