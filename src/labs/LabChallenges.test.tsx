import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { allLabSpecs } from "../content/labSpecs.ts";
import { getData, resetStore } from "../lib/store.ts";
import { LabChallenges } from "./LabChallenges.tsx";

test("a lab challenge puts its start on the figure and counts the challenges", () => {
  resetStore();
  localStorage.clear();
  let presets = 0;
  const spec = allLabSpecs.quadratic!;
  render(<LabChallenges id="quadratic" onPreset={() => { presets += 1; }} />);
  expect(screen.getByRole("heading", { name: "Thử thách" })).toBeTruthy();
  expect(screen.getAllByRole("button", { name: /^Thử thách \d+/ })).toHaveLength(spec.challenges.length);
  fireEvent.click(screen.getByRole("button", { name: "Đặt đề" }));
  expect(presets).toBeGreaterThan(0);
  expect(getData().params.quadratic).toBeTruthy();
});
