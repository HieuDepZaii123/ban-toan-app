import type { Drill, TopicDang } from "./types.ts";

function none(prompt: string, n: number, d: number, kind: Drill["kind"] = "thuc-te"): Drill {
  const total = d ** n;
  const misses = (d - 1) ** n;
  return {
    kind, prompt, think: "Hãy xét biến cố đối là không có lần nào thành công.",
    answer: `Xác suất bằng $${total - misses}/${total}$.`,
    steps: [
      { claim: `Xác suất thất bại mỗi lần là $${d - 1}/${d}$.`, why: "Hai khả năng thành công và thất bại bổ sung cho nhau." },
      { claim: `Xác suất không thành công lần nào là $(${d - 1}/${d})^${n}$.`, why: "Các lần thử độc lập nên ta nhân các xác suất." },
      { claim: `Lấy một trừ đi xác suất này được $${total - misses}/${total}$.`, why: "Biến cố đối bao gồm mọi trường hợp có ít nhất một thành công." },
    ],
    check: { expr: `1-Rational(${d - 1},${d})**${n}`, expect: `Rational(${total - misses},${total})` },
  };
}

const example = none("Gieo hai lần độc lập một xúc xắc cân đối. Xác suất xuất hiện ít nhất một mặt sáu là bao nhiêu?", 2, 6);
export const distributionsDang: TopicDang = {
  id: "distributions", title: "Phân phối thường gặp",
  dang: [{
    name: "Ít nhất một lần thành công",
    nhanDang: "Đề cho số lần thử cố định, độc lập và cùng xác suất thành công.",
    phuongPhap: "Tính xác suất không thành công lần nào rồi lấy một trừ kết quả đó.",
    viDu: { prompt: example.prompt, steps: example.steps, ket: example.answer, checks: [example.check!] },
    loi: "Cộng trực tiếp các xác suất thành công sẽ đếm trùng những trường hợp có nhiều lần thành công.",
    luyen: none("Tung đồng xu cân đối bốn lần độc lập. Xác suất có ít nhất một mặt ngửa bằng bao nhiêu?", 4, 2, "luyen"),
  }],
  sangTao: [
    none("Mỗi lượt quay độc lập có xác suất trúng thưởng một phần tư. Xác suất trúng ít nhất một lần sau ba lượt là bao nhiêu?", 3, 4),
    none("Mỗi gói hàng có xác suất bị trễ một phần mười, độc lập với các gói khác. Trong hai gói, xác suất có ít nhất một gói trễ là bao nhiêu?", 2, 10),
    none("Một cầu thủ ném trúng với xác suất một phần ba ở mỗi lần ném độc lập. Sau bốn lần, xác suất có ít nhất một lần trúng là bao nhiêu?", 4, 3),
    none("Mỗi hạt nảy mầm với xác suất một phần hai, độc lập với các hạt khác. Xác suất ít nhất một trong ba hạt nảy mầm bằng bao nhiêu?", 3, 2),
    none("Hãy đặt một bài có hai lần thử độc lập, mỗi lần thành công với xác suất một phần năm. Tính xác suất thành công ít nhất một lần.", 2, 5, "tu-ra-de"),
  ],
};
