import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { RouteProvider } from "../lib/route.tsx";
import { MethodsPage } from "../pages/learn/MethodsPage.tsx";

for (const en of [false, true]) {
  test("mixed practice on " + (en ? "English" : "Vietnamese") + " methods page", () => {
    window.history.replaceState(null, "", en ? "/en/phuong-phap" : "/phuong-phap");
    render(<RouteProvider><MethodsPage path="/phuong-phap" /></RouteProvider>);
    const guide = document.getElementById("phuong-phap-hoc")!;
    expect(guide.querySelectorAll(":scope > details")).toHaveLength(4);
    fireEvent.click(screen.getByText(/Interleaving/));
    const click = (name: string) => fireEvent.click(screen.getByRole("button", {name}));
    const area = en ? "Area" : "Diện tích";
    const next = en ? "Next problem" : "Câu tiếp theo";
    click(area);
    expect(guide).toHaveTextContent(en ? "Try again" : "Thử lại");
    expect(guide).not.toHaveTextContent("= 5 m");
    click(en ? "Pythagorean theorem" : "Định lý Pythagore");
    expect(guide).toHaveTextContent("= 5 m");
    click(next);
    click(en ? "Perimeter" : "Chu vi");
    expect(guide).toHaveTextContent("14 m");
    click(next);
    click(area);
    expect(guide).toHaveTextContent("12 m²");
    click(en ? "Start again" : "Làm lại");
    expect(guide).toHaveTextContent("1/3");
  });
}
