/** Bài bổ sung lớp 7 chuyển từ PR #29, đợt hai. Phần "vì sao" và "lỗi hay gặp" nằm ở explainLop1_9Extra.ts. */
import type { GradeLesson } from "./types.ts";

const R = String.raw;

export const doiDinh: GradeLesson = {
  id: "doi-dinh",
  title: "Góc kề bù và góc đối đỉnh",
  summary: R`Hai góc kề bù có chung một cạnh, hai cạnh còn lại là hai tia đối nhau, và tổng số đo bằng $180^\circ$. Hai góc đối đỉnh có mỗi cạnh của góc này là tia đối của một cạnh góc kia, và chúng bằng nhau.`,
  examples: [
    {
      prompt: R`Hai đường thẳng cắt nhau tạo một góc $50^\circ$. Tính ba góc còn lại.`,
      steps: [
        { claim: R`Góc đối đỉnh với góc đã cho cũng bằng $50^\circ$.`, why: "Hai góc đối đỉnh thì bằng nhau." },
        {
          claim: R`Mỗi góc kề bù với góc $50^\circ$ bằng $180^\circ-50^\circ=130^\circ$.`,
          why: R`Hai góc kề bù có tổng số đo bằng $180^\circ$.`,
        },
      ],
      ket: R`Ba góc còn lại bằng $50^\circ$, $130^\circ$ và $130^\circ$.`,
      checks: [{ expr: "180-50", expect: "130" }],
    },
    {
      prompt: "Hai đường thẳng cắt nhau tạo bốn góc, trong đó một góc gấp đôi góc kề với nó. Tính bốn góc.",
      steps: [
        {
          claim: R`Gọi góc nhỏ là $x$, góc kề là $2x$. Hai góc kề bù nên $3x=180^\circ$, tức $x=60^\circ$.`,
          why: R`Hai góc kề bù có tổng $180^\circ$.`,
        },
        {
          claim: R`Hai góc còn lại đối đỉnh với hai góc trên nên bằng $60^\circ$ và $120^\circ$.`,
          why: "Hai góc đối đỉnh thì bằng nhau.",
        },
      ],
      ket: R`Bốn góc là $60^\circ$, $120^\circ$, $60^\circ$ và $120^\circ$.`,
      checks: [{ expr: "solve(3*x-180, x)[0]", expect: "60" }],
    },
  ],
  drills: [
    {
      prompt: R`Góc kề bù với góc $70^\circ$ bằng bao nhiêu độ?`,
      answer: R`Góc đó bằng $110^\circ$.`,
      checks: [{ expr: "180-70", expect: "110" }],
      why: R`Hai góc kề bù có tổng $180^\circ$, nên góc cần tìm là $180^\circ-70^\circ$.`,
      stars: 1,
      ask: { kind: "number", value: 110, tolerance: 0.001 },
    },
    {
      prompt: R`Hai góc đối đỉnh có tổng $80^\circ$. Mỗi góc bằng bao nhiêu độ?`,
      answer: R`Mỗi góc bằng $40^\circ$.`,
      checks: [{ expr: "80/2", expect: "40" }],
      why: "Hai góc đối đỉnh bằng nhau, nên mỗi góc bằng nửa tổng.",
      stars: 1,
      ask: { kind: "number", value: 40, tolerance: 0.001 },
    },
    {
      prompt: R`Tia phân giác chia góc $120^\circ$ thành hai góc. Mỗi góc bằng bao nhiêu độ?`,
      answer: R`Mỗi góc bằng $60^\circ$.`,
      checks: [{ expr: "120/2", expect: "60" }],
      why: "Tia phân giác chia góc thành hai góc bằng nhau, mỗi góc bằng một nửa.",
      stars: 2,
      ask: { kind: "number", value: 60, tolerance: 0.001 },
    },
    {
      prompt: "Hai góc kề bù, trong đó một góc gấp $4$ lần góc kia. Góc nhỏ bằng bao nhiêu độ?",
      answer: R`Góc nhỏ bằng $36^\circ$.`,
      checks: [{ expr: "180/(1+4)", expect: "36" }],
      why: R`Gọi góc nhỏ là $x$ thì $x+4x=180^\circ$, nên $5x=180^\circ$ và $x=36^\circ$.`,
      stars: 3,
      ask: { kind: "number", value: 36, tolerance: 0.001 },
    },
    {
      prompt: R`Hai đường thẳng $xy$ và $zt$ cắt nhau tại $O$, trong đó $\widehat{xOz}=65^\circ$. Xét tính đúng sai của từng ý.`,
      answer: "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
      why: R`Góc $\widehat{yOt}$ đối đỉnh với $\widehat{xOz}$ nên bằng $65^\circ$, không phải $115^\circ$. Hai góc $\widehat{zOy}$ và $\widehat{tOx}$ đều kề bù với $\widehat{xOz}$ hoặc $\widehat{yOt}$ nên bằng $180^\circ-65^\circ=115^\circ$. Tia phân giác chia góc $65^\circ$ thành hai góc $32{,}5^\circ$, không phải $65^\circ$.`,
      checks: [{ expr: "180-65", expect: "115" }, { expr: "Rational(65,2)", expect: "65/2" }],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          R`Góc $\widehat{yOt}=115^\circ$.`,
          R`Góc $\widehat{zOy}=115^\circ$.`,
          R`Góc $\widehat{tOx}=115^\circ$.`,
          R`Tia phân giác của góc $\widehat{xOz}$ tạo với $Ox$ một góc $65^\circ$.`,
        ],
        truth: [false, true, true, false],
      },
    },
  ],
  figure: "angle",
  titleEn: "Supplementary and vertical angles",
};

export const songSong7: GradeLesson = {
  id: "song-song-7",
  title: "Hai đường thẳng song song",
  summary: "Nếu một đường thẳng cắt hai đường thẳng và tạo ra một cặp góc so le trong bằng nhau, hoặc một cặp góc đồng vị bằng nhau, thì hai đường thẳng đó song song. Ngược lại, hai đường thẳng song song bị cắt bởi đường thứ ba thì các góc so le trong bằng nhau và các góc đồng vị bằng nhau.",
  examples: [
    {
      prompt: R`Cho $a$ song song với $b$. Đường thẳng $c$ cắt $a$ tạo một góc $65^\circ$. Tính góc so le trong và góc trong cùng phía với góc đó tại $b$.`,
      steps: [
        {
          claim: R`Góc so le trong bằng $65^\circ$.`,
          why: "Hai đường thẳng song song thì hai góc so le trong bằng nhau.",
        },
        {
          claim: R`Góc trong cùng phía bằng $180^\circ-65^\circ=115^\circ$.`,
          why: "Góc trong cùng phía kề bù với góc so le trong vừa tìm.",
        },
      ],
      ket: R`Góc so le trong bằng $65^\circ$, góc trong cùng phía bằng $115^\circ$.`,
      checks: [{ expr: "180-65", expect: "115" }],
    },
    {
      prompt: R`Cho $a$ song song với $b$, đường thẳng $c$ cắt $a$ tại $A$ và cắt $b$ tại $B$. Góc tạo bởi $c$ và $a$ tại $A$ bằng $3x+10^\circ$, góc so le trong với nó tại $B$ bằng $5x-30^\circ$. Tìm $x$.`,
      steps: [
        {
          claim: "Vì $a$ song song với $b$ nên hai góc so le trong bằng nhau: $3x+10=5x-30$.",
          why: "Hai đường thẳng song song bị cắt thì các góc so le trong bằng nhau.",
        },
        {
          claim: R`Giải được $2x=40$, tức $x=20$, và mỗi góc bằng $70^\circ$.`,
          why: "Chuyển các số hạng chứa $x$ về một vế rồi chia cho hệ số.",
        },
      ],
      ket: R`Ta có $x=20$, mỗi góc bằng $70^\circ$.`,
      checks: [{ expr: "solve(3*x+10-(5*x-30), x)[0]", expect: "20" }],
    },
  ],
  drills: [
    {
      prompt: R`Hai đường thẳng song song bị cắt bởi một đường thẳng. Một góc bằng $48^\circ$. Góc trong cùng phía với nó bằng bao nhiêu độ?`,
      answer: R`Góc đó bằng $132^\circ$.`,
      checks: [{ expr: "180-48", expect: "132" }],
      why: R`Hai góc trong cùng phía của hai đường thẳng song song có tổng $180^\circ$.`,
      stars: 1,
      ask: { kind: "number", value: 132, tolerance: 0.001 },
    },
    {
      prompt: R`Một đường thẳng cắt hai đường thẳng, tạo hai góc so le trong cùng bằng $70^\circ$. Hai đường thẳng đó có song song không?`,
      answer: "Có, hai đường thẳng song song.",
      checks: [{ expr: "70-70", expect: "0" }],
      why: "Một cặp góc so le trong bằng nhau là dấu hiệu nhận biết hai đường thẳng song song.",
      stars: 1,
    },
    {
      prompt: "Cho $a$ song song với $b$ và $c$ vuông góc với $a$. Góc giữa $c$ và $b$ bằng bao nhiêu độ?",
      answer: R`Góc đó bằng $90^\circ$.`,
      checks: [{ expr: "180-90", expect: "90" }],
      why: "Góc đồng vị với góc vuông tại $a$ cũng là góc vuông, nên $c$ vuông góc với $b$.",
      stars: 2,
      ask: { kind: "number", value: 90, tolerance: 0.001 },
    },
    {
      prompt: R`Đường thẳng $a$ song song với $b$ và bị cắt bởi một cát tuyến. Hai góc trong cùng phía có số đo $(2x+10)^\circ$ và $(x+20)^\circ$. Tìm $x$.`,
      answer: "Giá trị $x$ bằng $50$.",
      checks: [{ expr: "solve((2*x+10)+(x+20)-180, x)[0]", expect: "50" }],
      why: R`Hai góc trong cùng phía bù nhau nên $(2x+10)+(x+20)=180$, tức $3x=150$ và $x=50$. Hai góc là $110^\circ$ và $70^\circ$.`,
      stars: 3,
      ask: { kind: "number", value: 50, tolerance: 0.001 },
    },
    {
      prompt: R`Hai đường thẳng $a$ và $b$ song song, bị cắt bởi đường thẳng $c$. Một trong các góc tạo thành bằng $70^\circ$. Xét tính đúng sai của từng ý.`,
      answer: "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
      why: R`Với hai đường thẳng song song, các góc so le trong và đồng vị bằng nhau nên chúng cùng bằng $70^\circ$, còn hai góc trong cùng phía bù nhau nên góc kia là $180^\circ-70^\circ=110^\circ$. Trong tám góc có đúng bốn góc bằng $70^\circ$ và bốn góc bằng $110^\circ$.`,
      checks: [{ expr: "180-70", expect: "110" }, { expr: "8/2", expect: "4" }],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          R`Góc so le trong với nó bằng $70^\circ$.`,
          R`Góc đồng vị với nó bằng $110^\circ$.`,
          R`Góc trong cùng phía với nó bằng $110^\circ$.`,
          R`Trong tám góc tạo thành chỉ có hai góc bằng $70^\circ$.`,
        ],
        truth: [true, false, true, false],
      },
    },
  ],
  titleEn: "Parallel lines",
};

export const luyThuaHuuTi: GradeLesson = {
  id: "luy-thua-huu-ti",
  title: "Lũy thừa của số hữu tỉ",
  summary: R`Lũy thừa bậc $n$ của $x$ là tích của $n$ thừa số $x$. Ta có $x^m\cdot x^n=x^{m+n}$, $x^m:x^n=x^{m-n}$ và $(x^m)^n=x^{mn}$.`,
  examples: [
    {
      prompt: R`Tính $\left(\frac{2}{3}\right)^3$.`,
      steps: [
        {
          claim: R`Lũy thừa bậc ba của $\frac{2}{3}$ là tích của ba thừa số $\frac{2}{3}$.`,
          why: "Số mũ cho biết có bao nhiêu thừa số bằng nhau.",
        },
        {
          claim: R`Cả tử và mẫu cùng được nâng lên lũy thừa: $\frac{2^3}{3^3}=\frac{8}{27}$.`,
          why: "Nhân ba phân số bằng nhau thì nhân tử với tử và mẫu với mẫu.",
        },
      ],
      ket: R`Kết quả là $\frac{8}{27}$.`,
      checks: [{ expr: "Rational(2,3)**3", expect: "Rational(8,27)" }],
    },
    {
      prompt: R`Tính $2^5\cdot2^3:2^6$.`,
      steps: [
        {
          claim: R`Nhân hai lũy thừa cùng cơ số thì cộng số mũ: $2^5\cdot2^3=2^8$.`,
          why: "Có $5$ thừa số $2$ rồi thêm $3$ thừa số $2$, tức là $8$ thừa số.",
        },
        {
          claim: "Chia hai lũy thừa cùng cơ số thì trừ số mũ: $2^8:2^6=2^2=4$.",
          why: "Bớt $6$ thừa số $2$ khỏi $8$ thừa số thì còn $2$ thừa số.",
        },
      ],
      ket: "Kết quả là $4$.",
      checks: [{ expr: "2**5*2**3/2**6", expect: "4" }],
    },
  ],
  drills: [
    {
      prompt: "Tính $(-2)^3$.",
      answer: "Bằng $-8$.",
      checks: [{ expr: "(-2)**3", expect: "-8" }],
      why: "Ba thừa số $-2$ nhân với nhau cho $-8$ vì số thừa số âm là lẻ.",
      stars: 1,
      ask: { kind: "number", value: -8, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $\left(\frac{1}{2}\right)^4$.`,
      answer: R`Bằng $\frac{1}{16}$.`,
      checks: [{ expr: "Rational(1,2)**4", expect: "Rational(1,16)" }],
      why: "Tử là $1^4=1$ và mẫu là $2^4=16$.",
      stars: 1,
      ask: { kind: "number", value: 0.0625, tolerance: 0.001 },
    },
    {
      prompt: "Tính $(3^2)^3:3^4$.",
      answer: "Bằng $9$.",
      checks: [{ expr: "(3**2)**3/3**4", expect: "9" }],
      why: "Ta có $(3^2)^3=3^6$, rồi $3^6:3^4=3^2=9$.",
      stars: 2,
      ask: { kind: "number", value: 9, tolerance: 0.001 },
    },
    {
      prompt: R`Lan tính $2^3\cdot2^2=2^6$. Lỗi sai nằm ở đâu?`,
      answer: R`Nhân hai lũy thừa cùng cơ số thì cộng số mũ: $2^3\cdot2^2=2^5$.`,
      checks: [{ expr: "2**3*2**2", expect: "32" }],
      why: R`Nhân lũy thừa cùng cơ số thì giữ cơ số và cộng số mũ. Thử lại: $8\cdot4=32=2^5$, không phải $2^6=64$.`,
      ask: {
        kind: "choice",
        options: [
          R`Phải nhân cơ số: $2^3\cdot2^2=4^5$.`,
          R`Không có lỗi, vì $3\cdot2=6$.`,
          R`Nhân hai lũy thừa cùng cơ số thì cộng số mũ: $2^3\cdot2^2=2^5$.`,
        ],
        correct: 2,
      },
      stars: 3,
    },
    {
      prompt: "Xét các lũy thừa của số hữu tỉ. Xét tính đúng sai của từng ý.",
      answer: "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
      why: R`Chia hai lũy thừa cùng cơ số thì trừ số mũ: $2^5:2^2=2^3$, không phải $2^7$. Lũy thừa của lũy thừa thì nhân số mũ: $(2^3)^2=2^6$, không phải $2^5$. Còn $\left(\frac{2}{3}\right)^2=\frac{4}{9}$ và $(-2)^3\cdot(-2)^2=(-2)^5=-32$ đều đúng.`,
      checks: [
        { expr: "2**5/2**2", expect: "8" },
        { expr: "(2**3)**2", expect: "64" },
        { expr: "Rational(2,3)**2", expect: "4/9" },
        { expr: "(-2)**3*(-2)**2", expect: "-32" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Ta có $2^5:2^2=2^7$.",
          "Ta có $(2^3)^2=2^5$.",
          R`Ta có $\left(\frac{2}{3}\right)^2=\frac{4}{9}$.`,
          R`Ta có $(-2)^3\cdot(-2)^2=-32$.`,
        ],
        truth: [false, false, true, true],
      },
    },
  ],
  titleEn: "Powers of a rational number",
};

export const chiaTiLe: GradeLesson = {
  id: "chia-ti-le",
  title: "Chia một số theo tỉ lệ",
  summary: R`Để chia số $S$ thành các phần tỉ lệ với $a$, $b$, $c$, đặt các phần là $ka$, $kb$, $kc$ rồi dùng tính chất dãy tỉ số bằng nhau: $k=\frac{S}{a+b+c}$.`,
  examples: [
    {
      prompt: "Chia $60$ thành hai phần tỉ lệ với $2$ và $3$.",
      steps: [
        {
          claim: "Gọi hai phần là $2k$ và $3k$ với $2k+3k=60$.",
          why: "Hai phần tỉ lệ với $2$ và $3$ nên viết được dưới dạng tích của $k$ với các số đó.",
        },
        {
          claim: "Suy ra $k=12$, nên hai phần là $24$ và $36$.",
          why: "Từ $5k=60$ có $k=12$, rồi nhân $2$ và $3$ với $k$.",
        },
      ],
      ket: "Hai phần là $24$ và $36$.",
      checks: [{ expr: "60/5", expect: "12" }],
    },
    {
      prompt: "Ba bạn góp vốn theo tỉ lệ $1$, $2$, $3$ và lãi tổng cộng $180$ nghìn đồng, chia theo tỉ lệ vốn. Mỗi bạn được bao nhiêu?",
      steps: [
        {
          claim: "Gọi số lãi của ba bạn là $k$, $2k$ và $3k$ với $k+2k+3k=180$.",
          why: "Số lãi tỉ lệ với vốn $1$, $2$, $3$ nên có dạng $k$, $2k$, $3k$.",
        },
        {
          claim: "Có $6k=180$ nên $k=30$; ba bạn được $30$, $60$ và $90$ nghìn đồng.",
          why: "Chia tổng cho tổng các phần là $180:6=30$, rồi nhân với từng hệ số.",
        },
      ],
      ket: "Ba bạn được $30$, $60$ và $90$ nghìn đồng.",
      checks: [{ expr: "180/6", expect: "30" }],
    },
  ],
  drills: [
    {
      prompt: "Chia $100$ thành hai phần tỉ lệ với $2$ và $3$. Tìm phần lớn.",
      answer: "Phần lớn là $60$.",
      checks: [{ expr: "100/5*3", expect: "60" }],
      why: R`Có $k=100:5=20$ nên phần lớn là $3\cdot20=60$.`,
      stars: 1,
      ask: { kind: "number", value: 60, tolerance: 0.001 },
    },
    {
      prompt: "Chu vi một tam giác là $36$ cm, ba cạnh tỉ lệ với $3$, $4$, $5$. Tìm cạnh dài nhất.",
      answer: "Cạnh dài nhất là $15$ cm.",
      checks: [{ expr: "36/12*5", expect: "15" }],
      why: R`Có $k=36:12=3$ nên cạnh dài nhất là $5\cdot3=15$ cm.`,
      stars: 1,
      ask: { kind: "number", value: 15, tolerance: 0.001 },
    },
    {
      prompt: "Ba số $x$, $y$, $z$ tỉ lệ với $2$, $3$, $4$ và $x+y+z=45$. Tính $z-x$.",
      answer: "Ta có $z-x=10$.",
      checks: [{ expr: "45/9*(4-2)", expect: "10" }],
      why: R`Có $k=45:9=5$ nên $z-x=(4-2)\cdot5=10$.`,
      stars: 2,
      ask: { kind: "number", value: 10, tolerance: 0.001 },
    },
    {
      prompt: R`Cho $\frac{x}{2}=\frac{y}{3}$ và $xy=54$ với $x>0$. Tìm $x$.`,
      answer: "Giá trị $x$ bằng $6$.",
      checks: [{ expr: "Max(*solve(x*(3*x/2)-54, x))", expect: "6" }],
      why: R`Đặt $x=2k$, $y=3k$ thì $xy=6k^2=54$, nên $k^2=9$ và $k=3$ vì $x>0$. Vậy $x=2\cdot3=6$.`,
      stars: 3,
      ask: { kind: "number", value: 6, tolerance: 0.001 },
    },
    {
      prompt: R`Chia số $90$ thành ba phần $x;\ y;\ z$ tỉ lệ với $2;\ 3;\ 4$. Xét tính đúng sai của từng ý.`,
      answer: "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
      why: "Tổng các phần của tỉ lệ là $2+3+4=9$ nên mỗi phần ứng $90:9=10$. Vậy $x=20$, $y=30$, $z=40$. Do đó $x=30$ và $z=45$ đều sai, còn $z-x=40-20=20$ đúng.",
      checks: [
        { expr: "90*2/(2+3+4)", expect: "20" },
        { expr: "90*3/(2+3+4)", expect: "30" },
        { expr: "90*4/(2+3+4)", expect: "40" },
        { expr: "90*4/9-90*2/9", expect: "20" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: ["Phần $x=30$.", "Phần $y=30$.", "Phần $z=45$.", "Hiệu $z-x=20$."],
        truth: [false, true, false, true],
      },
    },
  ],
  titleEn: "Sharing a number in proportion",
};
