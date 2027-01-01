import { describe, expect, it } from "vitest";
import { calibration, noteSure, readSure } from "./confidence.ts";

const DAY = 86_400_000;

describe("chắc hay đoán", () => {
  it("đếm đúng khi chắc, khi đoán và số lần chắc mà sai trong 30 ngày", () => {
    const now = 100 * DAY;
    let rows = noteSure([], { id: "a", sure: true, right: true, at: now - DAY });
    rows = noteSure(rows, { id: "b", sure: true, right: false, at: now - DAY });
    rows = noteSure(rows, { id: "c", sure: false, right: true, at: now - DAY });
    rows = noteSure(rows, { id: "d", sure: true, right: false, at: now - 40 * DAY });
    expect(calibration(rows, now)).toEqual({ sure: { right: 1, total: 2 }, guess: { right: 1, total: 1 }, sureWrong: 1 });
  });

  it("bỏ dữ liệu hỏng", () => {
    expect(readSure([{ id: "a", sure: true, right: false, at: 1 }, { id: "b", sure: "x", right: true, at: 1 }, 3])).toEqual([{ id: "a", sure: true, right: false, at: 1 }]);
  });
});

import { thptBank } from "../thpt/bank.ts";
import { answerCard, emptyReview, requeueCard } from "../thpt/review.ts";

describe("ôn lỗi sai khi đoán", () => {
  it("đoán mà đúng thì giữ hộp, gặp lại ngày mai; chắc mà đúng thì lên hộp", () => {
    const q = thptBank[0]!;
    const state = requeueCard(emptyReview(), { id: q.id, kind: "mcq", topic: q.topic }, 0);
    const guessed = answerCard(state, q.id, true, 10 * DAY, true).cards[0]!;
    expect(guessed.box).toBe(0);
    expect(guessed.due).toBe(11 * DAY);
    expect(answerCard(state, q.id, true, 10 * DAY).cards[0]!.box).toBe(1);
  });
});
