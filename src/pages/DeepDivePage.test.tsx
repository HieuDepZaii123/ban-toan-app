import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DIVES } from "../deepDive/dives.ts";
import { EXPERIMENTS } from "../deepDive/experiments/index.ts";
import { displayOrder } from "../lib/prng.ts";
import { renderAt } from "../test/render.tsx";
import { DeepDivePage } from "./DeepDivePage.tsx";

vi.mock("../ui/SiteHeader.tsx", () => ({ SiteHeader: () => null }));
vi.mock("../ui/SiteFooter.tsx", () => ({ SiteFooter: () => null }));

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({matches:true, addEventListener() {}, removeEventListener() {}}));
});
afterEach(() => vi.unstubAllGlobals());

function open(query = "", en = false) {
  return renderAt((en ? "/en" : "") + "/phan-tich-thpt" + query, <DeepDivePage />).container;
}

describe("Giải mã THPT", () => {
  it.each(DIVES)("opens $id, reveals steps gradually and awards one stamp on a correct answer", dive => {
    const page = open("?cd=" + dive.id);
    expect(page.querySelector(".dd-map [aria-current=true]")).toHaveTextContent(EXPERIMENTS[dive.id].title[0]);
    expect(page.querySelector(".dd-lab h3")).toHaveTextContent(EXPERIMENTS[dive.id].title[0]);
    expect(page.querySelector(".dd-lab input, .dd-lab button")).toBeInTheDocument();
    expect(page.querySelectorAll(".dd-work li")).toHaveLength(0);
    for (const k of [1,2,3]) {
      fireEvent.click(page.querySelector(".dd-work button")!);
      expect(page.querySelectorAll(".dd-work li")).toHaveLength(k);
    }
    fireEvent.click(page.querySelector(".dd-work button")!);
    expect(page.querySelectorAll(".dd-work li")).toHaveLength(0);
    const choices = page.querySelectorAll(".dd-choices button");
    const correct = displayOrder("dive-" + dive.id,4).indexOf(dive.puzzle.answer);
    fireEvent.click(choices[(correct+1)%4]!);
    expect(page.querySelector(".dd-stamped")).toBeNull();
    fireEvent.click(choices[correct]!);
    expect(choices[correct]).toHaveAttribute("data-state","right");
    expect(page.querySelector(".dd-why")).toBeInTheDocument();
    expect(page.querySelectorAll(".dd-mark")).toHaveLength(1);
    expect(page.querySelector(".katex-error")).toBeNull();
    expect(localStorage.getItem("bt-dive-stamps")).toBe(JSON.stringify([dive.id]));
  });

  it("doesn't award stamps for a hint or a reveal and can retry", () => {
    const page = open("?cd=probability");
    fireEvent.click(screen.getByText("Gợi ý"));
    expect(page.querySelector(".dd-hint")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Xem lời giải"));
    expect(page.querySelectorAll(".dd-dice span")).toHaveLength(36);
    expect(page.querySelectorAll(".dd-dice [data-match]")).toHaveLength(11);
    expect(page.querySelector(".dd-stamped")).toBeNull();
    fireEvent.click(screen.getByText("Thử lại câu đố"));
    expect(page.querySelector(".dd-why")).toBeNull();
    fireEvent.click(screen.getByText("1/11"));
    expect(page.querySelector(".dd-stamped")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Thử lại câu đố"));
    fireEvent.click(screen.getByText("1/11"));
    expect(page.querySelector(".dd-passport-top")).toHaveTextContent("1/15");
  });

  it("filters the map and maintains the language and linked lessons", () => {
    const page = open("?cd=bogus", true);
    expect(page.querySelector(".dd-map [aria-current=true]")).toHaveTextContent("Quadratic");
    for (const grade of [10,11,12]) {
      fireEvent.click(screen.getByText("Grade " + grade,{selector:".dd-filter button"}));
      const buttons = page.querySelectorAll(".dd-map button");
      expect(buttons).toHaveLength(DIVES.filter(d => d.grade === grade).length);
      fireEvent.click(buttons[0]!);
      const id = DIVES.find(d => d.grade === grade)!.id;
      expect(location.pathname).toBe("/en/phan-tich-thpt");
      expect(location.search).toBe("?cd=" + id);
      expect(page.querySelector(".dd-actions a")).toHaveAttribute("href","/en/t/"+id);
      expect(page.querySelector(".dd-lab h3")).toHaveTextContent(EXPERIMENTS[id].title[1]);
    }
    expect(page.querySelector(".dd-big")).toHaveTextContent("0.5625");
    fireEvent.click(page.querySelector('#phong-thi [role="group"] button:last-child')!);
    expect(page.querySelector(".dd-big")).toHaveTextContent("1 / 1");
  });

  it("normalizes saved stamps and confirms before wiping them", () => {
    localStorage.setItem("bt-dive-stamps",'["quadratic","quadratic","fake"]');
    const page = open();
    expect(page.querySelector(".dd-passport-top")).toHaveTextContent("1/15");
    fireEvent.click(screen.getByText("Làm lại hộ chiếu"));
    fireEvent.click(screen.getByText("Giữ lại"));
    expect(page.querySelector(".dd-mark")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Làm lại hộ chiếu"));
    fireEvent.click(screen.getByText("Xóa hết 1 tem"));
    expect(page.querySelector(".dd-stamped")).toBeNull();
    expect(localStorage.getItem("bt-dive-stamps")).toBe("[]");
  });
  it("still teaches with an unreadable passport and unavailable storage", () => {
    localStorage.setItem("bt-dive-stamps","{");
    const page = open();
    const blocked = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw Error("Blocked"); });
    try {
      fireEvent.click(screen.getByText("6 m"));
      expect(page.querySelector(".dd-passport-top")).toHaveTextContent("1/15");
    } finally {
      blocked.mockRestore();
    }
  });
});
