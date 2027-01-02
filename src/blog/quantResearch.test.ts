import { expect, test } from "vitest";
import { extra } from "./readings.ts";

const id = "quant-research-quan-tri-rui-ro";

test("Quant Research is a bilingual built-in article with balanced evidence", () => {
  const article = extra.find((post) => post.id === id);
  expect(article).toBeDefined();
  if (!article) return;
  expect(article.body[0].split("\n\n")).toHaveLength(12);
  expect(article.body[1].split("\n\n")).toHaveLength(12);
  expect(article.body[0]).toContain("19,67%");
  expect(article.body[0]).toContain("12,55%");
  expect(article.body[0]).toContain("8,35%");
  expect(article.body[1]).toContain("19.67%");
  expect(article.body[1]).toContain("12.55%");
  expect(article.body[1]).toContain("8.35%");
  expect(article.body[1]).toContain("not an independent rerun");
  expect(article.body[1]).toContain("does not redistribute the third-party data");
  expect(article.body[0]).toContain("không phát hành lại tệp dữ liệu bên thứ ba");
});

test("Quant Research arithmetic matches reported drawdown comparisons and its synthetic stop example", () => {
  expect(19.67 - 12.55).toBeCloseTo(7.12, 8);
  expect(12.55 - 8.35).toBeCloseTo(4.2, 8);
  const W = 100_000;
  const E = 100;
  const fee = 0.0005;
  const slip = 0.0002;
  const F = 95 * (1 - slip);
  const lossPerShare = (fill: number) => E - fill + fee * (E + fill);
  const Q = Math.min(0.01 * W / lossPerShare(F), W / (E * (1 + fee)));
  expect(Q).toBeCloseTo(195.45, 2);
  expect(Q * lossPerShare(F)).toBeCloseTo(1000, 8);
  expect(Q * lossPerShare(90 * (1 - slip))).toBeCloseTo(1976.55, 2);
});
