import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { fakeServer, renderAt } from "../test/render.tsx";
import { LICENSE_KEY } from "../premium/license.ts";
import { EXAM_KEY } from "../parent/report.ts";
import { thptById } from "../thpt/bank.ts";
import { buildPaper, emptyAnswers } from "../thpt/exam2025.ts";
import { DAY_MS, REVIEW_KEY } from "../thpt/review.ts";
import { FadedPage } from "../pages/FadedPage.tsx";
import { MixPage } from "../pages/MixPage.tsx";
import { ReviewPage } from "../pages/ReviewPage.tsx";
import { ExamPage } from "../pages/ExamPage.tsx";
import { DANGS, FREE_DANGS, fadedRound, dangBySlug, FADED_KEY } from "./faded.ts";
import { MIX_PREVIEW, MIX_SIZE } from "./mix.ts";
import { CAUSES_KEY } from "./causes.ts";

const KEY = `bt_${"k".repeat(40)}`;

function asTier(tier: string) {
  localStorage.setItem(LICENSE_KEY, KEY);
  fakeServer({ "GET /api/premium/status": () => ({ body: { active: true, premiumUntil: Date.now() + 30 * DAY_MS, tier } }) });
}

beforeEach(() => {
  setLang("en");
  localStorage.clear();
});

describe("bài mẫu rồi tự làm", () => {
  test("một dạng miễn phí đi đủ ba chặng và ghi là đã tự làm được", async () => {
    fakeServer({});
    const user = userEvent.setup();
    const slug = FREE_DANGS[0]!;
    const set = fadedRound(dangBySlug(slug)!, 0);
    renderAt(`/bai-mau/${slug}`, <FadedPage path={`/bai-mau/${slug}`} />);

    expect(await screen.findByText("Step 1 covered")).toBeInTheDocument();
    const ask = screen.getByRole("group", { name: /what does step 2 come from/ });
    await user.click(within(ask).getAllByRole("button")[set.principles.indexOf(set.example.steps[0])]!);
    expect(screen.getByText(/Right\. This is step 1/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Do one of the same type" }));

    expect(screen.getByText("Step 2: your turn")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Compare with the solution" }));
    await user.click(screen.getAllByRole("button", { name: /^[A-D]/ })[set.guided.answer]!);
    await user.click(screen.getByRole("button", { name: "Solve one alone" }));

    await user.click(screen.getAllByRole("button", { name: /^[A-D]/ })[set.solo.answer]!);
    expect(screen.getByText("Right, you solved this type on your own.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Finish this round" }));
    expect(screen.getByText("You can solve this type on your own.")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(FADED_KEY)!)[slug]).toMatchObject({ rounds: 1 });
  });

  test("dạng không miễn phí cần gói trả phí; Plus mở được", async () => {
    const locked = DANGS.find((dang) => !FREE_DANGS.includes(dang.slug))!.slug;
    fakeServer({});
    const free = renderAt(`/bai-mau/${locked}`, <FadedPage path={`/bai-mau/${locked}`} />);
    expect(await screen.findByText("This type needs a paid plan.")).toBeInTheDocument();
    free.unmount();
    asTier("plus");
    renderAt(`/bai-mau/${locked}`, <FadedPage path={`/bai-mau/${locked}`} />);
    expect(await screen.findByText("Step 1 covered")).toBeInTheDocument();
  });
});

describe("ôn trộn hằng ngày", () => {
  test("bản miễn phí làm thử hai câu rồi thấy Premium", async () => {
    fakeServer({});
    const user = userEvent.setup();
    renderAt("/on-tron", <MixPage />);
    for (let i = 0; i < MIX_PREVIEW; i += 1) {
      await user.click((await screen.findAllByRole("button", { name: /^A/ }))[0]!);
      await user.click(screen.getByRole("button", { name: /Next question|Done for today/ }));
    }
    expect(await screen.findByText(`You have done today's ${MIX_PREVIEW} trial questions.`)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "See Premium" })).toHaveAttribute("href", "/nang-cap?goi=premium");
  });

  test("Premium làm đủ tám câu; câu sai về Ôn lỗi sai", async () => {
    asTier("premium");
    const user = userEvent.setup();
    renderAt("/on-tron", <MixPage />);
    expect(await screen.findByText(`Question 1 of ${MIX_SIZE}`)).toBeInTheDocument();
    for (let i = 0; i < MIX_SIZE; i += 1) {
      const prompt = await screen.findByText(new RegExp(`Question ${i + 1} of ${MIX_SIZE}`));
      expect(prompt).toBeInTheDocument();
      await user.click(screen.getAllByRole("button", { name: /^[A-D]/ })[0]!);
      await user.click(screen.getByRole("button", { name: /Next question|Done for today/ }));
    }
    expect(await screen.findByText(/Today's mixed review is done/)).toBeInTheDocument();
    const review = JSON.parse(localStorage.getItem(REVIEW_KEY) ?? "{\"cards\":[]}") as { cards: unknown[] };
    const wrong = MIX_SIZE - Number(/(\d+) of 8 right/.exec(screen.getByText(/Today's mixed review is done/).textContent ?? "")?.[1] ?? 0);
    expect(review.cards).toHaveLength(wrong);
  });
});

describe("ôn lỗi sai: bạn sai vì đâu", () => {
  test("Plus chọn nguyên nhân sau câu sai và nhận cách sửa", async () => {
    asTier("plus");
    const user = userEvent.setup();
    const q = [...thptById.values()][0]!;
    localStorage.setItem(REVIEW_KEY, JSON.stringify({ cards: [{ id: q.id, kind: "mcq", topic: q.topic, box: 0, due: 0, added: 0, lapses: 0 }], mastered: 0, lost: { [q.topic]: 0.25 }, papers: 1 }));
    renderAt("/on-loi-sai", <ReviewPage />);
    const choices = await screen.findAllByRole("button", { name: /^[A-D]/ });
    await user.click(choices[(q.answer + 1) % 4]!);
    await user.click(screen.getByRole("button", { name: "Did not know the method" }));
    expect(screen.getAllByText(/Relearn this type with a worked example/).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: "Study a worked example of this type" }).getAttribute("href")).toMatch(/^\/bai-mau\//);
    expect(JSON.parse(localStorage.getItem(CAUSES_KEY)!)[0]).toMatchObject({ id: q.id, cause: "method" });
    expect(screen.getByText("Why you miss questions")).toBeInTheDocument();
  });
});

describe("nhịp làm đề", () => {
  function sitPaper() {
    const paper = buildPaper(777);
    const answers = emptyAnswers();
    const marks: Record<string, number> = {};
    let at = 0;
    paper.mcq.forEach((id, i) => {
      const q = thptById.get(id)!;
      answers.mcq[id] = i === 1 ? (q.answer + 1) % 4 : q.answer;
      at += i === 1 ? 10 * 60_000 : 2 * 60_000;
      marks[`mcq:${id}`] = at;
    });
    const startedAt = Date.now() - 60 * 60_000;
    localStorage.setItem(EXAM_KEY, JSON.stringify({ active: null, last: { seed: 777, startedAt, answers, marks, finishedAt: startedAt + at + 60_000 }, history: [{ at: startedAt, total: 2.75, mcq: 2.75, tf: 0, short: 0 }] }));
  }

  test("Pro thấy phần nào vượt giờ và câu ngốn thời gian mà vẫn sai", async () => {
    sitPaper();
    asTier("pro");
    renderAt("/thi-thu", <ExamPage />);
    expect(await screen.findByText("Your pacing")).toBeInTheDocument();
    expect(screen.getByText("Took long and still lost points:")).toBeInTheDocument();
    expect(screen.getByText(/Part I Q2: 10 min/)).toBeInTheDocument();
  });

  test("Plus thấy lời mời xem Pro", async () => {
    sitPaper();
    asTier("plus");
    renderAt("/thi-thu", <ExamPage />);
    expect(await screen.findByRole("link", { name: "See Pro" })).toHaveAttribute("href", "/nang-cap?goi=pro");
    expect(screen.queryByText("Your pacing")).not.toBeInTheDocument();
  });
});
