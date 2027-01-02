import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";

test("accounting lesson covers cash flow and restores monthly sales", () => {
  setLang("vi");
  render(<ScienceStudy id="ke-toan" />);
  expect(screen.getByText(/Chủ góp/)).toBeInTheDocument();
  const tab = (name: string) => fireEvent.click(screen.getByRole("tab", { name }));
  tab("Chuẩn thi");
  fireEvent.click(within(screen.getByRole("group", { name: "Bài luyện 1" })).getByText("Lời giải"));
  expect(screen.getByText(/tiền mặt giảm/)).toBeInTheDocument();
  tab("Nâng cao");
  const sales = within(screen.getByRole("group", { name: /Thử bán sổ tay/ }));
  for (const [value, result] of [[149,"Lợi nhuận = -20"], [150,"Hòa vốn"], [151,"Lợi nhuận = 20"]] as const) {
    fireEvent.change(sales.getByRole("slider", { name: /Số cuốn bán được/ }), { target: { value } });
    expect(sales.getByRole("status")).toHaveTextContent(result);
  }
  tab("Cơ bản");
  tab("Nâng cao");
  expect(screen.getByRole("slider", { name: /Số cuốn bán được/ })).toHaveValue("151");
});
