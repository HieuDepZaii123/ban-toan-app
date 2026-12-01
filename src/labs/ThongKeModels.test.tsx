import { render, screen } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { BoxPlot, DotPlot, Histogram, ScatterPlot } from "./ThongKeModels.tsx";
import { fiveNumber, histogramBins } from "./thongKeStats.ts";

beforeEach(() => setLang("en"));

test("histogram uses equal-width bins and preserves every observation", () => {
  const bins = histogramBins([0, 1, 2, 3], 2);
  expect(bins).toEqual([
    { start: 0, end: 1.5, count: 2 },
    { start: 1.5, end: 3, count: 2 },
  ]);
  expect(bins.reduce((sum, bin) => sum + bin.count, 0)).toBe(4);
  expect(histogramBins([2, 2, 2], 4)).toEqual([{ start: 1.5, end: 2.5, count: 3 }]);
});

test("five-number summary uses linear-interpolated quartiles", () => {
  expect(fiveNumber([1, 2, 3, 4, 5])).toEqual({ min: 1, q1: 2, median: 3, q3: 4, max: 5 });
  expect(fiveNumber([1, 2, 3, 4])).toMatchObject({ q1: 1.75, median: 2.5, q3: 3.25 });
});

test("renders dot plot, histogram, box plot and scatter model", () => {
  render(
    <>
      <DotPlot values={[1, 2, 3]} />
      <Histogram values={[1, 2, 3, 4]} />
      <BoxPlot values={[1, 2, 3, 4, 5]} />
      <ScatterPlot xs={[1, 2, 3]} ys={[2, 4, 6]} />
    </>,
  );
  expect(screen.getByRole("img", { name: /Dot plot/ })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /Frequency histogram/ })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /five-number summary/ })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /Pearson r.*r=1/ })).toBeInTheDocument();
});
