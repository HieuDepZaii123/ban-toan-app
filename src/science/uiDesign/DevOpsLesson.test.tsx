import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { DevOpsLesson } from "./DevOpsLesson.tsx";

const click = (name: string) => fireEvent.click(screen.getByRole("button", {name}));

test.each(["vi","en","fr","ja"] as const)("shows the CI job in %s", lang => {
  render(<DevOpsLesson lang={lang}/>);
  expect(screen.getByText("npm run test:ui")).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent("· A");
});

test("blocks release at the first failed check", () => {
  render(<DevOpsLesson lang="en"/>);
  click("Run simulation");
  expect(screen.getAllByText("Skipped")).toHaveLength(3);
  click("Missing protection headers");
  click("Run simulation");
  expect(screen.getAllByText("Skipped")).toHaveLength(2);
  expect(screen.getByRole("status")).toHaveTextContent("Serving · A");
});

test("rolls back a failed release and resets for a stable fix", () => {
  render(<DevOpsLesson lang="en"/>);
  click("Page fails after release");
  click("Run simulation");
  expect(screen.getByRole("status")).toHaveTextContent("Serving · B");
  click("Roll back to A");
  expect(screen.getByRole("status")).toHaveTextContent("Serving · A");
  click("Stable fix");
  click("Run simulation");
  expect(screen.getAllByText("Passed")).toHaveLength(7);
  expect(screen.getByRole("status")).toHaveTextContent("Serving · B");
  expect(screen.queryByText("Roll back to A")).toBeNull();
});
