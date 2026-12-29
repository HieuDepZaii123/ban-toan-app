/** Bài bổ sung lớp 1 chuyển từ PR #29, đợt hai. Phần "vì sao" và "lỗi hay gặp" nằm ở explainLop1_9Extra.ts. */
import type { GradeLesson } from "./types.ts";

export const so0: GradeLesson = {
  id: "so-0",
  title: "Số 0 và nhóm không có gì",
  summary: "Số $0$ dùng khi không có gì cả. Đĩa có $3$ quả táo, ăn hết cả $3$ quả thì trên đĩa còn $0$ quả. Thêm $0$ hay bớt $0$ thì số không thay đổi.",
  examples: [
    {
      prompt: "Trên đĩa có $3$ quả táo. Bạn ăn hết cả $3$ quả. Trên đĩa còn mấy quả?",
      steps: [
        { claim: "Bớt $3$ quả từ $3$ quả, viết $3-3$.", why: "Ăn đi là lấy bớt ra, nên dùng phép trừ." },
        { claim: "Đĩa không còn quả nào, vậy $3-3=0$.", why: "Không còn đồ vật nào thì ghi bằng số không." },
      ],
      ket: "Trên đĩa còn $0$ quả táo.",
      checks: [{ expr: "3-3", expect: "0" }],
    },
    {
      prompt: "Tính $5-5$ và $0+4$.",
      steps: [
        { claim: "Có $5$ bớt đi cả $5$ thì không còn gì: $5-5=0$.", why: "Một số trừ đi chính nó thì bằng không." },
        { claim: "Thêm $4$ vào chỗ trống: $0+4=4$.", why: "Cộng với không thì số đó giữ nguyên." },
      ],
      ket: "Ta có $5-5=0$ và $0+4=4$.",
      checks: [{ expr: "5-5", expect: "0" }, { expr: "0+4", expect: "4" }],
    },
  ],
  drills: [
    {
      prompt: "Tính $5+0$.",
      answer: "Tổng bằng $5$.",
      checks: [{ expr: "5+0", expect: "5" }],
      why: "Thêm không quả nào thì số quả vẫn là $5$.",
      stars: 1,
      ask: { kind: "number", value: 5, tolerance: 0.001 },
    },
    {
      prompt: "Tính $4-0$.",
      answer: "Hiệu bằng $4$.",
      checks: [{ expr: "4-0", expect: "4" }],
      why: "Không bớt quả nào thì vẫn còn đủ $4$ quả.",
      stars: 1,
      ask: { kind: "number", value: 4, tolerance: 0.001 },
    },
    {
      prompt: "Tính $6-6$.",
      answer: "Hiệu bằng $0$.",
      checks: [{ expr: "6-6", expect: "0" }],
      why: "Bớt đi hết cả $6$ thì không còn lại gì, tức là $0$.",
      stars: 2,
      ask: { kind: "number", value: 0, tolerance: 0.001 },
    },
    {
      prompt: "Trong rổ có $0$ quả cam, bỏ thêm $7$ quả vào. Rổ có mấy quả cam?",
      answer: "Rổ có $7$ quả cam.",
      checks: [{ expr: "0+7", expect: "7" }],
      why: "Rổ chưa có quả nào, thêm $7$ quả thì có $0+7=7$ quả.",
      stars: 3,
      ask: { kind: "number", value: 7, tolerance: 0.001 },
    },
    {
      prompt: "Trên đĩa có $3$ quả táo. Hà ăn hết cả $3$ quả. Xét các ý sau về đĩa táo và số $0$:",
      answer: "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
      why: "Ăn hết cả $3$ quả thì còn $3-3=0$ quả, và $0$ vẫn là một số dùng để nói không có gì. Bớt đi $0$ thì số không đổi nên $7-0=7$, nhưng $3-3$ là bớt hết nên bằng $0$, không phải $3$.",
      checks: [{ expr: "3-3", expect: "0" }, { expr: "7-0", expect: "7" }],
      stars: 2,
      ask: {
        kind: "truefalse",
        statements: [
          "Số $0$ không phải là một số.",
          "Sau khi Hà ăn, trên đĩa còn $0$ quả táo.",
          "Tính $3-3$ được $3$.",
          "Tính $7-0$ được $7$.",
        ],
        truth: [false, true, false, true],
      },
    },
  ],
  titleEn: "Zero and the empty group",
};

export const tachGop: GradeLesson = {
  id: "tach-gop",
  title: "Tách số và gộp số",
  summary: "Một nhóm đồ vật có thể chia thành hai phần. Có $5$ cái kẹo, tay trái cầm $2$ cái thì tay phải cầm $3$ cái. Gộp hai phần lại thì được đúng nhóm ban đầu.",
  examples: [
    {
      prompt: "Có $6$ viên bi chia vào hai tay. Tay trái cầm $2$ viên. Tay phải cầm mấy viên?",
      steps: [
        { claim: "Số $6$ tách thành $2$ và một số nữa.", why: "Hai tay gộp lại phải đủ $6$ viên bi." },
        {
          claim: "Vì $2$ gộp với $4$ được $6$ nên tay phải cầm $4$ viên.",
          why: "Đếm tiếp từ $2$: ba, bốn, năm, sáu là thêm bốn viên.",
        },
      ],
      ket: "Tay phải cầm $4$ viên bi.",
      checks: [{ expr: "6-2", expect: "4" }],
    },
    {
      prompt: "Tách số $8$ thành hai số. Nêu ba cách tách khác nhau.",
      steps: [
        {
          claim: "Ba cách là $8=1+7$, $8=3+5$ và $8=4+4$.",
          why: "Lấy đi một phần của tám, phần còn lại là số thứ hai.",
        },
        {
          claim: "Thử lại bằng cách gộp: $1+7$, $3+5$, $4+4$ đều bằng $8$.",
          why: "Gộp hai phần đã tách thì được lại số ban đầu.",
        },
      ],
      ket: "Có thể tách $8=1+7$, $8=3+5$ hoặc $8=4+4$.",
      checks: [{ expr: "3+5", expect: "8" }],
    },
  ],
  drills: [
    {
      prompt: "Số $5$ tách thành $3$ và mấy?",
      answer: "Tách thành $3$ và $2$.",
      checks: [{ expr: "5-3", expect: "2" }],
      why: "Ba gộp với hai thì được năm, nên phần còn lại là hai.",
      stars: 1,
      ask: { kind: "number", value: 2, tolerance: 0.001 },
    },
    {
      prompt: "Gộp $4$ và $4$ được số mấy?",
      answer: "Được số $8$.",
      checks: [{ expr: "4+4", expect: "8" }],
      why: "Đếm tiếp từ $4$ thêm bốn bước là đến $8$.",
      stars: 1,
      ask: { kind: "number", value: 8, tolerance: 0.001 },
    },
    {
      prompt: "Số $10$ tách thành $7$ và mấy?",
      answer: "Tách thành $7$ và $3$.",
      checks: [{ expr: "10-7", expect: "3" }],
      why: "Bảy gộp với ba thì tròn mười.",
      stars: 2,
      ask: { kind: "number", value: 3, tolerance: 0.001 },
    },
    {
      prompt: "Có $3$ viên bi xanh, $2$ viên bi đỏ và $4$ viên bi vàng. Gộp lại được mấy viên bi?",
      answer: "Được $9$ viên bi.",
      checks: [{ expr: "3+2+4", expect: "9" }],
      why: "Gộp ba nhóm lại bằng phép cộng: $3+2=5$, rồi $5+4=9$.",
      stars: 3,
      ask: { kind: "number", value: 9, tolerance: 0.001 },
    },
    {
      prompt: "Mai có $5$ cái kẹo và cầm ở hai tay: tay trái cầm $2$ cái, tay phải cầm phần còn lại. Xét các ý sau về tách số và gộp số:",
      answer: "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
      why: "Tay phải cầm $5-2=3$ cái, không phải $2$ cái. Một số có nhiều cách tách: $4+1=5$ và $3+2=5$ đều đúng. Gộp $4$ và $4$ được $8$ chứ không phải $7$, còn $7+3=10$ nên tách $10$ thành $7$ và $3$ là đúng.",
      checks: [
        { expr: "4+1", expect: "5" },
        { expr: "3+2", expect: "5" },
        { expr: "4+4", expect: "8" },
        { expr: "7+3", expect: "10" },
      ],
      stars: 2,
      ask: {
        kind: "truefalse",
        statements: [
          "Gộp $4$ và $4$ được $7$.",
          "Số $5$ tách được thành $4$ và $1$, cũng tách được thành $3$ và $2$.",
          "Số $10$ tách được thành $7$ và $3$.",
          "Tay phải của Mai cầm $2$ cái kẹo.",
        ],
        truth: [false, true, true, false],
      },
    },
  ],
  figure: "count",
  titleEn: "Splitting and joining numbers",
};

export const toanThem: GradeLesson = {
  id: "toan-them",
  title: "Bài toán thêm",
  summary: "Khi có thêm đồ vật thì mình cộng. Lan có $5$ quả bóng, mẹ mua thêm $3$ quả, vậy có $5+3=8$ quả. Đọc đề xong, hỏi mình: lúc đầu có mấy, thêm mấy, rồi mới viết phép tính.",
  examples: [
    {
      prompt: "Lan có $5$ quả bóng, mẹ mua thêm $3$ quả. Lan có tất cả mấy quả bóng?",
      steps: [
        {
          claim: "Lúc đầu có $5$ quả, thêm $3$ quả nên làm phép cộng.",
          why: "Thêm vào thì số lượng nhiều lên, nên dùng phép cộng.",
        },
        { claim: "Phép tính là $5+3=8$.", why: "Đếm tiếp từ $5$ thêm ba bước là $6$, $7$, $8$." },
      ],
      ket: "Lan có tất cả $8$ quả bóng.",
      checks: [{ expr: "5+3", expect: "8" }],
    },
    {
      prompt: "Nam có $4$ cái kẹo, bạn cho thêm $6$ cái. Nam có tất cả mấy cái kẹo?",
      steps: [
        {
          claim: "Có $4$ cái và thêm $6$ cái nên làm phép cộng.",
          why: "Bạn cho thêm là thêm vào, nên dùng phép cộng.",
        },
        { claim: "Phép tính là $4+6=10$.", why: "Bốn và sáu ghép lại được đúng mười." },
      ],
      ket: "Nam có tất cả $10$ cái kẹo.",
      checks: [{ expr: "4+6", expect: "10" }],
    },
  ],
  drills: [
    {
      prompt: "Có $7$ chiếc xe, thêm $2$ chiếc nữa. Có tất cả mấy chiếc xe?",
      answer: "Có $9$ chiếc xe.",
      checks: [{ expr: "7+2", expect: "9" }],
      why: "Thêm vào thì làm phép cộng: $7+2=9$.",
      stars: 1,
      ask: { kind: "number", value: 9, tolerance: 0.001 },
    },
    {
      prompt: "Hoa có $6$ bông hoa, bạn tặng thêm $4$ bông. Hoa có tất cả mấy bông?",
      answer: "Có $10$ bông hoa.",
      checks: [{ expr: "6+4", expect: "10" }],
      why: "Thêm vào thì làm phép cộng: $6+4=10$.",
      stars: 1,
      ask: { kind: "number", value: 10, tolerance: 0.001 },
    },
    {
      prompt: "Bình có $3$ viên bi xanh và $5$ viên bi đỏ, rồi thêm $2$ viên bi vàng. Bình có tất cả mấy viên bi?",
      answer: "Có $10$ viên bi.",
      checks: [{ expr: "3+5+2", expect: "10" }],
      why: "Gộp cả ba nhóm lại: $3+5+2=10$.",
      stars: 2,
      ask: { kind: "number", value: 10, tolerance: 0.001 },
    },
    {
      prompt: "Lan có $8$ cái kẹo. Lan muốn có $10$ cái. Lan cần thêm mấy cái kẹo?",
      answer: "Lan cần thêm $2$ cái kẹo.",
      checks: [{ expr: "10-8", expect: "2" }],
      why: "Muốn biết cần thêm bao nhiêu, lấy $10$ trừ $8$ được $2$.",
      stars: 3,
      ask: { kind: "number", value: 2, tolerance: 0.001 },
    },
    {
      prompt: "Lan có $5$ quả bóng, mẹ mua thêm $3$ quả nữa. Xét các ý sau:",
      answer: "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
      why: "Mẹ mua thêm nên số bóng nhiều lên, ta cộng $5+3=8$ quả. Làm phép trừ $5-3=2$ là nhầm vì bóng không bị lấy đi.",
      checks: [{ expr: "5+3", expect: "8" }, { expr: "5-3", expect: "2" }],
      stars: 2,
      ask: {
        kind: "truefalse",
        statements: [
          "Muốn biết Lan có bao nhiêu quả bóng, ta làm phép trừ $5-3$.",
          "Lan có tất cả $8$ quả bóng.",
          "Lan có $2$ quả bóng.",
          "Đồ vật nhiều lên thì ta làm phép cộng.",
        ],
        truth: [false, true, false, true],
      },
    },
  ],
  titleEn: "Adding word problems",
};

export const toanBot: GradeLesson = {
  id: "toan-bot",
  title: "Bài toán bớt",
  summary: "Khi đồ vật bị ăn, cho đi hay mang đi thì mình trừ. Mai có $9$ cái bánh, ăn $4$ cái, còn $9-4=5$ cái. Muốn kiểm tra, cộng lại: $5+4=9$.",
  examples: [
    {
      prompt: "Mai có $9$ cái bánh, Mai ăn $4$ cái. Mai còn mấy cái bánh?",
      steps: [
        { claim: "Có $9$ cái, ăn $4$ cái nên làm phép trừ.", why: "Ăn đi là bớt đi, nên dùng phép trừ." },
        { claim: "Phép tính là $9-4=5$.", why: "Kiểm tra: $5+4=9$ nên kết quả đúng." },
      ],
      ket: "Mai còn $5$ cái bánh.",
      checks: [{ expr: "9-4", expect: "5" }],
    },
    {
      prompt: "Trong lớp có $10$ bạn, $6$ bạn ra sân chơi. Trong lớp còn mấy bạn?",
      steps: [
        {
          claim: "Có $10$ bạn, $6$ bạn ra ngoài nên làm phép trừ.",
          why: "Ra khỏi lớp là bớt đi, nên dùng phép trừ.",
        },
        { claim: "Phép tính là $10-6=4$.", why: "Kiểm tra: $4+6=10$ nên kết quả đúng." },
      ],
      ket: "Trong lớp còn $4$ bạn.",
      checks: [{ expr: "10-6", expect: "4" }],
    },
  ],
  drills: [
    {
      prompt: "Có $8$ quả trứng, dùng hết $3$ quả. Còn mấy quả trứng?",
      answer: "Còn $5$ quả trứng.",
      checks: [{ expr: "8-3", expect: "5" }],
      why: "Dùng hết là bớt đi, nên $8-3=5$.",
      stars: 1,
      ask: { kind: "number", value: 5, tolerance: 0.001 },
    },
    {
      prompt: "Tú có $7$ cái bút, cho bạn $2$ cái. Tú còn mấy cái bút?",
      answer: "Còn $5$ cái bút.",
      checks: [{ expr: "7-2", expect: "5" }],
      why: "Cho đi là bớt đi, nên $7-2=5$.",
      stars: 1,
      ask: { kind: "number", value: 5, tolerance: 0.001 },
    },
    {
      prompt: "Có $10$ con chim đậu trên cây, $3$ con bay đi rồi $2$ con bay đến. Trên cây còn mấy con chim?",
      answer: "Còn $9$ con chim.",
      checks: [{ expr: "10-3+2", expect: "9" }],
      why: "Bớt $3$ con rồi thêm $2$ con: $10-3+2=9$.",
      stars: 2,
      ask: { kind: "number", value: 9, tolerance: 0.001 },
    },
    {
      prompt: "Có $9$ cái kẹo. Mai ăn $2$ cái, Nam ăn $3$ cái. Còn mấy cái kẹo?",
      answer: "Còn $4$ cái kẹo.",
      checks: [{ expr: "9-2-3", expect: "4" }],
      why: "Hai bạn ăn đi thì bớt hai lần: $9-2=7$, rồi $7-3=4$.",
      stars: 3,
      ask: { kind: "number", value: 4, tolerance: 0.001 },
    },
    {
      prompt: "Mai có $9$ cái bánh, Mai ăn $4$ cái. Xét các ý sau:",
      answer: "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
      why: "Ăn đi là bớt đi nên làm phép trừ $9-4=5$, Mai còn $5$ cái. Muốn kiểm tra, cộng phần còn lại với phần đã ăn: $5+4=9$. Phép cộng $9+4=13$ là nhầm.",
      checks: [{ expr: "9-4", expect: "5" }, { expr: "5+4", expect: "9" }, { expr: "9+4", expect: "13" }],
      stars: 2,
      ask: {
        kind: "truefalse",
        statements: ["Phép tính đúng là $9+4$.", "Mai còn $13$ cái bánh.", "Mai còn $5$ cái bánh.", "Kiểm tra lại: $5+4=9$."],
        truth: [false, false, true, true],
      },
    },
  ],
  titleEn: "Taking away word problems",
};
