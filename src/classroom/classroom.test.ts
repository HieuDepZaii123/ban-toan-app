import { describe, expect, it } from "vitest";
import { checksum, decodeAssignment, decodeResult, encodeAssignment, encodeResult, findResultCodes, newAssignmentId, type Assignment } from "./codec.ts";
import { addResults, parseClassBook, perQuestion, resultsCsv, rightCount } from "./store.ts";
import { assignmentLink, bankById, knownQuestion, questionsFor } from "./bank.ts";

const ids = questionsFor(10, []).slice(0, 4).map((item) => item.id);
const item: Assignment = { id: "ABC234", title: "Ôn hàm số bậc hai", grade: 10, ids, due: "2027-01-05", reveal: true };
const answers = ids.map((id) => bankById.get(id)!.answer);

describe("bài giao trong đường dẫn", () => {
  it("giữ nguyên bài qua đường dẫn, kể cả chữ có dấu", () => {
    expect(decodeAssignment(encodeAssignment(item), knownQuestion)).toEqual(item);
  });
  it("đặt dữ liệu sau dấu # để không gửi lên máy chủ", () => {
    const link = assignmentLink(item, "https://ban-toan.vercel.app");
    expect(link.startsWith("https://ban-toan.vercel.app/lam-bai#")).toBe(true);
    expect(link).not.toContain("?");
  });
  it("không ghi đáp án vào đường dẫn", () => {
    const body = encodeAssignment(item).replace(/-/g, "+").replace(/_/g, "/");
    const text = atob(body + "=".repeat((4 - (body.length % 4)) % 4));
    expect(text).not.toMatch(/answer|"a":/);
  });
  it("từ chối đường dẫn bị cắt hoặc câu không có", () => {
    expect(decodeAssignment(encodeAssignment(item).slice(0, 20), knownQuestion)).toBeNull();
    expect(decodeAssignment(encodeAssignment({ ...item, ids: ["khong-co"] }), knownQuestion)).toBeNull();
    expect(decodeAssignment("", knownQuestion)).toBeNull();
  });
  it("tạo mã bài 6 ký tự không có chữ dễ nhầm", () => {
    for (let n = 0; n < 50; n += 1) expect(newAssignmentId()).toMatch(/^[A-HJ-NP-Z2-9]{6}$/);
  });
});

describe("mã kết quả", () => {
  const result = { assignment: item.id, name: "Lan 10A1", picks: [answers[0]!, -1, (answers[2]! + 1) % 4, answers[3]!], seconds: 312, at: 1798200000000 };
  it("đọc lại đúng bài nộp", () => {
    const code = encodeResult(result);
    expect(code).toMatch(/^BT-[A-Za-z0-9_-]+-[0-9A-Z]{4}$/);
    const back = decodeResult(code, item);
    expect(back).toMatchObject({ name: "Lan 10A1", picks: result.picks, seconds: 312 });
  });
  it("bắt mã chép nhầm, mã của bài khác và mã sai dạng", () => {
    const code = encodeResult(result);
    const broken = code.slice(0, 10) + (code[10] === "A" ? "B" : "A") + code.slice(11);
    expect(decodeResult(broken, item)).toBe("checksum");
    expect(decodeResult(encodeResult({ ...result, assignment: "ZZZZZZ" }), item)).toBe("other-assignment");
    expect(decodeResult(encodeResult({ ...result, picks: [0] }), item)).toBe("length");
    expect(decodeResult("xin chào", item)).toBe("format");
  });
  it("tìm mã trong tin nhắn dán vào", () => {
    const a = encodeResult(result);
    const b = encodeResult({ ...result, name: "Minh" });
    expect(findResultCodes(`Em gửi cô ạ: ${a}\nMinh: ${b} cảm ơn cô`)).toEqual([a, b]);
  });
  it("mã kiểm luôn 4 ký tự", () => {
    expect(checksum("")).toHaveLength(4);
    expect(checksum("abc")).toHaveLength(4);
  });
});

describe("sổ giao bài trên máy giáo viên", () => {
  const lan = { assignment: item.id, name: "Lan", picks: answers, seconds: 100, at: 1000 };
  it("giữ bản nộp sau cùng khi một bạn nộp lại", () => {
    let book = parseClassBook(null);
    book = addResults(book, item.id, [lan]).book;
    const again = addResults(book, item.id, [{ ...lan, name: "lan", picks: [-1, -1, -1, -1], at: 2000 }]);
    expect(again.added).toBe(0);
    expect(again.replaced).toBe(1);
    expect(again.book.results[item.id]).toHaveLength(1);
    expect(again.book.results[item.id]![0]!.at).toBe(2000);
    expect(addResults(book, item.id, [lan]).added).toBe(0);
  });
  it("tính điểm, câu nhiều bạn sai và bảng CSV", () => {
    const wrong = { ...lan, name: "Minh", picks: answers.map((value) => (value + 1) % 4) };
    expect(rightCount(lan, answers)).toBe(4);
    expect(rightCount(wrong, answers)).toBe(0);
    expect(perQuestion([lan, wrong], answers)[0]).toEqual({ index: 0, right: 1, total: 2 });
    const csv = resultsCsv(item, [lan, wrong], answers);
    expect(csv.split("\n")).toHaveLength(3);
    expect(csv).toMatch(/Lan,4,4,10,"1,7",[A-D] đúng/);
  });
  it("đọc sổ hỏng thành sổ trống", () => {
    expect(parseClassBook("{hỏng")).toEqual({ assignments: [], results: {} });
  });
});
