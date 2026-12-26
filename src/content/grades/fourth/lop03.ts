import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 3, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "doc-100000": {
    prompt: "Số gồm $4$ chục nghìn, $2$ nghìn và $5$ trăm là số nào?",
    answer: "Số đó là $42\\,500$.",
    checks: [
      {
        expr: "4*10000+2*1000+5*100",
        expect: "42500",
      },
    ],
    why: "Ghép các hàng lại: $40\\,000+2\\,000+500=42\\,500$.",
  },
  "so-la-ma": {
    prompt: "Số La Mã $XVIII$ bằng bao nhiêu?",
    answer: "Bằng $18$.",
    checks: [
      {
        expr: "10+5+1+1+1",
        expect: "18",
      },
    ],
    why: "Chữ $X$ là $10$, chữ $V$ là $5$, ba chữ $I$ là $3$. Cộng lại: $10+5+3=18$.",
  },
  "nhan-hai-chu": {
    prompt: "Tính $23\\times 4$.",
    answer: "Tích bằng $92$.",
    checks: [
      {
        expr: "23*4",
        expect: "92",
      },
    ],
    why: "Nhân từng hàng: $20\\times 4=80$ và $3\\times 4=12$. Cộng lại $80+12=92$.",
  },
  "chia-du": {
    prompt:
      "Có $29$ cái kẹo chia vào các túi, mỗi túi $6$ cái. Được mấy túi đầy và dư mấy cái?",
    answer: "Được $4$ túi đầy và dư $5$ cái.",
    checks: [
      {
        expr: "29-6*4",
        expect: "5",
      },
    ],
    why: "Bốn túi dùng $6\\times 4=24$ cái. Số kẹo dư là $29-24=5$.",
  },
  "phan-lon": {
    prompt: "Một phần năm của $35$ bằng bao nhiêu?",
    answer: "Kết quả bằng $7$.",
    checks: [
      {
        expr: "35/5",
        expect: "7",
      },
    ],
    why: "Lấy một phần năm là chia cho $5$: $35:5=7$.",
  },
  "don-vi-do": {
    prompt: "Đổi $3$ ki-lô-mét ra mét.",
    answer: "Bằng $3\\,000$ mét.",
    checks: [
      {
        expr: "3*1000",
        expect: "3000",
      },
    ],
    why: "Một ki-lô-mét bằng $1\\,000$ mét nên $3\\times 1\\,000=3\\,000$.",
  },
  "chu-vi-3": {
    prompt:
      "Hình chữ nhật dài $12$ xentimét và rộng $5$ xentimét. Chu vi bằng bao nhiêu xentimét?",
    answer: "Chu vi bằng $34$ xentimét.",
    checks: [
      {
        expr: "(12+5)*2",
        expect: "34",
      },
    ],
    why: "Chu vi bằng nửa chu vi nhân hai: $(12+5)\\times 2=34$.",
  },
  "trung-diem": {
    prompt:
      "Cho $M$ là trung điểm của $AB$ và $AM=9$ xentimét. Điểm $N$ nằm trên $MB$ sao cho $MN=4$ xentimét. Đoạn $NB$ dài bao nhiêu?",
    answer: "Đoạn $NB$ dài $5$ xentimét.",
    checks: [
      {
        expr: "9-4",
        expect: "5",
      },
    ],
    why: "Vì $M$ là trung điểm nên $MB=AM=9$. Rồi $NB=MB-MN=9-4=5$.",
  },
  "hinh-tron-3": {
    prompt:
      "Hai hình tròn có bán kính $3$ xentimét và $5$ xentimét. Đường kính hình lớn hơn đường kính hình bé bao nhiêu xentimét?",
    answer: "Hơn $4$ xentimét.",
    checks: [
      {
        expr: "5*2-3*2",
        expect: "4",
      },
    ],
    why: "Đường kính gấp đôi bán kính: $10$ và $6$. Hiệu là $10-6=4$.",
  },
  "bang-so-lieu": {
    prompt:
      "Tuần một bán $15$ quyển vở, tuần hai bán $18$ quyển. Tuần ba bán nhiều hơn tuần hai $7$ quyển. Cả ba tuần bán bao nhiêu quyển?",
    answer: "Cả ba tuần bán $58$ quyển.",
    checks: [
      {
        expr: "15+18+(18+7)",
        expect: "58",
      },
    ],
    why: "Tuần ba bán $18+7=25$ quyển. Cả ba tuần: $15+18+25=58$.",
  },
  "chan-chan": {
    prompt:
      "Số liệu giả định. Hộp có $5$ thẻ ghi các số từ $1$ đến $5$. Rút một thẻ, thẻ đó ghi số bé hơn $6$ là việc gì?",
    answer: "Đó là việc chắc chắn.",
    checks: [
      {
        expr: "6-5",
        expect: "1",
      },
    ],
    why: "Số lớn nhất trên thẻ là $5$ và $6-5=1$ lớn hơn $0$. Thẻ nào cũng bé hơn $6$.",
  },
  "so-kha-nang": {
    prompt:
      "Số liệu giả định. Túi có $4$ bi đỏ, $4$ bi xanh và $2$ bi vàng. Màu nào ít có khả năng được rút nhất?",
    answer: "Bi vàng ít có khả năng nhất.",
    checks: [
      {
        expr: "4-2",
        expect: "2",
      },
    ],
    why: "Bi vàng ít hơn mỗi màu kia $4-2=2$ viên, nên rút được bi vàng khó nhất.",
  },
  "so-lon-hon": {
    prompt: "So sánh $59$ và $62$.",
    answer: "Kết quả là $59<62$.",
    why: "Hàng chục $5$ nhỏ hơn hàng chục $6$ nên $59$ nhỏ hơn $62$.",
    checks: [
      {
        expr: "59-62",
        expect: "-3",
      },
    ],
  },
  "kien-tra-dang-nhap": {
    prompt: "Điền dấu giữa $15$ và $9$.",
    answer: "Kết quả là $15>9$.",
    why: "Số có hàng chục lớn hơn là số lớn hơn, nên $15$ lớn hơn $9$.",
    checks: [
      {
        expr: "15-9",
        expect: "6",
      },
    ],
  },
  "tien-thua": {
    prompt:
      "Đưa 100 nghìn đồng mua 3 quyển vở giá 12 nghìn đồng mỗi quyển và 2 cái bút giá 7 nghìn đồng mỗi cái. Được trả lại bao nhiêu nghìn đồng?",
    answer: "Kết quả là 50 nghìn đồng.",
    why: "Tính tiền vở và tiền bút rồi trừ khỏi số tiền đưa. Ta tính được $100-3\\times 12-2\\times 7=50$.",
    checks: [
      {
        expr: "100-3*12-2*7",
        expect: "50",
      },
    ],
  },
  "chia-deu": {
    prompt:
      "Vật liệu hết 84 nghìn đồng, nhà trường hỗ trợ 24 nghìn đồng. Có 6 bạn góp đều phần còn lại. Mỗi bạn góp bao nhiêu nghìn đồng?",
    answer: "Kết quả là 10 nghìn đồng.",
    why: "Trừ phần nhà trường hỗ trợ rồi chia đều cho số bạn. Ta tính được $(84-24): 6=10$.",
    checks: [
      {
        expr: "(84-24)/6",
        expect: "10",
      },
    ],
  },
};

export default fourth;
