import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { PositionLab } from "./PositionLab.tsx";

const value = (label: string) => screen.getByText(label).closest("div")!.querySelector("dd")!.textContent;
const slide = (label: string, to: number) => fireEvent.change(screen.getByLabelText(label), { target: { value: String(to) } });

test("the default order matches the worked example", () => {
  render(<PositionLab lang="en" />);
  expect(value("Position size (units)")).toBe("1.9617");
  expect(value("Position value")).toBe("196.17");
  expect(value("Effective leverage (value ÷ wallet)")).toBe("0.20×");
  expect(value("Initial margin")).toBe("19.62");
  expect(value("Stop price")).toBe("95.00");
  expect(value("Loss if the stop fills")).toBe("10.00");
  expect(value("Liquidation price, isolated")).toBe("90.50 (9.50%)");
  expect(value("Liquidation price, cross")).toMatch(/^None/);
  expect(screen.getByRole("status")).toHaveTextContent("The stop is reached before liquidation");
  expect(screen.getByRole("status")).toHaveTextContent("lose exactly 10.00 (1.00% of the wallet)");
});

test("raising leverage keeps the size and risk but liquidation overtakes the stop", () => {
  render(<PositionLab lang="en" />);
  slide("Leverage", 20);
  expect(value("Position size (units)")).toBe("1.9617");
  expect(value("Loss if the stop fills")).toBe("10.00");
  expect(value("Initial margin")).toBe("9.81");
  expect(value("Liquidation price, isolated")).toBe("95.53 (4.47%)");
  expect(screen.getByRole("status")).toHaveTextContent("Liquidation at 95.53 comes before your stop at 95.00");
  const row = screen.getByRole("rowheader", { name: "20×" }).closest("tr")!;
  expect(row).toHaveAttribute("aria-current", "true");
  expect(row).toHaveTextContent("No");
});

test("a short mirrors the long and cross is shown beside isolated", () => {
  render(<PositionLab lang="en" />);
  fireEvent.click(screen.getByRole("button", { name: "Short" }));
  expect(value("Stop price")).toBe("105.00");
  expect(value("Liquidation price, isolated")).toBe("109.40 (9.40%)");
  expect(value("Liquidation price, cross")).toMatch(/^\d+\.\d{2} \(/);
  fireEvent.click(screen.getByRole("button", { name: "Cross" }));
  expect(screen.getByLabelText("Other positions’ floating loss (% of wallet)")).toBeVisible();
  expect(screen.getByRole("button", { name: "Cross" })).toHaveAttribute("aria-pressed", "true");
});

test("other positions' losses only matter in cross mode", () => {
  render(<PositionLab lang="en" />);
  expect(screen.queryByLabelText("Other positions’ floating loss (% of wallet)")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Cross" }));
  slide("Other positions’ floating loss (% of wallet)", 90);
  expect(value("Liquidation price, cross")).not.toMatch(/^None/);
  expect(value("Liquidation price, isolated")).toBe("90.50 (9.50%)");
});

test("an order that needs more margin than the wallet holds is refused with a fix", () => {
  render(<PositionLab lang="en" />);
  slide("Risk per trade (% of wallet)", 5);
  slide("Stop distance (%)", 0.5);
  slide("Leverage", 5);
  expect(screen.getByRole("status")).toHaveTextContent(/Not enough margin: .* needed, 1,000\.00 available\. You need at least 8\.34× leverage/);
  expect(screen.queryByLabelText("Price move (%)")).toBeNull();
  slide("Leverage", 10);
  expect(screen.getByLabelText("Price move (%)")).toBeVisible();
});

test("moving the price reports floating P/L, then liquidation, and reset restores the example", () => {
  render(<PositionLab lang="en" />);
  slide("Price move (%)", 10);
  expect(value("Floating P/L")).toBe("19.62");
  expect(value("Return on margin")).toBe("100.0%");
  slide("Leverage", 50);
  slide("Price move (%)", -5);
  expect(value("Floating P/L")).toBe("Liquidated");
  expect(value("Return on margin")).toBe("-100.0%");
  fireEvent.click(screen.getByRole("button", { name: "Reset" }));
  expect(value("Position size (units)")).toBe("1.9617");
  expect((screen.getByLabelText("Leverage") as HTMLInputElement).value).toBe("10");
});

test("the Vietnamese edition uses comma decimals and its own wording", () => {
  render(<PositionLab lang="vi" />);
  expect(screen.getByRole("heading", { name: "Khối lượng, vị thế, đòn bẩy và ký quỹ" })).toBeVisible();
  expect(value("Khối lượng (đơn vị)")).toBe("1,9617");
  expect(value("Giá thanh lý, isolated")).toBe("90,50 (9,50%)");
  expect(screen.getByRole("status")).toHaveTextContent("Cắt lỗ chạm trước giá thanh lý");
  expect(screen.getByRole("img", { name: /Tài khoản theo giá/ })).toBeInTheDocument();
});
test("flat short has no negative zero, but an adverse move still shows a loss", () => {
  render(<PositionLab lang="vi" />);
  fireEvent.click(screen.getByRole("button", { name: "Short" }));
  expect(value("Lãi lỗ nổi")).toBe("0,00");
  expect(value("Lãi lỗ trên ký quỹ")).toBe("0,0%");
  slide("Biến động giá (%)", 1);
  expect(value("Lãi lỗ nổi")).toBe("-1,96");
});

test("the ladder uses the selected margin mode and available pool", () => {
  render(<PositionLab lang="en" />);
  const cells = (n: number) => screen.getByRole("rowheader", { name: n + "×" }).closest("tr")!.cells;
  slide("Fee per side (%)", 0);
  expect(cells(1)[2]).toHaveTextContent("—");
  expect(cells(20)[4]).toHaveTextContent("No");
  fireEvent.click(screen.getByRole("button", { name: "Cross" }));
  expect(cells(20)[4]).toHaveTextContent("✓");
  slide("Other positions’ floating loss (% of wallet)", 90);
  expect(cells(1)[4]).toHaveTextContent("No funds");
});
