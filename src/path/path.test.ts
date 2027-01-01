import { describe, expect, test } from "vitest";
import { HARD_KEYS, templateKeyOf } from "../grades/practiceGen.ts";
import { thptBank, thptById, thptTopics } from "../thpt/bank.ts";
import {
  buildPath, DAY, dayKey, DIAG_TOPICS, emptyPath, estimateTopics, examWeight, lastStudiedBefore, MAX_DAYS, NO_EXAM_DAYS, PATH_GRADES, pickDiagnostic,
  practiceSet, readPath, reasonFor, scopeTopics, SET_SIZE, taskDone, topicLevel, topicsStartedOn, weekSummary, type PathRow, type PathState, type TopicEstimate,
} from "./path.ts";

const TODAY = new Date(2027, 0, 4, 9, 0).getTime();
const at = (days: number) => new Date(2027, 0, 4 + days).getTime();

function rowsFor(topic: string, pattern: boolean[], start = TODAY - 10 * DAY, m: PathRow["m"] = "d"): PathRow[] {
  const ids = thptBank.filter((q) => q.topic === topic).map((q) => q.id);
  return pattern.map((ok, i) => ({ id: ids[i % ids.length]!, topic, ok, t: start + i * 1000, m }));
}

function estimates(grade: 10 | 11 | 12, rows: PathRow[] = [], lost: Record<string, number> = {}): Map<string, TopicEstimate> {
  return estimateTopics({ rows, lost }, scopeTopics(grade));
}

describe("kiểm tra đầu vào", () => {
  test("mỗi chủ đề một câu, đúng chủ đề, tránh dạng khó khi chủ đề có câu thường, trong phạm vi lớp", () => {
    for (const grade of PATH_GRADES) {
      const ids = pickDiagnostic(grade, "seed");
      expect(ids).toHaveLength(DIAG_TOPICS[grade].length);
      ids.forEach((id, i) => {
        const q = thptById.get(id)!;
        expect(q.topic).toBe(DIAG_TOPICS[grade][i]);
        expect(q.grade).toBeLessThanOrEqual(grade);
        const easy = thptBank.some((other) => other.topic === q.topic && !HARD_KEYS.has(templateKeyOf(other.id)));
        if (easy) expect(HARD_KEYS.has(templateKeyOf(id))).toBe(false);
      });
    }
    expect(pickDiagnostic(12, "a")).toEqual(pickDiagnostic(12, "a"));
  });

  test("lớp 12 có 12 câu và phủ cả sáu chủ đề lớp 12", () => {
    const topics = pickDiagnostic(12, "x").map((id) => thptById.get(id)!.topic);
    expect(topics).toHaveLength(12);
    for (const topic of thptTopics.filter((item) => item.grade === 12)) expect(topics).toContain(topic.id);
  });

  test("mọi chủ đề của bài kiểm tra đều có trong ngân hàng", () => {
    const known = new Set(thptTopics.map((topic) => topic.id));
    for (const grade of PATH_GRADES) for (const topic of DIAG_TOPICS[grade]) expect(known.has(topic)).toBe(true);
  });
});

describe("ước lượng mức nắm", () => {
  test("đúng nhiều thì cao, sai nhiều thì thấp, chưa làm thì chưa đo", () => {
    const rows = [...rowsFor("g12-tich-phan", [true, true, true]), ...rowsFor("g12-khoi", [false, false, false])];
    const map = estimates(12, rows);
    expect(map.get("g12-tich-phan")!.p).toBeGreaterThan(0.75);
    expect(topicLevel(map.get("g12-tich-phan"))).toBe("solid");
    expect(map.get("g12-khoi")!.p).toBeLessThan(0.3);
    expect(topicLevel(map.get("g12-khoi"))).toBe("weak");
    expect(topicLevel(map.get("g12-tiem-can"))).toBe("unmeasured");
  });

  test("đoán mà đúng chỉ tính nửa", () => {
    const sure = estimates(12, rowsFor("g12-tich-phan", [true])).get("g12-tich-phan")!.p;
    const guess = estimates(12, rowsFor("g12-tich-phan", [true]).map((row) => ({ ...row, sure: false }))).get("g12-tich-phan")!.p;
    expect(guess).toBeLessThan(sure);
    expect(guess).toBeCloseTo(0.5, 5);
  });

  test("kết quả gần đây nặng hơn: sai trước, đúng sau thì cao hơn đúng trước, sai sau", () => {
    const up = estimates(12, rowsFor("g11-dao-ham", [false, false, true, true, true])).get("g11-dao-ham")!.p;
    const down = estimates(12, rowsFor("g11-dao-ham", [true, true, true, false, false])).get("g11-dao-ham")!.p;
    expect(up).toBeGreaterThan(down);
  });

  test("điểm mất trong đề thi thử kéo mức nắm xuống", () => {
    const map = estimates(12, [], { "g12-khong-gian": 1 });
    expect(map.get("g12-khong-gian")!.measured).toBe(true);
    expect(map.get("g12-khong-gian")!.p).toBeLessThan(0.4);
    expect(map.get("g12-khong-gian")!.lost).toBe(1);
  });

  test("dùng cả câu đã làm ở Luyện THPT và câu ghi «chắc hay đoán» ở trang khác", () => {
    const q = thptBank.find((item) => item.topic === "g12-xac-suat")!;
    const viaPicks = estimateTopics({ rows: [], picks: { [q.id]: (q.answer + 1) % 4 } }, scopeTopics(12)).get("g12-xac-suat")!;
    expect(viaPicks.p).toBeLessThan(0.5);
    const viaSure = estimateTopics({ rows: [], sure: [{ id: q.id, sure: true, right: true, at: TODAY }] }, scopeTopics(12)).get("g12-xac-suat")!;
    expect(viaSure.p).toBeGreaterThan(0.5);
    expect(viaSure.measured).toBe(true);
  });
});

describe("lý do hiện cho người học", () => {
  test("chưa đo, mất điểm ở đề thi thử, còn yếu, đã khá", () => {
    expect(reasonFor(undefined)).toBe("unmeasured");
    expect(reasonFor(estimates(12, [], { "g12-khoi": 0.5 }).get("g12-khoi"))).toBe("lost");
    expect(reasonFor(estimates(12, rowsFor("g12-khoi", [false, false])).get("g12-khoi"))).toBe("weak");
    expect(reasonFor(estimates(12, rowsFor("g12-khoi", [true, true, true])).get("g12-khoi"))).toBe("keep");
  });
});

describe("trọng số và phạm vi", () => {
  test("lớp đang học nặng nhất, lớp trên không có", () => {
    expect(examWeight("g12-tich-phan", 12)).toBe(3);
    expect(examWeight("g11-dao-ham", 12)).toBe(2);
    expect(examWeight("g10-to-hop", 12)).toBe(1);
    expect(examWeight("g12-tich-phan", 11)).toBe(0);
    expect(scopeTopics(10).every((id) => id.startsWith("g10-"))).toBe(true);
  });
});

describe("lập lịch từng ngày", () => {
  test("chạy tới hôm trước ngày thi, có đề thi thử hằng tuần, tuần cuối làm đề, hôm trước ngày thi chỉ xem thẻ", () => {
    const days = buildPath({ today: TODAY, exam: at(60), grade: 12, minutes: 40, estimates: estimates(12), paid: true });
    expect(days).toHaveLength(60);
    expect(days[0]!.key).toBe(dayKey(TODAY));
    expect(days[59]!.kind).toBe("eve");
    expect(days[59]!.tasks.map((task) => task.kind)).toEqual(["cards"]);
    expect(days.filter((day) => day.kind === "mock" && day.index < 53).length).toBeGreaterThanOrEqual(7);
    const finalWeek = days.slice(53, 59);
    expect(finalWeek.every((day) => day.kind === "final")).toBe(true);
    expect(finalWeek.filter((day) => day.tasks.some((task) => task.kind === "mock"))).toHaveLength(3);
    expect(finalWeek.every((day) => day.tasks.every((task) => task.kind !== "learn"))).toBe(true);
  });

  test("chủ đề nặng điểm mà yếu đứng trước; chủ đề vững đến sau", () => {
    const rows = [
      ...rowsFor("g12-khong-gian", [false, false, false]),
      ...rowsFor("g10-to-hop", [false, false, false]),
      ...rowsFor("g12-tich-phan", [true, true, true, true]),
    ];
    const days = buildPath({ today: TODAY, exam: at(90), grade: 12, minutes: 20, estimates: estimates(12, rows) });
    const first = days[0]!.tasks.find((task) => task.kind === "practice")!;
    expect(first.topic).toBe("g12-khong-gian");
    expect(first.reason).toBe("weak");
    const order = days.flatMap((day) => day.tasks.filter((task) => task.kind === "practice").map((task) => task.topic!));
    expect(order.indexOf("g12-tich-phan")).toBeGreaterThan(order.indexOf("g12-khong-gian"));
    expect(order.indexOf("g12-tich-phan")).toBeGreaterThan(order.indexOf("g10-to-hop"));
  });

  test("không học một chủ đề hai ngày liền, và chủ đề yếu quay lại sau vài ngày", () => {
    const rows = rowsFor("g12-khong-gian", [false, false, false, false]);
    const days = buildPath({ today: TODAY, exam: at(40), grade: 12, minutes: 20, estimates: estimates(12, rows) });
    const topicOn = days.map((day) => day.tasks.find((task) => task.kind === "practice")?.topic);
    for (let i = 1; i < topicOn.length; i += 1) if (topicOn[i]) expect(topicOn[i]).not.toBe(topicOn[i - 1]);
    const hits = topicOn.map((topic, i) => (topic === "g12-khong-gian" ? i : -1)).filter((i) => i >= 0);
    expect(hits.length).toBeGreaterThanOrEqual(3);
    expect(days[hits[1]!]!.tasks.find((task) => task.topic === "g12-khong-gian")!.reason).toBe("again");
  });

  test("60 phút mỗi ngày học hai chủ đề; 20 phút đề thi thử hai tuần một lần", () => {
    const sixty = buildPath({ today: TODAY, exam: at(30), grade: 12, minutes: 60, estimates: estimates(12) });
    expect(sixty[0]!.tasks.filter((task) => task.kind === "practice")).toHaveLength(2);
    const twenty = buildPath({ today: TODAY, exam: at(60), grade: 12, minutes: 20, estimates: estimates(12) });
    expect(twenty.filter((day) => day.kind === "mock").map((day) => day.index)).toEqual([13, 27, 41]);
  });

  test("ôn lỗi sai chỉ có khi đã có gói, bài mẫu khi học từ 40 phút", () => {
    const free = buildPath({ today: TODAY, exam: at(30), grade: 12, minutes: 40, estimates: estimates(12) });
    expect(free.flatMap((day) => day.tasks).some((task) => task.kind === "review")).toBe(false);
    expect(free[0]!.tasks[0]!.kind).toBe("learn");
    const paid = buildPath({ today: TODAY, exam: at(30), grade: 12, minutes: 40, estimates: estimates(12), paid: true });
    expect(paid[0]!.tasks.some((task) => task.kind === "review")).toBe(true);
  });

  test("lập lại sau kết quả mới: chủ đề vừa làm tốt lùi ra sau", () => {
    const before = buildPath({ today: TODAY, exam: at(30), grade: 12, minutes: 20, estimates: estimates(12) });
    const top = before[0]!.tasks.find((task) => task.kind === "practice")!.topic!;
    const after = buildPath({ today: TODAY, exam: at(30), grade: 12, minutes: 20, estimates: estimates(12, rowsFor(top, [true, true, true, true, true])) });
    expect(after[0]!.tasks.find((task) => task.kind === "practice")!.topic).not.toBe(top);
  });

  test("chủ đề đã bắt đầu hôm nay giữ nguyên là việc hôm nay", () => {
    const days = buildPath({ today: TODAY, exam: at(30), grade: 12, minutes: 20, estimates: estimates(12, rowsFor("g10-to-hop", [true, true, true])), todayTopics: ["g10-to-hop"] });
    expect(days[0]!.tasks.find((task) => task.kind === "practice")!.topic).toBe("g10-to-hop");
  });

  test("không có ngày thi thì lập bốn tuần; ngày thi đã qua thì không lập; dài nhất một năm", () => {
    expect(buildPath({ today: TODAY, exam: null, grade: 11, minutes: 20, estimates: estimates(11) })).toHaveLength(NO_EXAM_DAYS);
    expect(buildPath({ today: TODAY, exam: at(0), grade: 12, minutes: 20, estimates: estimates(12) })).toHaveLength(0);
    expect(buildPath({ today: TODAY, exam: at(900), grade: 12, minutes: 20, estimates: estimates(12) })).toHaveLength(MAX_DAYS);
  });

  test("lớp 10 chỉ học chủ đề lớp 10", () => {
    const days = buildPath({ today: TODAY, exam: at(50), grade: 10, minutes: 60, estimates: estimates(10) });
    const topics = days.flatMap((day) => day.tasks).filter((task) => task.topic).map((task) => task.topic!);
    expect(topics.length).toBeGreaterThan(0);
    expect(topics.every((topic) => topic.startsWith("g10-"))).toBe(true);
  });

  test("tóm tắt theo tuần gom chủ đề và đếm đề thi thử", () => {
    const days = buildPath({ today: TODAY, exam: at(30), grade: 12, minutes: 40, estimates: estimates(12) });
    const weeks = weekSummary(days);
    expect(weeks[0]!.mocks).toBe(1);
    expect(weeks[0]!.topics.length).toBeGreaterThanOrEqual(3);
  });
});

describe("bài luyện và dữ liệu", () => {
  test("bộ câu đủ số câu, đúng chủ đề, cố định trong ngày, tránh câu đã làm hôm trước", () => {
    const state = emptyPath();
    const set = practiceSet("g12-tich-phan", dayKey(TODAY), state, 0.5);
    expect(set).toHaveLength(SET_SIZE);
    expect(set.every((q) => q.topic === "g12-tich-phan")).toBe(true);
    expect(practiceSet("g12-tich-phan", dayKey(TODAY), state, 0.5).map((q) => q.id)).toEqual(set.map((q) => q.id));
    const yesterday: PathState = { ...state, rows: set.map((q, i) => ({ id: q.id, topic: q.topic, ok: true, t: TODAY - DAY + i, m: "p" })) };
    const again = practiceSet("g12-tich-phan", dayKey(TODAY), yesterday, 0.5);
    expect(again.some((q) => set.some((old) => old.id === q.id))).toBe(false);
  });

  test("việc luyện xong khi đủ số câu; lần luyện hôm nay không tính là đã học trước", () => {
    const key = dayKey(TODAY);
    const set = practiceSet("g12-khoi", key, emptyPath(), 0.5);
    const state: PathState = { ...emptyPath(), rows: set.map((q, i) => ({ id: q.id, topic: q.topic, ok: i > 0, t: TODAY + i, m: "p" })) };
    expect(taskDone(state, { id: "x", kind: "practice", topic: "g12-khoi", minutes: 10 }, key)).toBe(true);
    expect(topicsStartedOn(state, key)).toEqual(["g12-khoi"]);
    expect(lastStudiedBefore(state, key).size).toBe(0);
  });

  test("đọc dữ liệu hỏng không vỡ, bỏ câu lạ và ngày sai dạng", () => {
    const q = thptBank[0]!;
    const state = readPath({
      grade: 12, exam: "2027-06-11", minutes: 40,
      diag: { ids: [q.id, "khong-co"], started: 1, done: 2 },
      rows: [{ id: q.id, topic: "sai", ok: true, t: 5, m: "d" }, { id: "khong-co", ok: true, t: 1, m: "d" }, "rác"],
      done: { "2027-01-04": ["a"], "hom-nay": ["b"] },
    });
    expect(state.grade).toBe(12);
    expect(state.minutes).toBe(40);
    expect(state.diag!.ids).toEqual([q.id]);
    expect(state.rows).toEqual([{ id: q.id, topic: q.topic, ok: true, t: 5, m: "d" }]);
    expect(state.done).toEqual({ "2027-01-04": ["a"] });
    expect(readPath("rác")).toEqual(emptyPath());
    expect(readPath({ grade: 9, exam: "11/6", minutes: 30 })).toEqual(emptyPath());
  });
});
