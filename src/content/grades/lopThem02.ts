/** Bài bổ sung lớp 2 chuyển từ PR #29, đợt hai. Phần "vì sao" và "lỗi hay gặp" nằm ở explainLop1_9Extra.ts. */
import type { GradeLesson } from "./types.ts";

const R = String.raw;

export const congTru1000: GradeLesson = {
  id: "cong-tru-1000",
  title: "Cộng và trừ trong phạm vi 1000",
  summary: "Đặt tính thẳng cột: trăm dưới trăm, chục dưới chục, đơn vị dưới đơn vị. Tính từ phải sang trái, có nhớ thì nhớ sang hàng bên trái. Ví dụ $358+127=485$.",
  examples: [
    {
      prompt: "Tính $358+127$.",
      steps: [
        {
          claim: "Hàng đơn vị: $8+7=15$, viết $5$ và nhớ $1$.",
          why: "Mười đơn vị đổi thành một chục, nên nhớ $1$ sang hàng chục.",
        },
        {
          claim: "Hàng chục: $5+2+1=8$. Hàng trăm: $3+1=4$. Tổng là $485$.",
          why: "Số nhớ được cộng vào hàng chục, còn hàng trăm không phải nhớ.",
        },
      ],
      ket: "Tổng bằng $485$.",
      checks: [{ expr: "358+127", expect: "485" }],
    },
    {
      prompt: "Một trường có $625$ học sinh, trong đó có $348$ bạn nữ. Trường có bao nhiêu bạn nam?",
      steps: [
        { claim: "Số bạn nam là $625-348$.", why: "Lấy tổng số học sinh bớt đi số bạn nữ thì còn lại số bạn nam." },
        {
          claim: "Trừ có nhớ: hàng đơn vị $15-8=7$, hàng chục $11-4-1=6$, hàng trăm $6-3-1=2$, được $277$.",
          why: "Mỗi lần mượn ở hàng trên thì hàng trên bớt đi một.",
        },
      ],
      ket: "Trường có $277$ bạn nam.",
      checks: [{ expr: "625-348", expect: "277" }],
    },
  ],
  drills: [
    {
      prompt: "Tính $245+132$.",
      answer: "Tổng bằng $377$.",
      checks: [{ expr: "245+132", expect: "377" }],
      why: "Không hàng nào vượt quá $9$, nên cộng từng hàng và được $377$.",
      stars: 1,
      ask: { kind: "number", value: 377, tolerance: 0.001 },
    },
    {
      prompt: "Tính $562-238$.",
      answer: "Hiệu bằng $324$.",
      checks: [{ expr: "562-238", expect: "324" }],
      why: "Hàng đơn vị mượn một chục: $12-8=4$. Hàng chục còn $5-3=2$, hàng trăm $5-2=3$.",
      stars: 1,
      ask: { kind: "number", value: 324, tolerance: 0.001 },
    },
    {
      prompt: "Một trường có $416$ bạn nam và $389$ bạn nữ. Trường có tất cả bao nhiêu bạn?",
      answer: "Trường có $805$ bạn.",
      checks: [{ expr: "416+389", expect: "805" }],
      why: "Hàng đơn vị $6+9=15$ nhớ $1$, hàng chục $1+8+1=10$ nhớ $1$, hàng trăm $4+3+1=8$.",
      stars: 2,
      ask: { kind: "number", value: 805, tolerance: 0.001 },
    },
    {
      prompt: "Tính $300+450-200$.",
      answer: "Kết quả bằng $550$.",
      checks: [{ expr: "300+450-200", expect: "550" }],
      why: "Làm từ trái sang phải: $300+450=750$, rồi $750-200=550$.",
      stars: 3,
      ask: { kind: "number", value: 550, tolerance: 0.001 },
    },
    {
      prompt: "Một trường có $416$ bạn nam và $389$ bạn nữ. Khi cộng trừ các số có nhiều chữ số, ta đặt tính thẳng cột, tính từ phải sang trái. Xét các ý sau:",
      answer: "Ý a đúng, ý b đúng, ý c sai, ý d đúng.",
      why: "Tổng số bạn là $416+389=805$ và số bạn nam hơn là $416-389=27$. Phép $562-238=324$: hàng đơn vị mượn thành $12-8=4$, hàng chục $5-3=2$, hàng trăm $5-2=3$, nên không phải $334$. Đặt tính luôn phải thẳng cột hàng đơn vị.",
      checks: [{ expr: "416+389", expect: "805" }, { expr: "416-389", expect: "27" }, { expr: "562-238", expect: "324" }],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Khi cộng số có hai chữ số với số có ba chữ số, chữ số hàng đơn vị phải đặt thẳng cột với hàng đơn vị.",
          "Bạn nam nhiều hơn bạn nữ $27$ bạn.",
          "Tính $562-238$ được $334$.",
          "Trường có tất cả $805$ bạn.",
        ],
        truth: [true, true, false, true],
      },
    },
  ],
  titleEn: "Addition and subtraction within 1000",
};

export const kgLit: GradeLesson = {
  id: "kg-lit",
  title: "Kilôgam và lít",
  summary: "Kilôgam, viết tắt là kg, dùng để cân xem vật nặng bao nhiêu. Lít, viết tắt là l, dùng để đo lượng nước trong bình. Chỉ cộng hoặc trừ các số đo có cùng đơn vị.",
  examples: [
    {
      prompt: "Một túi gạo nặng $5$ kilôgam, một túi đường nặng $2$ kilôgam. Cả hai túi nặng bao nhiêu kilôgam?",
      steps: [
        {
          claim: "Hai số đo cùng đơn vị kilôgam nên cộng được.",
          why: "Cùng đơn vị thì cộng các số đo như cộng hai số.",
        },
        { claim: "Ta có $5+2=7$ kilôgam.", why: "Đặt cả hai túi lên cân thì kim chỉ tổng của hai khối lượng." },
      ],
      ket: "Cả hai túi nặng $7$ kilôgam.",
      checks: [{ expr: "5+2", expect: "7" }],
    },
    {
      prompt: "Một can có $10$ lít nước. Rót sang $3$ chai, mỗi chai $2$ lít. Trong can còn bao nhiêu lít?",
      steps: [
        { claim: R`Ba chai chứa $2\times 3=6$ lít.`, why: "Mỗi chai chứa như nhau nên tính bằng phép nhân." },
        { claim: "Trong can còn $10-6=4$ lít.", why: "Lượng nước rót đi được trừ khỏi lượng ban đầu." },
      ],
      ket: "Trong can còn $4$ lít nước.",
      checks: [{ expr: "10-2*3", expect: "4" }],
    },
  ],
  drills: [
    {
      prompt: "Can to chứa $10$ lít nước, can nhỏ chứa $4$ lít. Can to chứa nhiều hơn can nhỏ bao nhiêu lít?",
      answer: "Nhiều hơn $6$ lít.",
      checks: [{ expr: "10-4", expect: "6" }],
      why: "Tìm phần hơn thì lấy số lớn trừ số bé: $10-4=6$ lít.",
      stars: 1,
      ask: { kind: "number", value: 6, tolerance: 0.001 },
    },
    {
      prompt: "Mỗi chai chứa $2$ lít nước. Năm chai như thế chứa bao nhiêu lít?",
      answer: "Chứa $10$ lít.",
      checks: [{ expr: "2*5", expect: "10" }],
      why: "Năm chai bằng nhau là năm lần $2$ lít, tức $10$ lít.",
      stars: 1,
      ask: { kind: "number", value: 10, tolerance: 0.001 },
    },
    {
      prompt: "Bao gạo nặng $50$ kilôgam, đã dùng $18$ kilôgam. Còn lại bao nhiêu kilôgam?",
      answer: "Còn lại $32$ kilôgam.",
      checks: [{ expr: "50-18", expect: "32" }],
      why: "Lấy $50$ trừ $18$, mượn một chục ở hàng đơn vị, được $32$.",
      stars: 2,
      ask: { kind: "number", value: 32, tolerance: 0.001 },
    },
    {
      prompt: "Nga mua $3$ kilôgam gạo và $2$ kilôgam đường, rồi dùng hết $1$ kilôgam gạo. Nga còn bao nhiêu kilôgam gạo và đường?",
      answer: "Nga còn $4$ kilôgam.",
      checks: [{ expr: "3+2-1", expect: "4" }],
      why: "Gộp lại được $3+2=5$ kilôgam, dùng $1$ kilôgam nên còn $5-1=4$.",
      stars: 3,
      ask: { kind: "number", value: 4, tolerance: 0.001 },
    },
    {
      prompt: "Kilôgam (kg) dùng để cân vật nặng, lít (l) dùng để đo lượng nước. Chỉ cộng hoặc trừ các số đo cùng đơn vị. Xét các ý sau:",
      answer: "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
      why: R`Can to hơn can nhỏ $10-4=6$ lít. Năm chai chứa $5\times 2=10$ lít. Gạo đã dùng là bớt đi nên còn $50-18=32$ kg, không phải $68$ kg. Kilôgam đo cân nặng còn lít đo lượng nước, hai đơn vị khác nhau nên không cộng với nhau.`,
      checks: [{ expr: "10-4", expect: "6" }, { expr: "50-18", expect: "32" }, { expr: "5*2", expect: "10" }],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Can to chứa $10$ lít nước, can nhỏ chứa $4$ lít nước. Can to chứa nhiều hơn can nhỏ $6$ lít.",
          "Mỗi chai chứa $2$ lít, năm chai như thế chứa $10$ lít.",
          "Bao gạo nặng $50$ kg, đã dùng $18$ kg. Còn lại $68$ kg.",
          "Có thể lấy $50$ kg gạo cộng với $10$ lít nước được $60$.",
        ],
        truth: [true, true, false, false],
      },
    },
  ],
  titleEn: "Kilograms and litres",
};

export const gioPhut: GradeLesson = {
  id: "gio-phut",
  title: "Giờ, phút và ngày",
  summary: "Một giờ có $60$ phút, một ngày có $24$ giờ. Khi kim dài chỉ số $6$ là đã qua $30$ phút, gọi là giờ rưỡi. Mỗi số trên mặt đồng hồ cách nhau $5$ phút.",
  examples: [
    {
      prompt: "Kim giờ nằm giữa số $8$ và số $9$, kim phút chỉ số $6$. Đồng hồ chỉ mấy giờ? Còn bao nhiêu phút nữa thì đến $9$ giờ?",
      steps: [
        {
          claim: "Đồng hồ chỉ $8$ giờ $30$ phút.",
          why: "Kim phút chỉ số $6$ là đi được nửa vòng, tức $30$ phút sau $8$ giờ.",
        },
        {
          claim: "Còn $60-30=30$ phút nữa thì đến $9$ giờ.",
          why: "Một giờ có $60$ phút, đã qua $30$ phút thì còn lại $30$ phút.",
        },
      ],
      ket: "Đồng hồ chỉ $8$ giờ $30$ phút, còn $30$ phút nữa thì đến $9$ giờ.",
      checks: [{ expr: "60-30", expect: "30" }],
    },
    {
      prompt: "Bộ phim bắt đầu lúc $7$ giờ tối và kéo dài $1$ giờ $30$ phút. Phim kết thúc lúc mấy giờ?",
      steps: [
        { claim: "Thêm $1$ giờ: $7$ giờ thành $8$ giờ.", why: "Cộng phần giờ trước cho dễ, rồi mới cộng phần phút." },
        {
          claim: "Thêm $30$ phút: $8$ giờ thành $8$ giờ $30$ phút.",
          why: "Ba mươi phút là nửa giờ, kim phút chỉ số sáu.",
        },
      ],
      ket: "Phim kết thúc lúc $8$ giờ $30$ phút tối.",
      checks: [{ expr: "7*60+90", expect: "510" }],
    },
  ],
  drills: [
    {
      prompt: "Nửa giờ có bao nhiêu phút?",
      answer: "Nửa giờ có $30$ phút.",
      checks: [{ expr: "60/2", expect: "30" }],
      why: "Một giờ có $60$ phút, chia đôi thì được $30$ phút.",
      stars: 1,
      ask: { kind: "number", value: 30, tolerance: 0.001 },
    },
    {
      prompt: "Bạn Lan học từ $7$ giờ đến $10$ giờ. Lan học trong mấy giờ?",
      answer: "Lan học trong $3$ giờ.",
      checks: [{ expr: "10-7", expect: "3" }],
      why: "Lấy giờ kết thúc trừ giờ bắt đầu: $10-7=3$ giờ.",
      stars: 1,
      ask: { kind: "number", value: 3, tolerance: 0.001 },
    },
    {
      prompt: "Kim phút chỉ số $3$. Đã qua bao nhiêu phút kể từ giờ đúng?",
      answer: "Đã qua $15$ phút.",
      checks: [{ expr: "3*5", expect: "15" }],
      why: "Mỗi số trên mặt đồng hồ cách nhau $5$ phút, nên số $3$ ứng với $15$ phút.",
      stars: 2,
      ask: { kind: "number", value: 15, tolerance: 0.001 },
    },
    {
      prompt: "Một giờ có $60$ phút. Hai giờ có bao nhiêu phút?",
      answer: "Hai giờ có $120$ phút.",
      checks: [{ expr: "60*2", expect: "120" }],
      why: R`Hai giờ gồm hai lần $60$ phút: $60\times 2=120$.`,
      stars: 3,
      ask: { kind: "number", value: 120, tolerance: 0.001 },
    },
    {
      prompt: "Một giờ có $60$ phút và mỗi số trên mặt đồng hồ cách nhau $5$ phút. Xét các ý sau:",
      answer: "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
      why: R`Mỗi số cách nhau $5$ phút nên số $6$ ứng với $6\times 5=30$ phút và số $3$ ứng với $3\times 5=15$ phút. Nửa giờ là $60:2=30$ phút. Hai giờ có $2\times 60=120$ phút, không phải $100$ phút.`,
      checks: [
        { expr: "6*5", expect: "30" },
        { expr: "60/2", expect: "30" },
        { expr: "2*60", expect: "120" },
        { expr: "3*5", expect: "15" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Nửa giờ có $30$ phút.",
          "Khi kim phút chỉ số $6$ thì đã qua $6$ phút.",
          "Khi kim phút chỉ số $3$ thì đã qua $15$ phút.",
          "Hai giờ có $100$ phút.",
        ],
        truth: [true, false, true, false],
      },
    },
  ],
  titleEn: "Hours, minutes and days",
};

export const hinhKhoi: GradeLesson = {
  id: "hinh-khoi",
  title: "Khối trụ, khối cầu và hình tứ giác",
  summary: "Hộp sữa có dạng khối trụ, với hai mặt đáy hình tròn. Quả bóng có dạng khối cầu, tròn đều mọi phía. Hình tứ giác là hình có $4$ cạnh thẳng và $4$ đỉnh, dù méo cũng vẫn là tứ giác.",
  examples: [
    {
      prompt: "Một hình tứ giác có $4$ cạnh. Ba hình tứ giác rời nhau có tất cả bao nhiêu cạnh?",
      steps: [
        {
          claim: "Mỗi hình có $4$ cạnh, và có $3$ hình như thế.",
          why: "Các hình rời nhau nên không có cạnh nào dùng chung.",
        },
        { claim: "Ta có $4+4+4=12$ cạnh.", why: "Cộng số cạnh của từng hình, mỗi hình góp đúng bốn cạnh." },
      ],
      ket: "Có tất cả $12$ cạnh.",
      checks: [{ expr: "4*3", expect: "12" }],
    },
    {
      prompt: "Trong các đồ vật: quả bóng, lon nước, hộp bút, viên bi. Đồ vật nào có dạng khối cầu, đồ vật nào có dạng khối trụ?",
      steps: [
        {
          claim: "Quả bóng và viên bi tròn đều mọi phía nên có dạng khối cầu.",
          why: "Khối cầu lăn được theo mọi hướng và không có mặt phẳng nào.",
        },
        {
          claim: "Lon nước có hai mặt đáy tròn bằng nhau nên có dạng khối trụ.",
          why: "Khối trụ đứng được trên mặt đáy và lăn được khi đặt nằm.",
        },
      ],
      ket: "Quả bóng và viên bi là khối cầu, lon nước là khối trụ, còn hộp bút không thuộc hai loại này.",
      checks: [{ expr: "2+1", expect: "3" }],
    },
  ],
  drills: [
    {
      prompt: "Hai hình tứ giác rời nhau có tất cả mấy đỉnh?",
      answer: "Có tất cả $8$ đỉnh.",
      checks: [{ expr: "4*2", expect: "8" }],
      why: "Mỗi hình tứ giác có $4$ đỉnh, hai hình là $4+4=8$ đỉnh.",
      stars: 1,
      ask: { kind: "number", value: 8, tolerance: 0.001 },
    },
    {
      prompt: "Có $5$ hộp sữa dạng khối trụ và $3$ quả bóng dạng khối cầu. Có tất cả bao nhiêu khối?",
      answer: "Có tất cả $8$ khối.",
      checks: [{ expr: "5+3", expect: "8" }],
      why: "Gộp số khối trụ với số khối cầu: $5+3=8$ khối.",
      stars: 1,
      ask: { kind: "number", value: 8, tolerance: 0.001 },
    },
    {
      prompt: "Một khối trụ có $2$ mặt đáy hình tròn. Bốn khối trụ có tất cả bao nhiêu mặt đáy?",
      answer: "Có tất cả $8$ mặt đáy.",
      checks: [{ expr: "2*4", expect: "8" }],
      why: "Bốn khối, mỗi khối $2$ mặt đáy, là bốn lần $2$, tức $8$.",
      stars: 2,
      ask: { kind: "number", value: 8, tolerance: 0.001 },
    },
    {
      prompt: "Có $4$ khối cầu và $6$ khối trụ. Khối trụ nhiều hơn khối cầu mấy khối?",
      answer: "Nhiều hơn $2$ khối.",
      checks: [{ expr: "6-4", expect: "2" }],
      why: "Lấy số khối trụ trừ số khối cầu: $6-4=2$.",
      stars: 3,
      ask: { kind: "number", value: 2, tolerance: 0.001 },
    },
    {
      prompt: "Khối trụ có $2$ mặt đáy hình tròn. Hình tứ giác là hình khép kín có $4$ cạnh thẳng và $4$ đỉnh. Xét các ý sau:",
      answer: "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
      why: R`Mọi hình khép kín có $4$ cạnh thẳng đều là tứ giác, kể cả khi méo. Hai hình tứ giác có $2\times 4=8$ đỉnh. Bốn khối trụ có $4\times 2=8$ mặt đáy, không phải $4$. Khối trụ nhiều hơn khối cầu $6-4=2$ khối, không phải $6+4=10$ khối.`,
      checks: [{ expr: "2*4", expect: "8" }, { expr: "4*2", expect: "8" }, { expr: "6-4", expect: "2" }],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Có $4$ khối cầu và $6$ khối trụ thì khối trụ nhiều hơn khối cầu $10$ khối.",
          "Hai hình tứ giác rời nhau có tất cả $8$ đỉnh.",
          "Bốn khối trụ có tất cả $4$ mặt đáy.",
          "Hình tứ giác bị méo vẫn là hình tứ giác.",
        ],
        truth: [false, true, false, true],
      },
    },
  ],
  titleEn: "Cylinders, spheres and quadrilaterals",
};

export const bieuDoTranh: GradeLesson = {
  id: "bieu-do-tranh",
  title: "Biểu đồ tranh",
  summary: "Biểu đồ tranh vẽ mỗi đồ vật bằng một hình nhỏ. Hàng nào có nhiều hình hơn thì nhiều đồ vật hơn. Đếm số hình trong từng hàng để so sánh và tính tổng.",
  examples: [
    {
      prompt: "Biểu đồ tranh có hàng táo vẽ $6$ quả và hàng cam vẽ $4$ quả. Loại nào nhiều hơn, và nhiều hơn mấy quả?",
      steps: [
        {
          claim: "Hàng táo có $6$ hình, hàng cam có $4$ hình.",
          why: "Mỗi hình vẽ thay cho một quả, nên đếm hình là đếm quả.",
        },
        { claim: "Táo nhiều hơn cam $6-4=2$ quả.", why: "So sánh hai hàng bằng phép trừ số lớn cho số bé." },
      ],
      ket: "Táo nhiều hơn cam $2$ quả.",
      checks: [{ expr: "6-4", expect: "2" }],
    },
    {
      prompt: "Biểu đồ tranh, mỗi hình quyển sách ứng với $2$ quyển. Hàng của Minh có $4$ hình, hàng của An có $3$ hình. Hai bạn đọc tất cả bao nhiêu quyển?",
      steps: [
        {
          claim: R`Minh đọc $2\times 4=8$ quyển, An đọc $2\times 3=6$ quyển.`,
          why: "Mỗi hình không phải một quyển mà là hai quyển, nên phải nhân với hai.",
        },
        { claim: "Tất cả là $8+6=14$ quyển.", why: "Cộng số sách của hai bạn lại với nhau." },
      ],
      ket: "Hai bạn đọc tất cả $14$ quyển sách.",
      checks: [{ expr: "2*4+2*3", expect: "14" }],
    },
  ],
  drills: [
    {
      prompt: "Hàng mèo vẽ $3$ con, hàng chó vẽ $5$ con. Có tất cả bao nhiêu con vật?",
      answer: "Có tất cả $8$ con vật.",
      checks: [{ expr: "3+5", expect: "8" }],
      why: "Gộp hai hàng lại: $3+5=8$ con vật.",
      stars: 1,
      ask: { kind: "number", value: 8, tolerance: 0.001 },
    },
    {
      prompt: "Hàng bút vẽ $7$ chiếc, hàng thước vẽ $7$ chiếc. Hàng nào nhiều hơn?",
      answer: "Hai hàng bằng nhau.",
      checks: [{ expr: "7-7", expect: "0" }],
      why: "Hai hàng cùng có $7$ hình nên số lượng bằng nhau.",
      stars: 1,
    },
    {
      prompt: "Ba hàng vẽ lần lượt $2$, $4$ và $6$ bông hoa. Hàng nhiều nhất hơn hàng ít nhất mấy bông?",
      answer: "Hơn $4$ bông.",
      checks: [{ expr: "6-2", expect: "4" }],
      why: "Hàng nhiều nhất có $6$ bông, hàng ít nhất có $2$ bông, hiệu là $4$.",
      stars: 2,
      ask: { kind: "number", value: 4, tolerance: 0.001 },
    },
    {
      prompt: "Hàng táo vẽ $9$ quả, hàng cam vẽ $4$ quả. Cần vẽ thêm mấy quả cam để hai hàng bằng nhau?",
      answer: "Cần vẽ thêm $5$ quả cam.",
      checks: [{ expr: "9-4", expect: "5" }],
      why: "Cam kém táo $9-4=5$ quả, nên cần vẽ thêm $5$ quả cam.",
      stars: 3,
      ask: { kind: "number", value: 5, tolerance: 0.001 },
    },
    {
      prompt: "Biểu đồ tranh có ba hàng, mỗi hình là một con vật và các hình to bằng nhau, thẳng cột: hàng mèo vẽ $3$ hình, hàng chó vẽ $5$ hình, hàng thỏ vẽ $9$ hình. Xét các ý sau:",
      answer: "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
      why: "Mỗi hình là một con nên mèo và chó có $3+5=8$ con. Chó nhiều hơn mèo $5-3=2$ con, không phải $3$ con. Thỏ nhiều hơn mèo $9-3=6$ con và nhiều hơn chó $9-5=4$ con, không phải $5$ con.",
      checks: [
        { expr: "3+5", expect: "8" },
        { expr: "5-3", expect: "2" },
        { expr: "9-3", expect: "6" },
        { expr: "9-5", expect: "4" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Thỏ nhiều hơn chó $5$ con.",
          "Mèo và chó có tất cả $8$ con.",
          "Chó nhiều hơn mèo $3$ con.",
          "Thỏ nhiều hơn mèo $6$ con.",
        ],
        truth: [false, true, false, true],
      },
    },
  ],
  figure: "bar",
  dataNote: "Số liệu giả định.",
  titleEn: "Picture charts",
};

export const nhieuHon: GradeLesson = {
  id: "nhieu-hon",
  title: "Nhiều hơn và ít hơn",
  summary: "Muốn biết bên nào nhiều hơn và nhiều hơn bao nhiêu, lấy số lớn trừ số bé. Lan có $15$ quyển vở, Mai có $9$ quyển, thì Lan nhiều hơn $15-9=6$ quyển. Khi biết người ít hơn và phần chênh, mình cộng để tìm người nhiều.",
  examples: [
    {
      prompt: "Lan có $15$ quyển vở, Mai có $9$ quyển vở. Lan nhiều hơn Mai mấy quyển?",
      steps: [
        {
          claim: "Hỏi nhiều hơn mấy quyển thì lấy số lớn trừ số bé.",
          why: "Hiệu của hai số cho biết nhóm lớn hơn nhóm bé bao nhiêu.",
        },
        { claim: "Phép tính là $15-9=6$.", why: "Kiểm tra: $9+6=15$ nên kết quả đúng." },
      ],
      ket: "Lan nhiều hơn Mai $6$ quyển vở.",
      checks: [{ expr: "15-9", expect: "6" }],
    },
    {
      prompt: "Bình có $12$ viên bi, ít hơn An $5$ viên. An có bao nhiêu viên bi?",
      steps: [
        {
          claim: "An nhiều hơn Bình $5$ viên nên lấy số của Bình cộng thêm $5$.",
          why: "Biết số bé và hiệu thì tìm số lớn bằng phép cộng.",
        },
        { claim: "Phép tính là $12+5=17$.", why: "Kiểm tra: $17-12=5$ nên kết quả đúng." },
      ],
      ket: "An có $17$ viên bi.",
      checks: [{ expr: "12+5", expect: "17" }],
    },
  ],
  drills: [
    {
      prompt: "Có $18$ quả cam và $11$ quả táo. Cam nhiều hơn táo mấy quả?",
      answer: "Cam nhiều hơn táo $7$ quả.",
      checks: [{ expr: "18-11", expect: "7" }],
      why: "Lấy số lớn trừ số bé: $18-11=7$.",
      stars: 1,
      ask: { kind: "number", value: 7, tolerance: 0.001 },
    },
    {
      prompt: "Nga có $20$ cái kẹo, ít hơn Hà $8$ cái. Hà có bao nhiêu cái kẹo?",
      answer: "Hà có $28$ cái kẹo.",
      checks: [{ expr: "20+8", expect: "28" }],
      why: "Hà nhiều hơn Nga $8$ cái nên $20+8=28$.",
      stars: 1,
      ask: { kind: "number", value: 28, tolerance: 0.001 },
    },
    {
      prompt: "Sáng bán được $34$ cái bánh, chiều bán ít hơn sáng $9$ cái. Cả ngày bán được bao nhiêu cái bánh?",
      answer: "Cả ngày bán được $59$ cái bánh.",
      checks: [{ expr: "34+(34-9)", expect: "59" }],
      why: "Buổi chiều bán $34-9=25$ cái, cả ngày bán $34+25=59$ cái.",
      stars: 2,
      ask: { kind: "number", value: 59, tolerance: 0.001 },
    },
    {
      prompt: "Lan có $15$ nhãn vở, Mai có nhiều hơn Lan $6$ nhãn vở. Hà có ít hơn Mai $4$ nhãn vở. Hà có bao nhiêu nhãn vở?",
      answer: "Hà có $17$ nhãn vở.",
      checks: [{ expr: "15+6-4", expect: "17" }],
      why: "Mai có $15+6=21$ nhãn vở. Hà ít hơn Mai $4$ nên có $21-4=17$.",
      stars: 3,
      ask: { kind: "number", value: 17, tolerance: 0.001 },
    },
    {
      prompt: "Nga có $20$ cái kẹo, ít hơn Hà $8$ cái kẹo. Xét các ý sau:",
      answer: "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
      why: "Nga ít hơn Hà $8$ cái nên Hà nhiều hơn, ta cộng: $20+8=28$ cái, không trừ ra $12$ cái. Hai bạn có $20+28=48$ cái. Người ít hơn là Nga, nên không thể nói Nga nhiều hơn Hà.",
      checks: [{ expr: "20+8", expect: "28" }, { expr: "20-8", expect: "12" }, { expr: "20+28", expect: "48" }],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Hai bạn có tất cả $48$ cái kẹo.",
          "Nga nhiều hơn Hà $8$ cái kẹo.",
          "Hà có $28$ cái kẹo.",
          "Hà có $12$ cái kẹo.",
        ],
        truth: [true, false, true, false],
      },
    },
  ],
  titleEn: "More and fewer",
};
