import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 4, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "doc-trieu": {
    prompt: "Cộng thêm $1$ vào số lớn nhất có sáu chữ số thì được số nào?",
    answer: "Được số $1\\,000\\,000$, tức một triệu.",
    checks: [
      {
        expr: "999999+1",
        expect: "1000000",
      },
    ],
    why: "Số lớn nhất có sáu chữ số là $999\\,999$. Thêm $1$ thì nhảy sang hàng đầu tiên của lớp triệu.",
  },
  "so-sanh-trieu": {
    prompt:
      "Ba số $2\\,100\\,000$, $2\\,010\\,000$ và $2\\,001\\,000$. Số nào đứng ở giữa khi xếp từ bé đến lớn?",
    answer: "Số đứng giữa là $2\\,010\\,000$.",
    checks: [
      {
        expr: "Max(Min(2100000,2010000),Min(Max(2100000,2010000),2001000))",
        expect: "2010000",
      },
    ],
    why: "Cả ba số đều có $2$ triệu. Ở lớp nghìn, $001<010<100$ nên thứ tự từ bé đến lớn là $2\\,001\\,000$, $2\\,010\\,000$, $2\\,100\\,000$.",
  },
  "phan-bang": {
    prompt: "Tìm số $x$ để $\\frac{5}{9}=\\frac{x}{36}$.",
    answer: "Giá trị $x$ bằng $20$.",
    checks: [
      {
        expr: "Rational(5,9)*36",
        expect: "20",
      },
    ],
    why: "Mẫu $9$ nhân $4$ được $36$, nên tử $5$ cũng nhân $4$: $5\\times 4=20$.",
  },
  "so-sanh-phan-4": {
    prompt:
      "Có $\\frac{3}{4}$ lít nước chia đều vào các cốc, mỗi cốc đựng $\\frac{1}{8}$ lít. Được bao nhiêu cốc?",
    answer: "Được $6$ cốc.",
    checks: [
      {
        expr: "Rational(3,4)/Rational(1,8)",
        expect: "6",
      },
    ],
    why: "Số cốc là $\\frac{3}{4}:\\frac{1}{8}=\\frac{3}{4}\\times 8=6$.",
  },
  "goc-4": {
    prompt:
      "Một góc bẹt được chia thành hai góc, trong đó một góc bằng $110^\\circ$. Góc còn lại bằng bao nhiêu độ?",
    answer: "Góc còn lại bằng $70^\\circ$.",
    checks: [
      {
        expr: "180-110",
        expect: "70",
      },
    ],
    why: "Góc bẹt bằng $180^\\circ$, nên góc còn lại là $180^\\circ-110^\\circ=70^\\circ$, và đó là góc nhọn.",
  },
  "vuong-song": {
    prompt:
      "Hình bình hành có chu vi $30$ cm và một cạnh dài $9$ cm. Cạnh liền kề với nó dài bao nhiêu xăng-ti-mét?",
    answer: "Cạnh liền kề dài $6$ xăng-ti-mét.",
    checks: [
      {
        expr: "30/2-9",
        expect: "6",
      },
    ],
    why: "Nửa chu vi là $30:2=15$ cm, nên cạnh liền kề dài $15-9=6$ cm.",
  },
  "trung-binh-4": {
    prompt:
      "Trung bình cộng của ba số bằng $12$. Hai trong ba số đó là $10$ và $15$. Số còn lại bằng bao nhiêu?",
    answer: "Số còn lại bằng $11$.",
    checks: [
      {
        expr: "3*12-(10+15)",
        expect: "11",
      },
    ],
    why: "Tổng ba số là $12\\times 3=36$. Số còn lại là $36-10-15=11$.",
  },
  "bieu-do-cot-4": {
    prompt:
      "Biểu đồ có bốn cột cao $12$, $7$, $9$ và $4$ đơn vị. Cột cao nhất cao hơn cột thấp nhất bao nhiêu đơn vị?",
    answer: "Cao hơn $8$ đơn vị.",
    checks: [
      {
        expr: "Max(12,7,9,4)-Min(12,7,9,4)",
        expect: "8",
      },
    ],
    why: "Cột cao nhất là $12$, cột thấp nhất là $4$. Hiệu hai cột là $12-4=8$.",
  },
  "chia-quy": {
    prompt:
      "Quỹ có 360 nghìn đồng. Chia đều thành 9 phần, dành 4 phần mua sách và 2 phần mua bút. Còn lại bao nhiêu nghìn đồng?",
    answer: "Kết quả là 120 nghìn đồng.",
    checks: [
      {
        expr: "360/9*(9-4-2)",
        expect: "120",
      },
    ],
    why: "Mỗi phần là 360 chia 9 bằng 40 nghìn đồng. Còn lại 3 phần, tức 120 nghìn đồng.",
  },
  "doanh-thu-quay": {
    prompt:
      "Quầy bán 40 cuốn sách giá 15 nghìn đồng mỗi cuốn và 12 cuốn giá 25 nghìn đồng mỗi cuốn. Doanh thu cả hai loại là bao nhiêu nghìn đồng?",
    answer: "Kết quả là 900 nghìn đồng.",
    checks: [
      {
        expr: "40*15+12*25",
        expect: "900",
      },
    ],
    why: "Loại thứ nhất thu 40 nhân 15 bằng 600, loại thứ hai thu 12 nhân 25 bằng 300, cộng lại được 900 nghìn đồng.",
  },
};

export default fourth;
