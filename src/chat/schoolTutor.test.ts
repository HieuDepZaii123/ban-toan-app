import {test,expect} from "vitest";
import {localReply} from "./localTutor.ts";
import {schoolTutor} from "./schoolTutor.ts";

const ask=(content:string, mode:"solve"|"hint"|"check"="solve")=>
  localReply([{role:"user",content}],"vi",mode,"ask");

// Retyped stems from paper 0123, part I, items 2–12. Not a held-out evaluation.
const exam = [
  [
    "Cho hai biến cố độc lập A và B có P(A)=0,5 và P(B)=0,4. Tính P(AB).",
    "= 0.2."
  ],
  [
    "Cho ∫ f(x)dx = sin x + C. Tính ∫ [3 + f(x)] dx.",
    "3x + sin x + C"
  ],
  [
    "Cặp số nào là nghiệm của hệ x+y-3<0 và x-y+1>0? A. (0;2) B. (-1;1) C. (1;0) D. (1;2)",
    "điều kiện: C."
  ],
  [
    "Cho cấp số cộng (un) có u1 = 5 và công sai d = -1. Tính u2.",
    "= 4."
  ],
  [
    "Cho f'(x)=x và g'(x)=x^2 trên R. Tính đạo hàm của y=f(x)+g(x).",
    "= x + x^2"
  ],
  [
    "Cho hình lập phương ABCD.A'B'C'D'. Vectơ nào bằng vectơ AB? A. D'C' B. CD C. AD D. AA'",
    "A. D'C'"
  ],
  [
    "Nghiệm của phương trình log_3(x-1)=1 là gì?",
    "x = 4."
  ],
  [
    "Hàm số F(x)=4x^3 là một nguyên hàm của hàm số nào?",
    "12x^2"
  ],
  [
    "Trong không gian Oxyz, cho A(1;5;1) và B(3;3;1). Tìm tọa độ vectơ AB.",
    "(2; -2; 0)"
  ],
  [
    "Cho cấp số nhân có số hạng đầu u1 khác 0 và công bội q>1. Viết u4 theo u1 và q.",
    "q^3"
  ],
  [
    "Thời gian học của 42 học sinh chia nhóm [10;20), [20;30), [30;40), [40;50), [50;60), [60;70) với tần số lần lượt 4,8,14,7,4,5. Trung vị thuộc nhóm nào?",
    "[30;40)"
  ]
];
test.each(exam)("exam: %s",(q,expected)=>{
  expect(ask(q!)).toContain(expected!);
  expect(ask(q!,"hint")).not.toContain(expected!);
});

test.each([
 ["0x=0","mọi x"],["0x=5","vô nghiệm"],["x-x=0","mọi x"],
 ["-2x+3=11 với x<0","nghiệm này thỏa"],["2x+3=11 với x<0","vô nghiệm"],
 ["x²=4 (x>0)","{2}"],["x^2=9, x≤-3","{-3}"],["x²=0 với x>0","Vô nghiệm"],
 ["log₂(x+3)=-2","-11/4"],["log_1(x-1)=3","khác 1"],
 ["Cho tam giác ABC. Tính diện tích.","chiều cao"],["sqrt(x+2)=","thiếu vế phải"],
 ["Hai biến cố độc lập có xác suất 0,3 và 0,7. Tính xác suất giao","0.21"],
 ["Cho cấp số cộng có u₁=8 và d=-3. Tính u₅","= -4."],
 ["Cho A(2;3;4) và B(-2;5;0). Tính tọa độ vectơ BA","(4; -2; 4)"],
 ["F(x)=-2x^5 là nguyên hàm của hàm số nào?","-10x^4"],
 ["Cho hình lập phương ABCD.A'B'C'D'. Vectơ nào bằng vectơ BA? A. AB B. CD C. D'C' D. AD","B. CD"],
 ["Cho ∫ f(x)dx = cos x + C. Tính ∫ [5 - f(x)] dx.","5x - cos x"],
])("variant: %s",(q,expected)=>expect(ask(q!)).toContain(expected!));

test.each(["x^2=4 với x>0 và x<1","log_2(x-1)=2 với x<0","2x+3=1 1 với x>0",
 "Cho hai biến cố xung khắc A và B có P(A)=0,5 và P(B)=0,4. Tính P(AB).",
 "10 học sinh chia nhóm [0;1), [1;2) với tần số lần lượt 4,5. Trung vị thuộc nhóm nào?"])
 ("does not discard information: %s",q=>expect(schoolTutor(q,false)).toBeUndefined());
test("first invalid transformation and missing roots",()=>{
  expect(ask("2x+3=11 ⇒ 2x=8 ⇒ x=5","check")).toContain("thứ 2");
  expect(ask("2x+3=11 => x=4","check")).toContain("tương đương");
  expect(ask("x^2=4 nên x=2","check")).toContain("đối dấu");
});
test.each([
 ["Hai biến cố A và B độc lập, P(A)=0,6, P(B)=0,2. Tính P(A∩B).","0.12"],
 ["Cho cấp số cộng có số hạng đầu bằng 7, công sai bằng 3. Tìm số hạng thứ 6.","= 22."],
 ["Tìm x biết x²=25 và x<0","{-5}"],
 ["Tính diện tích tam giác có đáy 8 cm và chiều cao 5 cm.","20 cm²"],
 ["Tính diện tích tam giác có đáy 8 cm và chiều cao 5 m.","cùng đơn vị"],
 ["Một lớp có 5 bạn nam, 7 bạn nữ. Chọn ngẫu nhiên một bạn. Xác suất chọn được nữ là bao nhiêu?","7/12"],
 ["Tìm x dương thỏa mãn x² = 81","{9}"],
 ["Một tam giác có diện tích 30 cm² và đáy 10 cm. Chiều cao bằng bao nhiêu?","6 cm"],
 ["Tính logarit cơ số 2 của 32","bằng 5."],
 ["Cho cấp số cộng có u2=5, u3=8. Tìm u10.","= 29."],
])("wording: %s",(q,expected)=>expect(ask(q!)).toContain(expected!));

