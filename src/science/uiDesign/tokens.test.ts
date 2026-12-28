import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "vitest";
import {
  COLORS,
  COLOR_KEYS,
  CONTRAST_PAIRS,
  colorHex,
  contrastRatio,
  h1Size,
  parseHex,
  relativeLuminance,
  targetLevel,
  wcagLevel,
} from "./tokens.ts";

const repoCss = readFileSync(resolve(process.cwd(), "src/styles.css"), "utf8");
const previewCss = readFileSync(resolve(process.cwd(), "src/science/uiDesign/uiDesign.css"), "utf8");

function block(css: string, selector: RegExp): Record<string, string> {
  const match = selector.exec(css);
  if (!match?.[1]) throw new Error("CSS block not found: " + selector);
  const vars: Record<string, string> = {};
  for (const [, name, value] of match[1].matchAll(/(--[a-z-]+)\s*:\s*([^;]+);/g)) vars[name!] = value!.trim();
  return vars;
}

function normalizeHex(value: string): string {
  const v = value.trim().toLowerCase();
  if (!/^#[0-9a-f]{3,6}$/.test(v)) return v;
  return "#" + parseHex(v).map((channel) => channel.toString(16).padStart(2, "0")).join("");
}

test("relative luminance and contrast use the WCAG formula", () => {
  expect(relativeLuminance("#000000")).toBe(0);
  expect(relativeLuminance("#ffffff")).toBe(1);
  expect(contrastRatio("#ffffff", "#000000")).toBeCloseTo(21, 10);
  expect(contrastRatio("#0e6b5e", "#0e6b5e")).toBe(1);
  expect(contrastRatio("#777777", "#ffffff")).toBeCloseTo(4.478, 3);
  expect(contrastRatio("#0e6b5e", "#f7f3ea")).toBeCloseTo(5.776, 3);
  expect(contrastRatio("#1c140c", "#e0b56a")).toBeCloseTo(9.515, 3);
  // White text on the night accent would fail even the large-text threshold.
  expect(contrastRatio("#ffffff", "#e0b56a")).toBeCloseTo(1.911, 3);
});

test("WCAG and target-size thresholds sit exactly on their boundaries", () => {
  expect(wcagLevel(7)).toBe("AAA");
  expect(wcagLevel(6.99)).toBe("AA");
  expect(wcagLevel(4.5)).toBe("AA");
  expect(wcagLevel(4.49)).toBe("AA large");
  expect(wcagLevel(3)).toBe("AA large");
  expect(wcagLevel(2.99)).toBe("fail");
  expect(wcagLevel(4.5, true)).toBe("AAA");
  expect(wcagLevel(3, true)).toBe("AA");
  expect(wcagLevel(2.99, true)).toBe("fail");
  expect(targetLevel(23)).toBe("fail");
  expect(targetLevel(24)).toBe("AA");
  expect(targetLevel(43)).toBe("AA");
  expect(targetLevel(44)).toBe("AAA");
});

test("h1 clamp is a straight line cut at 30.6px and 42.5px", () => {
  expect(h1Size(320)).toBeCloseTo(30.6, 10);
  expect(h1Size(1020)).toBeCloseTo(30.6, 10);
  expect(h1Size(1200)).toBeCloseTo(36, 10);
  expect(h1Size(1440)).toBeCloseTo(42.5, 10);
});

test("every palette token matches the real styles.css day and night blocks", () => {
  const light = block(repoCss, /:root\s*\{([^}]*)\}/);
  const night = block(repoCss, /:root\[data-theme="night"\]\s*\{([^}]*)\}/);
  for (const key of COLOR_KEYS) {
    const token = COLORS[key];
    expect(normalizeHex(light[token.cssVar] ?? ""), key + " day").toBe(normalizeHex(token.day));
    expect(normalizeHex(night[token.cssVar] ?? ""), key + " night").toBe(normalizeHex(token.night));
  }
});

test("the preview theme copies the same tokens", () => {
  const day = block(previewCss, /\.uid-board\.uid-day\s*\{([^}]*)\}/);
  const night = block(previewCss, /\.uid-board\.uid-night\s*\{([^}]*)\}/);
  for (const key of COLOR_KEYS) {
    const token = COLORS[key];
    expect(normalizeHex(day[token.cssVar] ?? ""), key + " preview day").toBe(normalizeHex(token.day));
    expect(normalizeHex(night[token.cssVar] ?? ""), key + " preview night").toBe(normalizeHex(token.night));
  }
});

test("the repo still uses the type and target values quoted in the lesson", () => {
  expect(repoCss).toContain("html { font-size: 17px; }");
  expect(repoCss).toContain("font-size: clamp(1.8rem, 3vw, 2.5rem);");
  expect(repoCss).toContain("line-height: 1.65;");
  expect(repoCss).toContain(":focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }");
  expect(repoCss).toMatch(/\.pay-btn\s*\{[^}]*min-height:\s*44px;/);
  expect(repoCss).toMatch(/\.read-switch button\s*\{[^}]*min-height:\s*44px;/);
});

test("every audited pair reaches AA normal text in both themes", () => {
  for (const pair of CONTRAST_PAIRS) {
    for (const theme of ["day", "night"] as const) {
      const ratio = contrastRatio(colorHex(pair.fg, theme), colorHex(pair.bg, theme));
      expect(ratio, `${pair.fg} on ${pair.bg} (${theme})`).toBeGreaterThanOrEqual(4.5);
    }
  }
});
