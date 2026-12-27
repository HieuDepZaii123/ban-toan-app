import { fold } from "../lib/text.ts";
import { calculusReply } from "./calculusAt.ts";
import { exact, readLength, readNumber, same, tex } from "./exactNumber.ts";

// Match a complete, supported problem. A length alone does not identify
// a hypotenuse, and two dice need a specified distribution and condition.
export function guidedReply(text: string, english: boolean, hint: boolean, next: boolean, attempt?: string) {
  const calculus = calculusReply(text, english, hint, next, attempt);
  if (calculus || text.length > 380) return calculus;
  const s = fold(text).trim().replace(/[?.]$/, "").replace(/\s+/g, " ");
  const triangle = /^(?:cho )?tam giac ([a-z]{3}) vuong tai ([a-z])[,.:] *([a-z]{2}) *= *([1-9]\d{0,5}) *(?:,|va) *([a-z]{2}) *= *([1-9]\d{0,5})[.,] *(?:hay )?(?:tinh|tim)(?: do dai)? ([a-z]{2})$/.exec(s)
    ?? /^triangle ([a-z]{3}) is right[- ]angled at ([a-z])[,.:] *([a-z]{2}) *= *([1-9]\d{0,5}) *(?:,|and) *([a-z]{2}) *= *([1-9]\d{0,5})[.,] *(?:find|calculate) ([a-z]{2})$/.exec(s);
  const dice = /^gieo doc lap (?:hai|2) (?:con )?xuc xac (?:can doi|cong bang)[.,] *biet (?:rang )?it nhat mot con ra ([1-6]), *(?:tinh )?xac suat (?:de )?tong (?:so cham )?(?:tu (\d{1,2}) tro len|it nhat (?:la )?(\d{1,2}))(?: la bao nhieu)?$/.exec(s)
    ?? /^roll (?:two|2) fair dice independently[.,] *given (?:that )?at least one (?:die )?shows ([1-6]), *(?:what is|find) the probability of (?:a )?(?:total|sum) of at least (\d{1,2})$/.exec(s);
  if (!triangle && !dice) return;
  const en = /^(triangle|roll) /.test(s);
  const tr = (vi: string, eng: string) => en ? eng : vi;
  const invalid = tr("Nhập một số hoặc phân số có mẫu khác 0.", "Enter a number or a fraction with a nonzero denominator.");
  const correct = tr("Kết quả chính xác. Bạn đã dùng giả thiết nào?", "Exact match. Which assumption did you use?");
  if (triangle) {
    const [, vertices, vertex, left, x, right, y, opposite] = triangle.map(part => part.toUpperCase()) as
      [string, string, string, string, string, string, string, string];
    const key = (edge: string) => [...edge].sort().join("");
    if (new Set(vertices).size !== 3 || !vertices.includes(vertex)
      || key(vertices.replace(vertex, "")) !== key(opposite)
      || [key(left),key(right)].sort().join() !== [...opposite].map(p => key(vertex+p)).sort().join()) return;
    const square = BigInt(x)**2n + BigInt(y)**2n;
    const root = BigInt(Math.floor(Math.sqrt(Number(square))));
    const integral = root*root === square;
    const equation = "$"+opposite+"^2="+left+"^2+"+right+"^2="+x+"^2+"+y+"^2$";
    if (attempt !== undefined) {
      const length=readLength(attempt);
      if (!length) return tr("Nhập độ dài chính xác, ví dụ 5, √13 hoặc 2√3.", "Enter an exact length, such as 5, √13 or 2√3.");
      if (!length.positive) return tr("Độ dài cạnh huyền phải dương.", "The hypotenuse must have positive length.");
      if (same(length.square,exact(square))) return correct;
      if (!integral && readNumber(attempt)) return tr("Kết quả là số vô tỉ. Hãy giữ căn bậc hai, không làm tròn.", "The result is irrational. Keep the square root exact.");
      return tr("Kiểm tra lại bình phương của đáp án. ", "Check the square of your answer. ")+equation+".";
    }
    if (hint) return next ? equation+". "+tr("Lấy căn dương.", "Take the positive square root.")
      : tr("Góc vuông ở ", "The right angle is at ")+vertex+". "+tr("Cạnh đối diện là cạnh huyền. Viết hệ thức Pythagore.", "The opposite side is the hypotenuse. Write the Pythagorean equation.");
    return tr("Theo định lý Pythagore, ", "By the Pythagorean theorem, ")+equation+".\n"
      +tr("Vì độ dài dương nên ", "Since lengths are positive, ")+"$"+opposite+"=\\sqrt{"+square+"}"+(integral?"="+root:"")+"$.";
  }
  if (!dice) return;
  const face = Number(dice[1]), threshold = Number(dice[2] ?? dice[3]);
  // One row and one column. Their shared cell qualifies iff 2*face >= threshold.
  const perRow = Math.max(0, 7-Math.max(1,threshold-face));
  const shared = Number(2*face >= threshold);
  const hits = 2*perRow-shared;
  const result = exact(BigInt(hits),11n);
  const cue = tr("Giữ lại hàng và cột có mặt ", "Keep the row and column for face ")+face
    +tr(". Giao điểm chỉ tính một lần.", ". Count the intersection only once.");
  if (attempt !== undefined) {
    const guess=readNumber(attempt);
    if (!guess) return invalid;
    if (same(guess,result)) return correct;
    if (guess.n < 0n || guess.n > guess.d) return tr("Xác suất phải thuộc [0, 1].","A probability must be in [0, 1].");
    return tr("Chưa đúng. ", "Try again. ")+cue;
  }
  if (hint) return next ? tr("Còn $6+6-1=11$ cặp. Đếm những cặp có tổng ", "There are $6+6-1=11$ pairs left. Count the ones with sum ")+"$\\ge "+threshold+"$." : cue;
  return cue+" "+tr("Có $6+6-1=11$ cặp có thứ tự đồng khả năng.", "That leaves $6+6-1=11$ equally likely ordered pairs.")+"\n"
    +tr("Mỗi hàng hoặc cột đó có ", "That row and column each have ")+perRow+tr(" ô thỏa mãn. ", " qualifying cells. ")
    +"$P=\\frac{2\\cdot "+perRow+"-"+shared+"}{11}="+tex(result)+"$.";
}
