import type { Drill, TopicDang } from "./types.ts";

const R = String.raw;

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
  },
  {
    name: "Phân phối nhị thức: đúng k lần thành công",
    nhanDang: R`Có $n$ lần thử độc lập, mỗi lần thành công với cùng xác suất $p$, đề hỏi xác suất có đúng $k$ lần thành công, hoặc kỳ vọng và phương sai của số lần thành công.`,
    phuongPhap: R`Gọi $X$ là số lần thành công, thì $P(X=k)=C_n^k\,p^k(1-p)^{n-k}$. Hệ số $C_n^k$ đếm số cách chọn những lần thành công, phần còn lại là xác suất của một cách cụ thể. Kỳ vọng $E(X)=np$, phương sai $V(X)=np(1-p)$.`,
    viDu: {
      prompt: R`Một bạn đoán ngẫu nhiên $5$ câu trắc nghiệm, mỗi câu có $4$ phương án và đúng một đáp án. Tính xác suất đúng đúng $2$ câu.`,
      steps: [
        { claim: R`Mỗi câu đúng với xác suất $p=\frac14$, các câu độc lập, nên $X$ có phân phối nhị thức với $n=5$.`, why: R`Đoán ngẫu nhiên từng câu không ảnh hưởng câu khác, và xác suất đúng mỗi câu như nhau, đó chính là điều kiện của phân phối nhị thức.` },
        { claim: R`Vậy $P(X=2)=C_5^2\left(\frac14\right)^2\left(\frac34\right)^3=\frac{135}{512}\approx 0{,}264$.`, why: R`Có $10$ cách chọn hai câu đúng, mỗi cách có xác suất $\frac1{16}\cdot\frac{27}{64}$, nhân lại được kết quả.` },
      ],
      ket: R`Xác suất đúng đúng $2$ câu là $\frac{135}{512}$, khoảng $26{,}4\%$.`,
      checks: [{ expr: "binomial(5,2)*Rational(1,4)**2*Rational(3,4)**3", expect: "Rational(135,512)" }],
    },
    loi: "Quên hệ số tổ hợp và chỉ nhân xác suất, tức chỉ tính một thứ tự đúng sai cụ thể.",
    ungDung: "Tính tỉ lệ sản phẩm lỗi trong một lô hàng, số khách quay lại trong một nhóm khách, hay khả năng đoán mò đạt điểm.",
    kyNang: "Kiểm tra các điều kiện của một mô hình trước khi dùng công thức, và tách việc đếm cách xảy ra với xác suất của mỗi cách.",
    luyen: {
      kind: "luyen",
      prompt: R`Tung đồng xu cân đối $4$ lần. Tính xác suất được đúng $2$ mặt ngửa và kỳ vọng số mặt ngửa.`,
      think: R`Đây là phân phối nhị thức với $n=4$, $p=\frac12$. Dùng công thức cho $k=2$ và $E(X)=np$.`,
      answer: R`Xác suất được đúng hai mặt ngửa là $\frac38$, kỳ vọng là $2$ mặt ngửa.`,
      steps: [
        { claim: R`Ta có $P(X=2)=C_4^2\left(\frac12\right)^4=\frac6{16}=\frac38$.`, why: R`Có $6$ cách chọn hai lần ra mặt ngửa, và mỗi dãy kết quả có xác suất $\frac1{16}$ vì đồng xu cân đối.` },
        { claim: R`Kỳ vọng là $E(X)=4\cdot\frac12=2$.`, why: R`Mỗi lần tung góp trung bình một nửa mặt ngửa, cộng bốn lần được hai mặt ngửa.` },
      ],
      checks: [{ expr: "binomial(4,2)*Rational(1,2)**4", expect: "Rational(3,8)" }],
    },
  },
  {
    name: "Phân phối Poisson cho số sự kiện hiếm",
    nhanDang: R`Đề cho số sự kiện trung bình $\lambda$ trong một khoảng thời gian hoặc không gian, các sự kiện xảy ra độc lập và rời rạc, hỏi xác suất có đúng $k$ hoặc ít nhất một sự kiện.`,
    phuongPhap: R`Dùng $P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!}$ với $\lambda$ là số trung bình trong đúng khoảng đang xét. Nếu đề đổi độ dài khoảng thì đổi $\lambda$ theo tỉ lệ. Câu hỏi ít nhất một lần dùng biến cố đối: $P(X\ge 1)=1-e^{-\lambda}$. Kỳ vọng và phương sai đều bằng $\lambda$.`,
    viDu: {
      prompt: R`Một tổng đài nhận trung bình $3$ cuộc gọi mỗi giờ. Tính xác suất trong một giờ có ít nhất một cuộc gọi.`,
      steps: [
        { claim: R`Số cuộc gọi trong một giờ xấp xỉ phân phối Poisson với $\lambda=3$, nên $P(X=0)=e^{-3}$.`, why: R`Các cuộc gọi đến độc lập và rải rác theo thời gian, và số trung bình đã cho đúng cho khoảng một giờ.` },
        { claim: R`Vậy $P(X\ge 1)=1-e^{-3}\approx 0{,}9502$.`, why: R`Ít nhất một cuộc gọi là biến cố đối của không có cuộc gọi nào, nên lấy một trừ đi xác suất đó.` },
      ],
      ket: R`Xác suất có ít nhất một cuộc gọi khoảng $95{,}02\%$.`,
      checks: [{ expr: "floor(10000*(1-exp(-3))+Rational(1,2))", expect: "9502" }],
    },
    loi: "Giữ nguyên lambda khi đề đổi khoảng thời gian, ví dụ dùng 3 cuộc mỗi giờ cho câu hỏi về nửa giờ.",
    ungDung: "Ước lượng số khách đến quầy, số lỗi trên một trang in hay số tai nạn ở một ngã tư để bố trí nhân lực và dự phòng.",
    kyNang: "Chọn đúng tham số theo đơn vị của câu hỏi, và dùng biến cố đối cho câu hỏi ít nhất một.",
    luyen: {
      kind: "luyen",
      prompt: R`Một trang web gặp trung bình $2$ lỗi mỗi ngày. Tính xác suất một ngày có đúng $2$ lỗi.`,
      think: R`Dùng công thức Poisson với $\lambda=2$ và $k=2$.`,
      answer: R`Xác suất có đúng hai lỗi khoảng $27{,}07\%$.`,
      steps: [
        { claim: R`Ta có $P(X=2)=\frac{e^{-2}\cdot 2^2}{2!}=2e^{-2}$.`, why: R`Thay $\lambda=2$ và $k=2$ vào công thức, rồi rút gọn $\frac42$ thành $2$.` },
        { claim: R`Tính ra $2e^{-2}\approx 0{,}2707$.`, why: R`Vì $e^{-2}\approx 0{,}1353$, nhân đôi được khoảng $0{,}2707$.` },
      ],
      checks: [{ expr: "floor(10000*2*exp(-2)+Rational(1,2))", expect: "2707" }],
    },
  },
  {
    name: "Phân phối chuẩn và chuẩn hóa z",
    nhanDang: R`Đại lượng như chiều cao hay điểm thi có dạng hình chuông với trung bình $\mu$ và độ lệch chuẩn $\sigma$, đề hỏi xác suất rơi vào một khoảng.`,
    phuongPhap: R`Chuẩn hóa $Z=\frac{X-\mu}{\sigma}$ để đưa về phân phối chuẩn tắc, rồi tra bảng hoặc dùng quy tắc nhớ nhanh: khoảng $\mu\pm\sigma$ chứa khoảng $68\%$, $\mu\pm2\sigma$ chứa khoảng $95\%$, $\mu\pm3\sigma$ chứa khoảng $99{,}7\%$. Phân phối đối xứng quanh $\mu$, nên mỗi bên ngoài khoảng chiếm một nửa phần còn lại.`,
    viDu: {
      prompt: R`Chiều cao học sinh có phân phối chuẩn với $\mu=160$ cm và $\sigma=5$ cm. Tính xác suất một bạn cao từ $150$ đến $170$ cm.`,
      steps: [
        { claim: R`Chuẩn hóa hai đầu được $z=\frac{150-160}5=-2$ và $z=\frac{170-160}5=2$.`, why: R`Đổi về đơn vị độ lệch chuẩn giúp dùng một bảng chung cho mọi phân phối chuẩn.` },
        { claim: R`Vậy $P(-2<Z<2)\approx 0{,}9545$.`, why: R`Khoảng hai độ lệch chuẩn quanh trung bình chứa khoảng $95\%$ dữ liệu, và giá trị chính xác hơn là $0{,}9545$.` },
      ],
      ket: R`Xác suất khoảng $95{,}45\%$.`,
      checks: [{ expr: "floor(10000*erf(2/sqrt(2))+Rational(1,2))", expect: "9545" }],
    },
    loi: "Quên chia cho độ lệch chuẩn khi chuẩn hóa, hoặc lấy cả phần đuôi hai bên khi đề chỉ hỏi một bên.",
    ungDung: "Đặt ngưỡng kiểm soát chất lượng, dự đoán tỉ lệ thí sinh vượt điểm chuẩn, chọn cỡ áo cho phần lớn khách hàng.",
    kyNang: "Đưa các thang đo khác nhau về một thang chung, và dùng tính đối xứng để tính nhanh.",
    luyen: {
      kind: "luyen",
      prompt: R`Điểm thi có phân phối chuẩn với $\mu=6{,}5$ và $\sigma=1$. Tính xác suất một bạn được trên $7{,}5$ điểm.`,
      think: R`Chuẩn hóa $7{,}5$ được $z=1$. Phần trên $z=1$ bằng nửa của phần nằm ngoài khoảng $\mu\pm\sigma$.`,
      answer: R`Xác suất được trên $7{,}5$ điểm khoảng $15{,}87\%$.`,
      steps: [
        { claim: R`Ta có $z=\frac{7{,}5-6{,}5}1=1$.`, why: R`Điểm $7{,}5$ cao hơn trung bình đúng một độ lệch chuẩn.` },
        { claim: R`Vậy $P(Z>1)=\frac{1-0{,}6827}2\approx 0{,}1587$.`, why: R`Khoảng $\mu\pm\sigma$ chứa khoảng $68{,}27\%$, phần còn lại chia đều cho hai đuôi vì phân phối đối xứng.` },
      ],
      checks: [{ expr: "floor(10000*(1-erf(1/sqrt(2)))/2+Rational(1,2))", expect: "1587" }],
    },
  }],
  sangTao: [
    none("Mỗi lượt quay độc lập có xác suất trúng thưởng một phần tư. Xác suất trúng ít nhất một lần sau ba lượt là bao nhiêu?", 3, 4),
    none("Mỗi gói hàng có xác suất bị trễ một phần mười, độc lập với các gói khác. Trong hai gói, xác suất có ít nhất một gói trễ là bao nhiêu?", 2, 10),
    none("Một cầu thủ ném trúng với xác suất một phần ba ở mỗi lần ném độc lập. Sau bốn lần, xác suất có ít nhất một lần trúng là bao nhiêu?", 4, 3),
    none("Mỗi hạt nảy mầm với xác suất một phần hai, độc lập với các hạt khác. Xác suất ít nhất một trong ba hạt nảy mầm bằng bao nhiêu?", 3, 2),
    none("Hãy đặt một bài có hai lần thử độc lập, mỗi lần thành công với xác suất một phần năm. Tính xác suất thành công ít nhất một lần.", 2, 5, "tu-ra-de"),
  ],
};
