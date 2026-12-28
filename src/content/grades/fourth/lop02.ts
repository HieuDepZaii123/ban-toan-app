import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 2, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "bang-nhan": {
    prompt:
      "Mỗi bạn có $5$ cái kẹo. Có $6$ bạn như thế. Hỏi tất cả có bao nhiêu cái kẹo?",
    answer: "Có tất cả $30$ cái kẹo.",
    checks: [
      {
        expr: "5*6",
        expect: "30",
      },
    ],
    why: "Mỗi bạn có $5$ cái, $6$ bạn nên lấy $5\\times 6=30$.",
  },
  "bang-chia": {
    prompt: "Số nào nhân với $5$ bằng $30$?",
    answer: "Số đó là $6$.",
    checks: [
      {
        expr: "30/5",
        expect: "6",
      },
    ],
    why: "Muốn tìm số đó, lấy $30$ chia $5$ được $6$. Kiểm tra: $5\\times 6=30$.",
  },
  tram: {
    prompt: "Số $605$ gồm mấy trăm, mấy chục và mấy đơn vị?",
    answer: "Số $605$ gồm $6$ trăm, $0$ chục và $5$ đơn vị.",
    checks: [
      {
        expr: "6*100+0*10+5",
        expect: "605",
      },
    ],
    why: "Chữ số hàng chục là $0$ nên không có chục nào. Ghép lại: $600+5=605$.",
  },
  "so-sanh-tram": {
    prompt: "Số liền sau của $399$ là số nào?",
    answer: "Số liền sau là $400$.",
    checks: [
      {
        expr: "399+1",
        expect: "400",
      },
    ],
    why: "Số liền sau là số đó cộng $1$. Thêm $1$ vào $399$ được $400$.",
  },
  "gap-khuc": {
    prompt:
      "Đường gấp khúc có ba đoạn dài $6$, $7$ và $9$ xentimét. Cả đường gấp khúc dài bao nhiêu xentimét?",
    answer: "Cả đường dài $22$ xentimét.",
    checks: [
      {
        expr: "6+7+9",
        expect: "22",
      },
    ],
    why: "Độ dài đường gấp khúc là tổng các đoạn: $6+7+9=22$.",
  },
  "met-cm": {
    prompt:
      "Sợi dây dài $2$ mét. Cắt đi $50$ xentimét. Còn lại bao nhiêu xentimét?",
    answer: "Còn lại $150$ xentimét.",
    checks: [
      {
        expr: "2*100-50",
        expect: "150",
      },
    ],
    why: "Đổi $2$ mét ra $200$ xentimét. Rồi $200-50=150$.",
  },
  "tiet-kiem": {
    prompt:
      "Sách giá 64 nghìn đồng. Mai đã có 38 nghìn đồng và mẹ cho thêm 10 nghìn đồng. Mai còn cần thêm bao nhiêu nghìn đồng?",
    answer: "Kết quả là 16 nghìn đồng.",
    why: "Lấy giá sách trừ lần lượt số tiền Mai đã có và số tiền mẹ cho. Ta tính được $64-38-10=16$.",
    checks: [
      {
        expr: "64-38-10",
        expect: "16",
      },
    ],
  },
  "gio-hang": {
    prompt:
      "Mua một hộp bút giá 24 nghìn đồng, một quyển sổ giá 18 nghìn đồng và một cục tẩy giá 5 nghìn đồng. Mua cả ba món hết bao nhiêu nghìn đồng?",
    answer: "Kết quả là 47 nghìn đồng.",
    why: "Cộng giá của cả ba món để biết tổng số tiền phải trả. Ta tính được $24+18+5=47$.",
    checks: [
      {
        expr: "24+18+5",
        expect: "47",
      },
    ],
  },
};

export default fourth;
