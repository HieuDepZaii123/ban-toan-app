import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { fakeServer, renderAt } from "../test/render.tsx";
import { LICENSE_KEY } from "../premium/license.ts";
import { thptById } from "../thpt/bank.ts";
import { DAY_MS, REVIEW_KEY } from "../thpt/review.ts";
import { ReviewPage } from "../pages/ReviewPage.tsx";
import { FormulaCardsPage } from "../pages/FormulaCardsPage.tsx";
import { SURE_KEY } from "./confidence.ts";
import { DECK_KEY, NEW_PER_DAY } from "./formulaCards.ts";

const KEY = `bt_${"k".repeat(40)}`;

beforeEach(() => {
  setLang("en");
  localStorage.clear();
});

function plus() {
  localStorage.setItem(LICENSE_KEY, KEY);
  fakeServer({ "GET /api/premium/status": () => ({ body: { active: true, premiumUntil: Date.now() + 30 * DAY_MS, tier: "plus" } }) });
}

function oneCard() {
  const q = [...thptById.values()][0]!;
  localStorage.setItem(REVIEW_KEY, JSON.stringify({ cards: [{ id: q.id, kind: "mcq", topic: q.topic, box: 0, due: 0, added: 0, lapses: 0 }], mastered: 0, lost: {}, papers: 1 }));
  return q;
}

describe("chắc hay đoán ở Ôn lỗi sai", () => {
  test("chắc mà sai thì được nói rõ là chỗ hiểu sai", async () => {
    plus();
    const q = oneCard();
    const user = userEvent.setup();
    renderAt("/on-loi-sai", <ReviewPage />);
    await user.click(await screen.findByRole("button", { name: "Sure" }));
    await user.click(screen.getAllByRole("button", { name: /^[A-D]/ })[(q.answer + 1) % 4]!);
    expect(screen.getByText(/You were sure and still missed it/)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(SURE_KEY)!)[0]).toMatchObject({ id: q.id, sure: true, right: false });
  });

  test("đoán mà đúng thì câu gặp lại ngày mai, không lên hộp", async () => {
    plus();
    const q = oneCard();
    const user = userEvent.setup();
    renderAt("/on-loi-sai", <ReviewPage />);
    await user.click(await screen.findByRole("button", { name: "Guessing" }));
    await user.click(screen.getAllByRole("button", { name: /^[A-D]/ })[q.answer]!);
    expect(screen.getByText(/Right, but a guess, so it comes back tomorrow/)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(REVIEW_KEY)!).cards[0].box).toBe(0);
  });
});

describe("thẻ công thức", () => {
  test("xem tên, tự nhớ, rồi tự chấm; thẻ chưa nhớ quay lại cuối buổi", async () => {
    fakeServer({});
    const user = userEvent.setup();
    renderAt("/the-cong-thuc", <FormulaCardsPage />);
    expect(await screen.findByText(`${NEW_PER_DAY} cards left today`, { exact: false })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Show the formula" }));
    await user.click(screen.getByRole("button", { name: "Not yet" }));
    expect(screen.getByText(`${NEW_PER_DAY} cards left today`, { exact: false })).toBeInTheDocument();
    for (let i = 0; i < NEW_PER_DAY; i += 1) {
      await user.click(screen.getByRole("button", { name: "Show the formula" }));
      await user.click(screen.getByRole("button", { name: "I had it right" }));
    }
    expect(screen.getByText("Today's cards are done.")).toBeInTheDocument();
    expect(Object.keys(JSON.parse(localStorage.getItem(DECK_KEY)!).cards)).toHaveLength(NEW_PER_DAY);
  });
});
