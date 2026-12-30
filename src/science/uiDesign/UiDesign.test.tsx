import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { UiDesign } from "./UiDesign.tsx";
import { colorRoles, uiCopy } from "./copy.ts";
import { contrastRatio } from "./tokens.ts";

const twoDigits = (locale: string, value: number) =>
  value.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

test.each(["vi", "en", "fr", "ja"] as const)("renders the complete board in %s", (lang) => {
  render(<UiDesign lang={lang} />);
  expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
  expect(screen.getAllByRole("row")).toHaveLength(12);
  expect(screen.getByTestId("uid-ratio")).toBeInTheDocument();
  expect(screen.getByTestId("uid-board")).toHaveAttribute("data-theme-preview", "day");
});

test("contrast checker follows the selected theme and tokens", () => {
  render(<UiDesign lang="en" />);
  const ratio = screen.getByTestId("uid-ratio");
  expect(ratio).toHaveTextContent(twoDigits("en", contrastRatio("#0e6b5e", "#f7f3ea")) + ":1");
  expect(ratio).toHaveTextContent("5.78:1");

  fireEvent.click(screen.getByRole("button", { name: "Night" }));
  expect(screen.getByTestId("uid-board")).toHaveClass("uid-night");
  expect(ratio).toHaveTextContent(twoDigits("en", contrastRatio("#e0b56a", "#2a211b")) + ":1");
  expect(ratio).toHaveTextContent("8.25:1");

  fireEvent.click(screen.getByRole("button", { name: "Day" }));
  fireEvent.change(screen.getByLabelText("Text colour"), { target: { value: "onAccent" } });
  fireEvent.change(screen.getByLabelText("Background colour"), { target: { value: "accent" } });
  expect(ratio).toHaveTextContent("6.40:1");

  const pills = within(screen.getByRole("list", { name: "Contrast ratio" })).getAllByRole("listitem");
  expect(pills).toHaveLength(5);
  expect(pills[0]).toHaveTextContent("AA normal text · Pass");
  expect(pills[1]).toHaveTextContent("AAA normal text · Fail");
  expect(pills[2]).toHaveTextContent("AA large text · Pass");
  expect(pills[3]).toHaveTextContent("AAA large text · Pass");
  expect(pills[4]).toHaveTextContent("AA icons and outlines · Pass");

  fireEvent.click(screen.getByRole("button", { name: "Swap the two colours" }));
  expect((screen.getByLabelText("Text colour") as HTMLSelectElement).value).toBe("accent");
  expect((screen.getByLabelText("Background colour") as HTMLSelectElement).value).toBe("onAccent");
  expect(ratio).toHaveTextContent("6.40:1");
});

test("viewport slider computes the h1 clamp value", () => {
  render(<UiDesign lang="en" />);
  const h1 = screen.getByTestId("uid-h1");
  expect(h1).toHaveTextContent("h1 = 36px");
  const slider = screen.getByLabelText(/Simulated viewport width/);

  fireEvent.change(slider, { target: { value: "1440" } });
  expect(h1).toHaveTextContent("h1 = 42.5px");
  fireEvent.change(slider, { target: { value: "390" } });
  expect(h1).toHaveTextContent("h1 = 30.6px");
  expect(screen.getByText("3vw = 11.7px")).toBeInTheDocument();
});

test("touch target slider reports WCAG AA and AAA levels", () => {
  render(<UiDesign lang="en" />);
  const slider = screen.getByLabelText(/Touch target side/);
  const status = screen.getByTestId("uid-target-status");
  expect(status).toHaveTextContent("A 44px touch target meets AA and AAA.");

  fireEvent.change(slider, { target: { value: "20" } });
  expect(status).toHaveTextContent("A 20px touch target fails AA (24px needed).");
  fireEvent.change(slider, { target: { value: "30" } });
  expect(status).toHaveTextContent("A 30px touch target meets AA but not AAA (44px needed).");
});

test("real button states and reduced motion can be toggled", () => {
  render(<UiDesign lang="en" />);
  const toggle = screen.getByRole("button", { name: "Click to turn on" });
  expect(toggle).toHaveAttribute("aria-pressed", "false");
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-pressed", "true");
  expect(toggle).toHaveTextContent("On");
  expect(screen.getByRole("button", { name: "Disabled" })).toBeDisabled();

  const reduce = screen.getByRole("checkbox", { name: "Reduce motion" });
  expect(reduce).not.toBeChecked();
  fireEvent.click(reduce);
  expect(reduce).toBeChecked();
  expect(screen.getByTestId("uid-motion")).toHaveClass("uid-reduced");
  fireEvent.click(screen.getByRole("button", { name: "Replay the motion" }));
  expect(reduce).toBeChecked();
});

test("inline code from the copy renders as code", () => {
  render(<UiDesign lang="en" />);
  expect(screen.getAllByText("src/styles.css").some((node) => node.tagName === "CODE")).toBe(true);
});

test("all four languages are complete and keep the same placeholders", () => {
  for (const [key, tuple] of Object.entries(uiCopy)) {
    for (const text of tuple) expect(text.trim().length, key).toBeGreaterThan(0);
    const expected = [...tuple[0].matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
    for (const text of tuple) {
      expect([...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort(), key).toEqual(expected);
    }
  }
  for (const [key, tuple] of Object.entries(colorRoles)) {
    for (const text of tuple) expect(text.trim().length, key).toBeGreaterThan(0);
  }
});

test("layout switches preserve progress until restart", () => {
  render(<UiDesign lang="en" />);
  const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  click("Show hint");
  click("Mobile app");
  expect(screen.getByText(/Multiply each opening/)).toBeVisible();
  expect(screen.queryByText("121 million VND")).toBeNull();
  click("Calculate balance");
  click("Wide web");
  click("Reveal answer");
  expect(screen.getByText("121 million VND")).toBeVisible();
  click("Restart");
  expect(screen.queryByText(/Multiply each opening/)).toBeNull();
  expect(screen.getByText("Progress · 0/3")).toBeVisible();
});
