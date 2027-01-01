import { describe, expect, it } from "vitest";
import { DANGS, FREE_DANGS, dangBySlug, dangOfQuestion, dangsByTopic, fadedRound, finishRound, readFaded } from "./faded.ts";

describe("bài mẫu làm mờ dần", () => {
  it("chia ngân hàng THPT thành các dạng, mỗi dạng đủ câu cho bốn chặng", () => {
    expect(DANGS.length).toBeGreaterThanOrEqual(60);
    for (const dang of DANGS) expect(dang.ids.length).toBeGreaterThanOrEqual(4);
    expect(new Set(DANGS.map((dang) => dang.slug)).size).toBe(DANGS.length);
    expect(dangsByTopic().reduce((sum, group) => sum + group.dangs.length, 0)).toBe(DANGS.length);
  });

  it("mỗi lượt dùng bốn câu khác nhau cùng dạng, và câu hỏi quy tắc có đúng một đáp án đúng", () => {
    for (const dang of DANGS) {
      for (const round of [0, 1, 2]) {
        const r = fadedRound(dang, round);
        const ids = [r.example.id, r.guided.id, r.solo.id, r.extra.id];
        expect(new Set(ids).size).toBe(4);
        for (const id of ids) expect(dang.ids).toContain(id);
        expect(r.principles.filter((text) => text === r.example.steps[0])).toHaveLength(1);
        expect(new Set(r.principles).size).toBe(r.principles.length);
        expect(r.principles.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("lượt sau đổi câu mẫu", () => {
    const dang = DANGS[0]!;
    expect(fadedRound(dang, 0).example.id).not.toBe(fadedRound(dang, 1).example.id);
  });

  it("ba dạng miễn phí là một dạng mỗi lớp", () => {
    expect(FREE_DANGS).toHaveLength(3);
    expect(FREE_DANGS.map((slug) => dangBySlug(slug)!.grade)).toEqual([10, 11, 12]);
    // Đứng đầu danh sách của lớp, để người mới thấy ngay dạng mở miễn phí.
    const groups = dangsByTopic();
    for (const slug of FREE_DANGS) {
      const grade = dangBySlug(slug)!.grade;
      expect(groups.find((group) => group.grade === grade)!.dangs[0]!.slug).toBe(slug);
    }
  });

  it("tìm được dạng của một câu", () => {
    const dang = DANGS[5]!;
    expect(dangOfQuestion(dang.ids[2]!)?.slug).toBe(dang.slug);
    expect(dangOfQuestion("khong-co")).toBeUndefined();
  });

  it("lưu tiến độ, bỏ dữ liệu hỏng", () => {
    const slug = DANGS[0]!.slug;
    let progress = finishRound({}, slug, false, 100);
    expect(progress[slug]).toEqual({ rounds: 1, solvedAt: null });
    progress = finishRound(progress, slug, true, 200);
    expect(progress[slug]).toEqual({ rounds: 2, solvedAt: 200 });
    expect(readFaded({ [slug]: { rounds: 3, solvedAt: 5 }, "khong-co": { rounds: 1 }, x: 1 })).toEqual({ [slug]: { rounds: 3, solvedAt: 5 } });
    expect(readFaded("rác")).toEqual({});
  });
});
