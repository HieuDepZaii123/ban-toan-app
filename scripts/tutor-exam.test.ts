/**
 * Câu trắc nghiệm A–D theo dạng đề tốt nghiệp THPT: gia sư dự phòng giải phần đề và chọn đúng phương án.
 * Run with: tsx scripts/tutor-exam.test.ts
 */
import assert from "node:assert/strict";
import { answerOf, matchChoice, splitChoices, stemToTask } from "../server/chat/examFormat.ts";
import { tutorMath } from "../server/chat/tutorMath.ts";

const cases: [string, string][] = [
  ["Câu 1. Nghiệm của phương trình 2x + 3 = 11 là A. x = 3 B. x = 4 C. x = 5 D. x = 7", "B"],
  ["Tập nghiệm của phương trình x^2 - 5x + 6 = 0 là\nA. {1; 6}\nB. {2; 3}\nC. {-2; -3}\nD. {-1; 6}", "B"],
  ["Đạo hàm của hàm số y = x^3 - 3x + 2 là A. 3x^2 - 3 B. 3x^2 + 3 C. x^2 - 3 D. 3x - 3", "A"],
  ["Giá trị của biểu thức 3/4 + 5/6 bằng A. 8/10 B. 19/12 C. 4/5 D. 15/24", "B"],
  ["Câu 5: 15% của 240 bằng A. 24 B. 30 C. 36 D. 3,6", "C"],
  ["Một nguyên hàm của f(x) = 3x^2 là A. 6x B. x^3 C. 3x^3 D. x^3/3", "B"],
  ["Tính 2^10. A. 512 B. 1000 C. 1024 D. 2048", "C"],
];

for (const [question, letter] of cases) {
  const solved = tutorMath([{ role: "user", content: question }], "vi", "solve", "ask");
  assert.match(solved.fallback, new RegExp(`Chọn ${letter}\\.$`), question);
  assert.match(solved.note, new RegExp(`Verified option for this multiple-choice question: ${letter}\\.`), question);
  const hint = tutorMath([{ role: "user", content: question }], "vi", "hint", "ask");
  assert.ok(hint.fallback, `hint for ${question}`);
  assert.doesNotMatch(hint.fallback, /Chọn [A-D]|trùng với phương án/, "a hint never gives the letter away");
}

// Stems are rewritten only as far as needed, and a question without four options is left alone.
assert.equal(stemToTask("Câu 3. Nghiệm của phương trình 3x - 6 = 0 là"), "Giải phương trình 3x - 6 = 0");
assert.equal(splitChoices("Giải phương trình 2x + 3 = 11"), null);
assert.equal(splitChoices("Chọn A. hoặc B. thôi"), null);

// No option is claimed when the solved answer matches none, or more than one.
const none = tutorMath([{ role: "user", content: "Nghiệm của phương trình 2x + 3 = 11 là A. x = 1 B. x = 2 C. x = 3 D. x = 5" }], "vi", "solve", "ask");
assert.doesNotMatch(none.fallback, /Chọn [A-D]/);
assert.equal(matchChoice({ text: "4" }, [
  { letter: "A", text: "4" }, { letter: "B", text: "4,0" }, { letter: "C", text: "5" }, { letter: "D", text: "6" },
]), null);
assert.deepEqual(answerOf("Phương trình bậc nhất: $x = 4$."), { text: "4" });

console.log("tutor exam format: ok");
