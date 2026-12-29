/** Bài bổ sung lớp 3 chuyển từ PR #29, đợt hai. Phần "vì sao" và "lỗi hay gặp" nằm ở explainLop1_9Extra.ts. */
import type { GradeLesson } from "./types.ts";

const R = String.raw;

export const bangNhan39: GradeLesson = {
  id: "bang-nhan-3-9",
  title: "Bảng nhân từ $3$ đến $9$",
  summary: R`Mỗi bảng nhân là một dãy đếm thêm đều. Bảng nhân $6$ là $6$, $12$, $18$, $24$ và cứ thêm $6$. Đổi chỗ hai số nhân thì kết quả không đổi, nên $7\times 8$ và $8\times 7$ đều bằng $56$.`,
  examples: [
    {
      prompt: "Mỗi hộp có $6$ cái bánh. Hỏi $7$ hộp có bao nhiêu cái bánh?",
      steps: [
        {
          claim: R`Bảy hộp là bảy lần số $6$, viết $6\times 7$.`,
          why: "Các hộp có số bánh bằng nhau nên dùng phép nhân.",
        },
        { claim: R`Ta có $6\times 7=42$.`, why: R`Từ $6\times 5=30$, thêm hai lần $6$ nữa là $42$.` },
      ],
      ket: "Bảy hộp có $42$ cái bánh.",
      checks: [{ expr: "6*7", expect: "42" }],
    },
    {
      prompt: "Một tuần có $7$ ngày. Hỏi $4$ tuần có bao nhiêu ngày? Còn $9$ tuần thì sao?",
      steps: [
        {
          claim: R`Bốn tuần có $7\times 4=28$ ngày.`,
          why: "Mỗi tuần có số ngày như nhau, nên nhân số ngày với số tuần.",
        },
        { claim: R`Chín tuần có $7\times 9=63$ ngày.`, why: "Bảng nhân $7$: bảy nhân chín bằng sáu mươi ba." },
      ],
      ket: "Bốn tuần có $28$ ngày, chín tuần có $63$ ngày.",
      checks: [{ expr: "7*4", expect: "28" }, { expr: "7*9", expect: "63" }],
    },
  ],
  drills: [
    {
      prompt: R`Tính $8\times 9$.`,
      answer: "Tích bằng $72$.",
      checks: [{ expr: "8*9", expect: "72" }],
      why: R`Từ $8\times 10=80$, bớt đi một lần $8$ thì còn $72$.`,
      stars: 1,
      ask: { kind: "number", value: 72, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $7\times 7$.`,
      answer: "Tích bằng $49$.",
      checks: [{ expr: "7*7", expect: "49" }],
      why: R`Từ $7\times 5=35$, thêm hai lần $7$ là $14$, được $49$.`,
      stars: 1,
      ask: { kind: "number", value: 49, tolerance: 0.001 },
    },
    {
      prompt: "Một tuần có $7$ ngày. Hỏi $4$ tuần có bao nhiêu ngày?",
      answer: "Bốn tuần có $28$ ngày.",
      checks: [{ expr: "7*4", expect: "28" }],
      why: "Bốn lần $7$ ngày là $28$ ngày.",
      stars: 2,
      ask: { kind: "number", value: 28, tolerance: 0.001 },
    },
    {
      prompt: "Mỗi hộp có $9$ cái bánh. Hỏi có $6$ hộp như thế thì có bao nhiêu cái bánh?",
      answer: "Có $54$ cái bánh.",
      checks: [{ expr: "9*6", expect: "54" }],
      why: R`Mỗi hộp $9$ cái, có $6$ hộp nên lấy $9\times 6=54$.`,
      stars: 3,
      ask: { kind: "number", value: 54, tolerance: 0.001 },
    },
    {
      prompt: "Một tuần có $7$ ngày. Đổi chỗ hai số nhân thì tích không đổi, và có thể kiểm tra bằng cách thêm một lần số nhân vào tích liền trước. Xét các ý sau:",
      answer: "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
      why: R`Ta có $6\times 8=48$, không phải $56$; thêm một lần $8$ được $7\times 8=48+8=56$. Phép $7\times 7=49$ chứ không phải $42$, còn $42=6\times 7$. Bốn tuần có $4\times 7=28$ ngày.`,
      checks: [
        { expr: "6*8", expect: "48" },
        { expr: "48+8", expect: "56" },
        { expr: "7*7", expect: "49" },
        { expr: "7*4", expect: "28" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Bốn tuần có $28$ ngày.",
          R`Vì $6\times 8=48$ nên $7\times 8=48+8=56$.`,
          R`$7\times 7=42$.`,
          R`$6\times 8=56$.`,
        ],
        truth: [true, true, false, false],
      },
    },
  ],
  figure: "count",
  titleEn: "Times tables from $3$ to $9$",
};

export const rutVeDonVi: GradeLesson = {
  id: "rut-ve-don-vi",
  title: "Bài toán rút về đơn vị",
  summary: R`Biết giá của nhiều món, hãy tìm giá của một món trước. Mua $4$ quyển vở hết $24$ nghìn đồng thì một quyển là $24:4=6$ nghìn đồng. Rồi mua $7$ quyển thì hết $6\times7=42$ nghìn đồng.`,
  examples: [
    {
      prompt: "Mua $4$ quyển vở hết $24$ nghìn đồng. Mua $7$ quyển vở như thế hết bao nhiêu nghìn đồng?",
      steps: [
        {
          claim: "Giá một quyển vở là $24:4=6$ nghìn đồng.",
          why: "Chia tổng tiền cho số quyển để tìm giá của một quyển.",
        },
        { claim: R`Giá $7$ quyển là $6\times7=42$ nghìn đồng.`, why: "Nhân giá một quyển với số quyển cần mua." },
      ],
      ket: "Mua $7$ quyển vở hết $42$ nghìn đồng.",
      checks: [{ expr: "24/4*7", expect: "42" }],
    },
    {
      prompt: "Một xe chở $5$ chuyến được $40$ tấn gạo. Xe chở $8$ chuyến như thế được bao nhiêu tấn gạo?",
      steps: [
        { claim: "Mỗi chuyến chở $40:5=8$ tấn gạo.", why: "Chia tổng số tấn cho số chuyến để tìm một chuyến." },
        { claim: R`Tám chuyến chở $8\times8=64$ tấn gạo.`, why: "Nhân số tấn của một chuyến với $8$ chuyến." },
      ],
      ket: "Xe chở được $64$ tấn gạo.",
      checks: [{ expr: "40/5*8", expect: "64" }],
    },
  ],
  drills: [
    {
      prompt: "Có $3$ hộp bút xếp được $18$ cái. Hỏi $5$ hộp như thế có bao nhiêu cái bút?",
      answer: "Có $30$ cái bút.",
      checks: [{ expr: "18/3*5", expect: "30" }],
      why: R`Một hộp có $18:3=6$ cái, $5$ hộp có $6\times5=30$ cái.`,
      stars: 1,
      ask: { kind: "number", value: 30, tolerance: 0.001 },
    },
    {
      prompt: "Đi $4$ giờ được $200$ km. Đi $6$ giờ với cùng cách đi thì được bao nhiêu ki-lô-mét?",
      answer: "Đi được $300$ km.",
      checks: [{ expr: "200/4*6", expect: "300" }],
      why: R`Mỗi giờ đi $200:4=50$ km, $6$ giờ đi $50\times6=300$ km.`,
      stars: 1,
      ask: { kind: "number", value: 300, tolerance: 0.001 },
    },
    {
      prompt: "Một người làm $6$ ngày được $480$ nghìn đồng. Làm $9$ ngày như thế được bao nhiêu nghìn đồng?",
      answer: "Được $720$ nghìn đồng.",
      checks: [{ expr: "480/6*9", expect: "720" }],
      why: R`Mỗi ngày được $480:6=80$ nghìn đồng, $9$ ngày được $80\times9=720$ nghìn đồng.`,
      stars: 2,
      ask: { kind: "number", value: 720, tolerance: 0.001 },
    },
    {
      prompt: "Mua $4$ quyển vở hết $28$ nghìn đồng. Mua $7$ quyển vở như thế hết bao nhiêu nghìn đồng?",
      answer: "Hết $49$ nghìn đồng.",
      checks: [{ expr: "28/4*7", expect: "49" }],
      why: R`Một quyển giá $28:4=7$ nghìn đồng. Bảy quyển giá $7\times 7=49$ nghìn đồng.`,
      stars: 3,
      ask: { kind: "number", value: 49, tolerance: 0.001 },
    },
    {
      prompt: "Mua $4$ quyển vở hết $28$ nghìn đồng, các quyển vở có giá như nhau. Muốn biết nhiều quyển thì tìm giá một quyển trước. Xét các ý sau:",
      answer: "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
      why: R`Giá một quyển là $28:4=7$ nghìn đồng, rồi $7$ quyển hết $7\times 7=49$ nghìn đồng. Không phải cộng thêm $7$ vào $28$ để được $35$, và cũng không nhân $28\times 4=112$, vì khi biết giá nhiều quyển ta phải chia để tìm giá một quyển.`,
      checks: [
        { expr: "28/4", expect: "7" },
        { expr: "28/4*7", expect: "49" },
        { expr: "28*4", expect: "112" },
        { expr: "28+7", expect: "35" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Mua $7$ quyển vở như thế hết $35$ nghìn đồng.",
          "Một quyển vở giá $112$ nghìn đồng.",
          "Một quyển vở giá $7$ nghìn đồng.",
          "Mua $7$ quyển vở như thế hết $49$ nghìn đồng.",
        ],
        truth: [false, false, true, true],
      },
    },
  ],
  titleEn: "Finding the value of one unit",
};
