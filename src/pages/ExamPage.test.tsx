import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { EXAM_KEY } from "../parent/report.ts";
import { setLang } from "../lib/store.ts";
import { fakeServer, renderAt } from "../test/render.tsx";
import { ExamPage } from "./ExamPage.tsx";
import { LICENSE_KEY } from "../premium/license.ts";
import { thptById } from "../thpt/bank.ts";
import { buildPaper } from "../thpt/exam2025.ts";
import { REVIEW_KEY } from "../thpt/review.ts";

beforeEach(() => {
  localStorage.clear();
  setLang("en");
});

function startFree() {
  return screen.getByRole("button", { name: "Start the paper (90 minutes)" });
}

// The timer contains the first Submit button and the live answer count.
// Scope the queries here to avoid parsing every math answer on the paper.
function paperBar() {
  return within(screen.getByRole("timer"));
}

describe("ExamPage", () => {
  test("shows the score trend only to Premium learners with multiple papers", async () => {
    const now = Date.now();
    const history = [
      { at: now - 2 * 86_400_000, total: 5.5, mcq: 1.5, tf: 2, short: 2 },
      { at: now - 86_400_000, total: 7.25, mcq: 2, tf: 3, short: 2.25 },
    ];
    localStorage.setItem(EXAM_KEY, JSON.stringify({ active: null, last: null, history }));
    const license = "bt_abcdefghijklmnop";
    localStorage.setItem(LICENSE_KEY, license);
    localStorage.setItem("ban-toan-premium-cache", JSON.stringify({ key: license, until: now + 86_400_000 }));
    fakeServer({ "GET /api/premium/status": () => ({ body: { active: true, premiumUntil: now + 86_400_000 } }) });

    renderAt("/thi-thu", <ExamPage />);

    expect(await screen.findByRole("heading", { name: "Score progress" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Total scores across 2 papers, from 5.5 to 7.25 out of 10." })).toBeInTheDocument();
    expect(screen.getByText("Up 1.75 points")).toBeInTheDocument();
    expect(document.querySelectorAll("[data-score-point]")).toHaveLength(2);
  });

  test("does not show the score trend to free learners", () => {
    const now = Date.now();
    localStorage.setItem(EXAM_KEY, JSON.stringify({
      active: null,
      last: null,
      history: [
        { at: now - 86_400_000, total: 5, mcq: 1, tf: 2, short: 2 },
        { at: now, total: 7, mcq: 2, tf: 3, short: 2 },
      ],
    }));

    renderAt("/thi-thu", <ExamPage />);

    expect(screen.queryByRole("heading", { name: "Score progress" })).not.toBeInTheDocument();
  });

  test("caps the Premium chart at ten papers and spaces date labels", async () => {
    const now = Date.now();
    const license = "bt_abcdefghijklmnop";
    localStorage.setItem(EXAM_KEY, JSON.stringify({
      active: null,
      last: null,
      history: Array.from({ length: 12 }, (_, index) => ({
        at: now - (11 - index) * 86_400_000,
        total: 4 + (index % 5),
        mcq: 1,
        tf: 2,
        short: 1,
      })),
    }));
    localStorage.setItem(LICENSE_KEY, license);
    localStorage.setItem("ban-toan-premium-cache", JSON.stringify({ key: license, until: now + 86_400_000 }));
    fakeServer({ "GET /api/premium/status": () => ({ body: { active: true, premiumUntil: now + 86_400_000 } }) });

    renderAt("/thi-thu", <ExamPage />);

    expect(await screen.findByRole("heading", { name: "Score progress" })).toBeInTheDocument();
    expect(document.querySelectorAll("[data-score-point]")).toHaveLength(10);
    expect(document.querySelectorAll(".exam-trend-date")).toHaveLength(6);
  });

  test("lets a free learner sit one paper, then shows the score and locks further papers", async () => {
    const user = userEvent.setup();
    vi.spyOn(window, "confirm").mockReturnValue(true);
    renderAt("/thi-thu", <ExamPage />);

    expect(screen.getByText("Your first paper is free.")).toBeInTheDocument();
    await user.click(startFree());

    expect(screen.getByRole("heading", { level: 1, name: "Paper in progress" })).toBeInTheDocument();
    expect(paperBar().getByText("Answered 0/34")).toBeInTheDocument();
    const firstQuestion = screen.getByRole("group", { name: "Question 1" });
    const choice = within(firstQuestion).getAllByRole("button")[0]!;
    await user.click(choice);
    expect(choice).toHaveAttribute("aria-pressed", "true");
    expect(paperBar().getByText("Answered 1/34")).toBeInTheDocument();

    await user.click(paperBar().getByRole("button", { name: "Submit" }));

    expect(window.confirm).toHaveBeenCalledWith("33 items are unanswered. Submit anyway?");
    expect(screen.getByRole("heading", { level: 2, name: /^Last score: [\d.]+\/10$/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Past papers" })).toBeInTheDocument();
    expect(screen.getByText("You have used your free paper.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Start/ })).not.toBeInTheDocument();
  });

  test("offers Premium learners a focus paper on their weakest topics and keeps it across a reload", async () => {
    const user = userEvent.setup();
    const now = Date.now();
    localStorage.setItem(REVIEW_KEY, JSON.stringify({ cards: [], mastered: 0, lost: { "g12-tich-phan": 2.5, "g11-mu-log": 1, "g10-vecto": 0.25, "g12-khoi": 0.5 }, papers: 2 }));
    localStorage.setItem(EXAM_KEY, JSON.stringify({ active: null, last: null, history: [{ at: now - 86_400_000, total: 6, mcq: 2, tf: 2, short: 2 }] }));
    const license = "bt_abcdefghijklmnop";
    localStorage.setItem(LICENSE_KEY, license);
    localStorage.setItem("ban-toan-premium-cache", JSON.stringify({ key: license, until: now + 86_400_000 }));
    fakeServer({ "GET /api/premium/status": () => ({ body: { active: true, premiumUntil: now + 86_400_000 } }) });

    const first = renderAt("/thi-thu", <ExamPage />);
    expect(screen.getByRole("heading", { name: "Weak-topic focus paper" })).toBeInTheDocument();
    expect(screen.getByText(/Antiderivatives and integrals, Exponents and logarithms, Solids\.$/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Start a focus paper" }));
    expect(screen.getByRole("heading", { level: 1, name: "Paper in progress" })).toBeInTheDocument();
    const saved = JSON.parse(localStorage.getItem(EXAM_KEY)!) as { active: { focus: string[] } };
    expect(saved.active.focus).toEqual(["g12-tich-phan", "g11-mu-log", "g12-khoi"]);
    first.unmount();

    renderAt("/thi-thu", <ExamPage />);
    expect(screen.getByRole("heading", { name: "Paper in progress" })).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(EXAM_KEY)!).active.focus).toEqual(["g12-tich-phan", "g11-mu-log", "g12-khoi"]);
  });

  test("shows free learners their weak topics but keeps the focus paper for Premium", () => {
    localStorage.setItem(REVIEW_KEY, JSON.stringify({ cards: [], mastered: 0, lost: { "g12-tich-phan": 2.5 }, papers: 1 }));
    localStorage.setItem(EXAM_KEY, JSON.stringify({ active: null, last: null, history: [{ at: Date.now(), total: 6, mcq: 2, tf: 2, short: 2 }] }));
    renderAt("/thi-thu", <ExamPage />);

    expect(screen.getByRole("heading", { name: "Weak-topic focus paper" })).toBeInTheDocument();
    expect(screen.getByText("Focus papers are Premium.", { exact: false })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Start a focus paper" })).not.toBeInTheDocument();
  });

  test("lets Premium learners lay out a new paper for printing, with its answer key", async () => {
    const user = userEvent.setup();
    const now = Date.now();
    const license = "bt_abcdefghijklmnop";
    localStorage.setItem(LICENSE_KEY, license);
    localStorage.setItem("ban-toan-premium-cache", JSON.stringify({ key: license, until: now + 86_400_000 }));
    fakeServer({ "GET /api/premium/status": () => ({ body: { active: true, premiumUntil: now + 86_400_000 } }) });
    vi.spyOn(crypto, "getRandomValues").mockImplementation(<T extends ArrayBufferView | null>(array: T): T => { (array as unknown as Uint32Array)[0] = 1679615; return array; });
    const print = vi.spyOn(window, "print").mockImplementation(() => {});
    renderAt("/thi-thu", <ExamPage />);

    await user.click(screen.getByRole("button", { name: "Make a paper to print" }));

    expect(screen.getByRole("heading", { level: 1, name: "THPT mathematics mock paper · Code ZZZZ" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Answer key · Paper code ZZZZ" })).toBeInTheDocument();
    const paper = buildPaper(1679615);
    const key = screen.getByRole("table", { name: "Part I (0.25 points each)" });
    expect(within(key).getAllByRole("cell").map((cell) => cell.textContent)).toEqual(paper.mcq.map((id) => "ABCD"[thptById.get(id)!.answer]));
    expect(screen.getByRole("table", { name: /^Part II \(1 right/ })).toBeInTheDocument();
    expect(within(screen.getByRole("table", { name: "Part III (0.5 points each)" })).getAllByRole("cell")).toHaveLength(6);
    await user.click(screen.getByRole("button", { name: "Print or save as PDF" }));
    expect(print).toHaveBeenCalledTimes(1);
    expect(localStorage.getItem(EXAM_KEY)).toBeNull();

    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("heading", { level: 1, name: "2025 THPT mock exam" })).toBeInTheDocument();
  });

  test("keeps printing papers for Premium", () => {
    renderAt("/thi-thu", <ExamPage />);
    expect(screen.getByRole("heading", { name: "Print a paper" })).toBeInTheDocument();
    expect(screen.getByText("Printing papers is Premium.", { exact: false })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Make a paper to print" })).not.toBeInTheDocument();
  });

  test("stays in the paper when the learner cancels an early submit", async () => {
    const user = userEvent.setup();
    vi.spyOn(window, "confirm").mockReturnValue(false);
    renderAt("/thi-thu", <ExamPage />);

    await user.click(startFree());
    await user.click(paperBar().getByRole("button", { name: "Submit" }));

    expect(screen.getByRole("heading", { level: 1, name: "Paper in progress" })).toBeInTheDocument();
    expect(screen.queryByText(/Last score/)).not.toBeInTheDocument();
  });

  test("resumes a paper in progress after a reload, with its answers", async () => {
    const user = userEvent.setup();
    const first = renderAt("/thi-thu", <ExamPage />);
    await user.click(startFree());
    await user.type(screen.getByRole("textbox", { name: "Answer to question 1" }), "2,5");
    first.unmount();

    renderAt("/thi-thu", <ExamPage />);

    expect(screen.getByRole("heading", { name: "Paper in progress" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Answer to question 1" })).toHaveValue("2,5");
    expect(screen.getByText("Answered 1/34")).toBeInTheDocument();
  });

  test("finishes the paper on its own when the 90 minutes are already up", () => {
    const startedAt = Date.now() - 91 * 60_000;
    localStorage.setItem(EXAM_KEY, JSON.stringify({
      active: { seed: 7, startedAt, answers: { mcq: {}, tf: {}, short: {} } },
      last: null,
      history: [],
    }));

    renderAt("/thi-thu", <ExamPage />);

    expect(screen.getByRole("heading", { name: "Last score: 0/10" })).toBeInTheDocument();
    expect(screen.getByText(/· 90 min$/)).toBeInTheDocument();
  });

  test("answers the current question from the keyboard and walks the paper with the arrows", async () => {
    const user = userEvent.setup();
    renderAt("/thi-thu", <ExamPage />);
    await user.click(startFree());

    expect(screen.getByText(/^Keys: A–D or 1–4/)).toBeInTheDocument();

    const first = screen.getByRole("group", { name: "Question 1" });
    await user.keyboard("b");
    expect(within(first).getAllByRole("button")[1]).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Answered 1/34")).toBeInTheDocument();

    await user.keyboard("{ArrowDown}");
    await user.keyboard("3");
    const second = screen.getByRole("group", { name: "Question 2" });
    expect(within(second).getAllByRole("button")[2]).toHaveAttribute("aria-pressed", "true");
    expect(within(first).getAllByRole("button")[0]).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("Answered 2/34")).toBeInTheDocument();

    await user.keyboard("{ArrowUp}");
    await user.keyboard("d");
    expect(within(first).getAllByRole("button")[3]).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Answered 2/34")).toBeInTheDocument();

    await user.keyboard("{Enter}");
    expect(screen.getByRole("group", { name: "Question 2" }).closest("article")).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("group", { name: "Question 1" }).closest("article")).not.toHaveAttribute("aria-current");
  });

  test("fills a true/false question with T and F, statement by statement", async () => {
    const user = userEvent.setup();
    renderAt("/thi-thu", <ExamPage />);
    await user.click(startFree());

    for (let step = 0; step < 12; step += 1) await user.keyboard("{ArrowDown}");
    const tf = screen.getAllByRole("group", { name: "Statement a" })[0]!;

    await user.keyboard("t");
    expect(within(tf).getByRole("button", { name: "True" })).toHaveAttribute("aria-pressed", "true");
    await user.keyboard("f");
    const next = screen.getAllByRole("group", { name: "Statement b" })[0]!;
    expect(within(next).getByRole("button", { name: "False" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Answered 2/34")).toBeInTheDocument();

    // The last two statements of the same question come next; then nothing more.
    await user.keyboard("tf");
    expect(screen.getByText("Answered 4/34")).toBeInTheDocument();
    await user.keyboard("t");
    expect(screen.getByText("Answered 4/34")).toBeInTheDocument();
  });

  test("keeps shortcuts off the short answers and moves on with Enter", async () => {
    const user = userEvent.setup();
    renderAt("/thi-thu", <ExamPage />);
    await user.click(startFree());

    const answer = screen.getByRole("textbox", { name: "Answer to question 1" });
    await user.type(answer, "2,5");

    expect(screen.getByText("Answered 1/34")).toBeInTheDocument();
    const first = screen.getByRole("group", { name: "Question 1" });
    expect(within(first).getAllByRole("button").every((button) => button.getAttribute("aria-pressed") === "false")).toBe(true);

    await user.keyboard("{Enter}");
    expect(answer).not.toHaveFocus();
    expect(screen.getByRole("textbox", { name: "Answer to question 2" }).closest("article")).toHaveAttribute("aria-current", "true");
  });
});
