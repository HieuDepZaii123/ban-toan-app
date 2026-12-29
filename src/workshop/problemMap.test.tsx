import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { RouteProvider } from "../lib/route.tsx";
import { trail } from "./workshopTrail.ts";
import { ProblemMap } from "./ProblemMap.tsx";
import { CHAPTERS, filterMap, TOOL_NAMES } from "./problemMap.ts";

beforeEach(() => setLang("vi"));

test("every problem type points to a real workshop tool", () => {
  const tools = new Set(Object.keys(trail));
  for (const c of CHAPTERS) for (const p of c.types) {
    expect(tools.has(p.tool), p.tool).toBe(true);
    expect(TOOL_NAMES[p.tool], p.tool).toBeDefined();
  }
  expect(new Set(CHAPTERS.map((c) => c.grade))).toEqual(new Set([8, 9, 10, 11, 12]));
});

test("filters by grade and by words without accents", () => {
  expect(filterMap(11, "").every((c) => c.grade === 11)).toBe(true);
  const sections = filterMap(null, "thiet dien").flatMap((c) => c.types.map((p) => p.tool));
  expect(sections).toContain("chop-lang-tru");
  expect(sections).toContain("non-tru-cau");
  expect(filterMap(10, "tiếp tuyến").flatMap((c) => c.types.map((p) => p.tool))).toEqual(["phuong-trinh-oxy"]);
  expect(filterMap(null, "zzz")).toEqual([]);
});

test("opens the matching tool", () => {
  history.replaceState(null, "", "/xuong-hinh?khu=bai-tap&cong-cu=dang-bai");
  render(<RouteProvider><ProblemMap /></RouteProvider>);
  fireEvent.click(screen.getByRole("button", { name: "Lớp 11" }));
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "cheo nhau" } });
  fireEvent.click(screen.getByRole("button", { name: "Mở Hình chóp, lăng trụ" }));
  expect(new URLSearchParams(location.search).get("cong-cu")).toBe("chop-lang-tru");
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "zzz" } });
  expect(screen.getByRole("status")).toHaveTextContent("Chưa có dạng nào khớp");
});
