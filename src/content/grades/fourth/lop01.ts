import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 1, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "dem-10": {
    prompt: "Đếm ngược từ $9$: $9$, $8$, rồi đến số nào?",
    answer: "Rồi đến số $7$.",
    checks: [
      {
        expr: "8-1",
        expect: "7",
      },
    ],
    why: "Đếm ngược thì mỗi bước bớt $1$. Sau $8$ là $7$.",
  },
  "so-sanh": {
    prompt:
      "Lan có $6$ cái kẹo, Hoa có $9$ cái kẹo. Hoa có nhiều hơn Lan mấy cái?",
    answer: "Hoa nhiều hơn Lan $3$ cái.",
    checks: [
      {
        expr: "9-6",
        expect: "3",
      },
    ],
    why: "Lấy số lớn trừ số bé để biết hơn bao nhiêu: $9-6=3$.",
  },
  "cong-10": {
    prompt: "Tính $2+3+4$.",
    answer: "Tổng bằng $9$.",
    checks: [
      {
        expr: "2+3+4",
        expect: "9",
      },
    ],
    why: "Cộng hai số đầu: $2+3=5$. Rồi $5+4=9$.",
  },
  "tru-10": {
    prompt: "Tính $10-3-2$.",
    answer: "Hiệu bằng $5$.",
    checks: [
      {
        expr: "10-3-2",
        expect: "5",
      },
    ],
    why: "Trừ lần lượt từ trái sang phải: $10-3=7$, rồi $7-2=5$.",
  },
  chuc: {
    prompt: "Số $40$ gồm mấy chục?",
    answer: "Số $40$ gồm $4$ chục.",
    checks: [
      {
        expr: "40/10",
        expect: "4",
      },
    ],
    why: "Mỗi chục là $10$. Bốn chục là $40$ nên số $40$ có $4$ chục.",
  },
  "so-sanh-chuc": {
    prompt: "Số $90$ hơn số $70$ bao nhiêu đơn vị?",
    answer: "Hơn $20$ đơn vị.",
    checks: [
      {
        expr: "90-70",
        expect: "20",
      },
    ],
    why: "Lấy số lớn trừ số bé: $90-70=20$. Chín chục hơn bảy chục hai chục.",
  },
  "hinh-quen": {
    prompt:
      "Có $3$ hình tam giác và $2$ hình tròn. Hình tam giác nhiều hơn hình tròn mấy hình?",
    answer: "Nhiều hơn $1$ hình.",
    checks: [
      {
        expr: "3-2",
        expect: "1",
      },
    ],
    why: "Lấy số hình tam giác trừ số hình tròn: $3-2=1$.",
  },
  "do-cm": {
    prompt:
      "Bút chì dài $12$ xentimét, cắt bớt đi $5$ xentimét. Bút còn dài bao nhiêu xentimét?",
    answer: "Bút còn dài $7$ xentimét.",
    checks: [
      {
        expr: "12-5",
        expect: "7",
      },
    ],
    why: "Cắt bớt là lấy đi, nên làm phép trừ: $12-5=7$.",
  },
  "xem-gio": {
    prompt:
      "Nam đến trường lúc $7$ giờ đúng và về lúc $11$ giờ đúng. Nam ở trường mấy giờ?",
    answer: "Nam ở trường $4$ giờ.",
    checks: [
      {
        expr: "11-7",
        expect: "4",
      },
    ],
    why: "Lấy giờ về trừ giờ đến: $11-7=4$.",
  },
  "xem-lich": {
    prompt: "Thứ Hai là ngày $5$. Thứ Bảy cùng tuần là ngày mấy?",
    answer: "Thứ Bảy là ngày $10$.",
    checks: [
      {
        expr: "5+5",
        expect: "10",
      },
    ],
    why: "Từ thứ Hai đến thứ Bảy qua $5$ ngày, nên $5+5=10$.",
  },
  "doi-the": {
    prompt:
      "Có 10 thẻ, đổi một nhãn dán hết 3 thẻ và một cái kẹp hết 4 thẻ. Còn mấy thẻ?",
    answer: "Kết quả là 3 thẻ.",
    why: "Bớt lần lượt số thẻ đã dùng cho từng món quà. Ta tính được $10-3-4=3$.",
    checks: [
      {
        expr: "10-3-4",
        expect: "3",
      },
    ],
  },
  "gom-the": {
    prompt:
      "Lan góp 3 thẻ, An góp 4 thẻ, Bình góp 2 thẻ. Cả ba bạn có mấy thẻ?",
    answer: "Kết quả là 9 thẻ.",
    why: "Cộng số thẻ của cả ba bạn lại với nhau. Ta tính được $3+4+2=9$.",
    checks: [
      {
        expr: "3+4+2",
        expect: "9",
      },
    ],
  },
};

export default fourth;
