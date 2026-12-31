import { fireEvent, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { renderAt } from "../test/render.tsx";
import { setLang } from "../lib/store.ts";
import { ChatPanel } from "./ChatPanel.tsx";
import { exact } from "./exactNumber.ts";
import { coach, defaults } from "./personalCoach.ts";
import { diagnose, gapFor, nextStep, similarSkill } from "./learningPath.ts";

vi.hoisted(() => vi.stubEnv("VITE_TUTOR_ONLINE", "false"));

test("points to an unproven prerequisite only after repeated misses", () => {
  expect(gapFor({ linear: { recent: "0" } }, "linear")).toBeUndefined();
  expect(gapFor({ linear: { recent: "00" } }, "linear")).toBe("fractions");
  expect(gapFor({ linear: { recent: "00" }, fractions: { recent: "111" } }, "linear")).toBeUndefined();
  expect(nextStep({})).toBe("sums");
  expect(nextStep({ sums: { recent: "111" } })).toBe("fractions");
});

test("names a likely slip without giving the answer", () => {
  const cue = diagnose("fractions", 2, 0, exact(1n, 3n), false);
  expect(cue).toContain("mẫu số");
  expect(cue).not.toContain("3/4");
  expect(diagnose("fractions", 2, 0, exact(5n, 1n), false)).toBeUndefined();
});

test("offers a similar topic only when it recognises the problem", () => {
  expect(similarSkill("Giải 2x + 3 = 11")).toBe("linear");
  expect(similarSkill("x² − 5x + 6 = 0")).toBe("quadratic");
  expect(similarSkill("2/3 + 1/4")).toBe("fractions");
  expect(similarSkill("Cho 2x + y <= 4")).toBeUndefined();
  expect(similarSkill("Cho a<b, so sánh 5a + 6 và 5b + 6")).toBeUndefined();
});

test("a second miss offers a simulation and flags the gap", () => {
  let result = coach(defaults, undefined, "Phương trình bậc nhất", "practice", false)!;
  const send = (input: string) => (result = coach(result.profile, result.round, input, "practice", false)!);
  send("9");
  expect(send("9").reply).toContain("?tab=mo-phong");
  send("Bài tiếp");
  expect(send("99").reply).toContain("hổng ở Phân số");
});

test("shows the roadmap in the tutor panel and starts practice from it", () => {
  localStorage.clear();
  setLang("vi");
  renderAt("/", <ChatPanel onClose={() => {}} />);
  fireEvent.click(screen.getByText("Lộ trình kiến thức"));
  fireEvent.click(screen.getByRole("button", { name: "Phân số" }));
  expect(screen.getByText(/Mức 1 · 1\//)).toBeTruthy();
});
