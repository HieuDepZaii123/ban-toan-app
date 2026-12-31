import { describe, expect, it } from "vitest";
import { thptBank } from "../thpt/bank.ts";
import { DAY_MS, emptyReview, requeueCard } from "../thpt/review.ts";
import { answerKeep, buildMix, keepMastered, MIX_SIZE, readKeep, readMixDay, savedMix, withItems } from "./mix.ts";

const NOW = Date.UTC(2027, 0, 10, 8);

describe("ôn trộn hằng ngày", () => {
  it("chưa gặp chủ đề nào thì lấy lớp 12, đủ tám câu khác nhau, cố định trong ngày", () => {
    const mix = buildMix("2027-01-10", emptyReview(), {}, [], NOW);
    expect(mix).toHaveLength(MIX_SIZE);
    expect(new Set(mix.map((item) => item.question.id)).size).toBe(MIX_SIZE);
    for (const item of mix) expect(item.question.grade).toBe(12);
    expect(buildMix("2027-01-10", emptyReview(), {}, [], NOW).map((item) => item.question.id)).toEqual(mix.map((item) => item.question.id));
    expect(buildMix("2027-01-11", emptyReview(), {}, [], NOW).map((item) => item.question.id)).not.toEqual(mix.map((item) => item.question.id));
  });

  it("lấy chủ đề đã gặp, và không để hai câu liền nhau cùng chủ đề khi xếp được", () => {
    const topics = [...new Set(thptBank.filter((q) => q.grade === 10).map((q) => q.topic))].slice(0, 3);
    const review = { ...emptyReview(), lost: { [topics[0]!]: 1.5, [topics[1]!]: 0.5, [topics[2]!]: 0.25 } };
    const mix = buildMix("2027-01-10", review, {}, [], NOW);
    expect(mix).toHaveLength(MIX_SIZE);
    for (const item of mix) expect(topics).toContain(item.question.topic);
    const counts = new Map<string, number>();
    for (const item of mix) counts.set(item.question.topic, (counts.get(item.question.topic) ?? 0) + 1);
    const most = Math.max(...counts.values());
    if (most <= MIX_SIZE - most + 1) for (let i = 1; i < mix.length; i += 1) expect(mix[i]!.question.topic).not.toBe(mix[i - 1]!.question.topic);
  });

  it("câu đã thuộc quay lại sau 30 rồi 60 ngày, tối đa ba câu mỗi ngày", () => {
    const ids = thptBank.slice(0, 5).map((q) => q.id);
    let keep = ids.reduce((list, id) => keepMastered(list, id, NOW - 31 * DAY_MS), [] as ReturnType<typeof keepMastered>);
    const mix = buildMix("2027-01-10", emptyReview(), {}, keep, NOW);
    expect(mix.filter((item) => item.keep)).toHaveLength(3);
    keep = answerKeep(keep, ids[0]!, true, NOW);
    expect(keep.find((item) => item.id === ids[0])).toEqual({ id: ids[0], step: 1, due: NOW + 60 * DAY_MS });
    keep = answerKeep(keep, ids[0]!, true, NOW + 61 * DAY_MS);
    expect(keep.find((item) => item.id === ids[0])).toBeUndefined();
    keep = answerKeep(keep, ids[1]!, false, NOW);
    expect(keep.find((item) => item.id === ids[1])).toBeUndefined();
    expect(keep).toHaveLength(3);
  });

  it("câu sai về lại kế hoạch ôn lỗi sai, hẹn ngày mai", () => {
    const q = thptBank[0]!;
    const state = requeueCard(emptyReview(), { id: q.id, kind: "mcq", topic: q.topic }, NOW);
    expect(state.cards).toEqual([{ id: q.id, kind: "mcq", topic: q.topic, box: 0, due: NOW + DAY_MS, added: NOW, lapses: 0 }]);
    expect(requeueCard(state, { id: q.id, kind: "mcq", topic: q.topic }, NOW + 5).cards[0]!.lapses).toBe(1);
  });

  it("bỏ dữ liệu hỏng, đổi ngày thì làm lại từ đầu", () => {
    expect(readKeep([{ id: "khong-co", step: 0, due: 1 }, { id: thptBank[0]!.id, step: 9, due: 5 }, "x"])).toEqual([{ id: thptBank[0]!.id, step: 1, due: 5 }]);
    expect(readMixDay({ day: "2027-01-09", answers: { a: true } }, "2027-01-10")).toEqual({ day: "2027-01-10", answers: {}, ids: [], keepIds: [] });
    expect(readMixDay({ day: "2027-01-10", answers: { a: true, b: "x" } }, "2027-01-10")).toEqual({ day: "2027-01-10", answers: { a: true }, ids: [], keepIds: [] });
  });

  it("giữ nguyên bộ câu trong ngày dù câu chống quên đã được trả lời", () => {
    const q = thptBank[3]!;
    const keep = keepMastered([], q.id, NOW - 31 * DAY_MS);
    const items = buildMix("2027-01-10", emptyReview(), {}, keep, NOW);
    const day = withItems(readMixDay(null, "2027-01-10"), items);
    const back = savedMix(readMixDay(JSON.parse(JSON.stringify(day)), "2027-01-10"))!;
    expect(back.map((item) => [item.question.id, item.keep])).toEqual(items.map((item) => [item.question.id, item.keep]));
    expect(back.find((item) => item.question.id === q.id)?.keep).toBe(true);
    expect(savedMix(readMixDay(null, "2027-01-10"))).toBeNull();
  });
});
