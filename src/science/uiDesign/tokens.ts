/** Real design tokens read from src/styles.css. uiDesign.test.ts checks every colour against that file. */

export type UiTheme = "day" | "night";

export const COLORS = {
  bg: { cssVar: "--bg", day: "#e7e0d2", night: "#1c1612" },
  sheet: { cssVar: "--sheet", day: "#f7f3ea", night: "#2a211b" },
  ink: { cssVar: "--ink", day: "#1c1915", night: "#f6ead7" },
  inkSoft: { cssVar: "--ink-soft", day: "#4e493f", night: "#d4c4ae" },
  muted: { cssVar: "--muted", day: "#5f584e", night: "#b7a48e" },
  line: { cssVar: "--line", day: "#ddd2c0", night: "#3d332b" },
  accent: { cssVar: "--accent", day: "#0e6b5e", night: "#e0b56a" },
  accentSoft: { cssVar: "--accent-soft", day: "#e4f2ee", night: "#3a2e22" },
  clay: { cssVar: "--clay", day: "#8d3d32", night: "#f0a090" },
  claySoft: { cssVar: "--clay-soft", day: "#f8ebe6", night: "#3a2420" },
  ok: { cssVar: "--ok", day: "#1c6b45", night: "#d7c48a" },
  okSoft: { cssVar: "--ok-soft", day: "#e5f4ec", night: "#2c2618" },
  onAccent: { cssVar: "--on-accent", day: "#fff", night: "#1c140c" },
  plotBg: { cssVar: "--plot-bg", day: "#fbf8f2", night: "#241c16" },
} as const;

export type ColorKey = keyof typeof COLORS;

export const COLOR_KEYS = Object.keys(COLORS) as ColorKey[];

export function colorHex(key: ColorKey, theme: UiTheme): string {
  return COLORS[key][theme];
}

/** Pairs shown in the contrast audit. Foreground first, background second. */
export const CONTRAST_PAIRS: ReadonlyArray<{ fg: ColorKey; bg: ColorKey }> = [
  { fg: "ink", bg: "bg" },
  { fg: "ink", bg: "sheet" },
  { fg: "inkSoft", bg: "sheet" },
  { fg: "muted", bg: "sheet" },
  { fg: "muted", bg: "bg" },
  { fg: "accent", bg: "sheet" },
  { fg: "accent", bg: "bg" },
  { fg: "onAccent", bg: "accent" },
  { fg: "clay", bg: "sheet" },
  { fg: "ok", bg: "sheet" },
  { fg: "accent", bg: "accentSoft" },
];

export function parseHex(hex: string): [number, number, number] {
  let h = hex.trim().replace(/^#/, "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (!/^[0-9a-fA-F]{6}$/.test(h)) throw new Error("Invalid hex colour: " + hex);
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export function linearChannel(channel8bit: number): number {
  const s = channel8bit / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

/** WCAG relative luminance: 0 for black, 1 for white. */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHex(hex);
  return 0.2126 * linearChannel(r) + 0.7152 * linearChannel(g) + 0.0722 * linearChannel(b);
}

/** WCAG contrast ratio, from 1:1 (same colour) to 21:1 (black on white). */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const lighter = Math.max(la, lb);
  const darker = Math.min(la, lb);
  return (lighter + 0.05) / (darker + 0.05);
}

export type WcagLevel = "AAA" | "AA" | "AA large" | "fail";

export function wcagLevel(ratio: number, large = false): WcagLevel {
  const aa = large ? 3 : 4.5;
  const aaa = large ? 4.5 : 7;
  if (ratio >= aaa) return "AAA";
  if (ratio >= aa) return "AA";
  return ratio >= 3 ? "AA large" : "fail";
}

export function targetLevel(sidePx: number): "AAA" | "AA" | "fail" {
  if (sidePx >= TARGET_AAA) return "AAA";
  if (sidePx >= TARGET_AA) return "AA";
  return "fail";
}

/** Thresholds from WCAG 2.2: SC 2.5.8 (AA minimum) and SC 2.5.5 (AAA enhanced). */
export const TARGET_AA = 24;
export const TARGET_AAA = 44;

/** Border radii that appear in src/styles.css. 999px is the pill shape. */
export const RADII = [4, 6, 8, 10, 12, 14, 16, 18, 999] as const;

/** h1 uses clamp(1.8rem, 3vw, 2.5rem) with a 17px root font-size. */
export const ROOT_FONT_PX = 17;
export const H1_CLAMP = { minRem: 1.8, preferredVw: 3, maxRem: 2.5 } as const;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Computed h1 font-size in CSS px for a viewport width, following the clamp() in styles.css. */
export function h1Size(viewportWidth: number, rootPx = ROOT_FONT_PX): number {
  const min = H1_CLAMP.minRem * rootPx;
  const preferred = (H1_CLAMP.preferredVw / 100) * viewportWidth;
  const max = H1_CLAMP.maxRem * rootPx;
  return clamp(preferred, min, max);
}

/** Pick dark or white text for a coloured chip, whichever contrasts more. */
export function readableTextOn(hex: string): "#1c1915" | "#ffffff" {
  return contrastRatio(hex, "#ffffff") >= contrastRatio(hex, "#1c1915") ? "#ffffff" : "#1c1915";
}
