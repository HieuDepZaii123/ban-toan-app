import { describe, expect, it } from "vitest";
import { CARD_DAYS, DEFAULT_GROUPS, FORMULA_CARDS, NEW_PER_DAY, emptyDeck, gradeCard, readDeck, todayCards } from "./formulaCards.ts";

const DAY = 86_400_000;

describe("thẻ công thức", () => {
  it("mỗi thẻ có mã riêng; mặc định bỏ nhóm ngoài đề THPT", () => {
    expect(new Set(FORMULA_CARDS.map((card) => card.id)).size).toBe(FORMULA_CARDS.length);
    expect(DEFAULT_GROUPS).not.toContain("Học máy");
    expect(DEFAULT_GROUPS.length).toBeGreaterThan(3);
  });

  it("ngày đầu có 5 thẻ mới; chấm xong thì hết thẻ mới trong ngày", () => {
    let deck = emptyDeck();
    const first = todayCards(deck, "d1", 0);
    expect(first).toHaveLength(NEW_PER_DAY);
    for (const card of first) deck = gradeCard(deck, card.id, true, "d1", 0);
    expect(todayCards(deck, "d1", 0)).toHaveLength(0);
    // Hôm sau: 5 thẻ cũ đến hạn (sau 1 ngày) và 5 thẻ mới.
    expect(todayCards(deck, "d2", DAY)).toHaveLength(2 * NEW_PER_DAY);
  });

  it("nhớ thì giãn 1, 3, 7, 21 ngày rồi thuộc; quên thì về đầu, hẹn ngày mai", () => {
    const id = FORMULA_CARDS[0]!.id;
    let deck = emptyDeck();
    let now = 0;
    for (const days of CARD_DAYS) {
      deck = gradeCard(deck, id, true, "d", now);
      if (deck.cards[id]!.box < CARD_DAYS.length) expect(deck.cards[id]!.due).toBe(now + CARD_DAYS[deck.cards[id]!.box - 1]! * DAY);
      now += days * DAY;
    }
    expect(deck.cards[id]!.box).toBe(CARD_DAYS.length);
    expect(todayCards({ ...deck, groups: [FORMULA_CARDS[0]!.group] }, "x", now * 10).map((card) => card.id)).not.toContain(id);
    deck = gradeCard(deck, id, false, "d", now);
    expect(deck.cards[id]).toEqual({ box: 0, due: now + DAY });
  });

  it("bỏ dữ liệu hỏng", () => {
    const id = FORMULA_CARDS[0]!.id;
    const deck = readDeck({ groups: ["Học máy", "khác"], cards: { [id]: { box: 2, due: 5 }, x: { box: 1, due: 1 } }, newDay: "d", newCount: 3 });
    expect(deck).toEqual({ groups: ["Học máy"], cards: { [id]: { box: 2, due: 5 } }, newDay: "d", newCount: 3 });
    expect(readDeck(null).groups).toEqual([...DEFAULT_GROUPS]);
  });
});
