import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 8, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "binh-phuong-tong": {
    prompt: "Khai triển $(2x-3y)^2$. Hệ số của $xy$ bằng bao nhiêu?",
    answer: "Hệ số bằng $-12$.",
    checks: [
      {
        expr: "-2*2*3",
        expect: "-12",
      },
    ],
    why: "Số hạng giữa là $-2\\cdot2x\\cdot3y=-12xy$, nên hệ số của $xy$ là $-12$.",
  },
  "hieu-binh": {
    prompt: "Khai triển $(x+2)^3$. Hệ số của $x$ bằng bao nhiêu?",
    answer: "Hệ số bằng $12$.",
    checks: [
      {
        expr: "3*2**2",
        expect: "12",
      },
    ],
    why: "Số hạng chứa $x$ là $3\\cdot x\\cdot2^2=12x$, nên hệ số là $12$.",
  },
  "phan-tich": {
    prompt: "An phân tích $x^2-9=(x-3)^2$. Lỗi sai nằm ở đâu?",
    answer: "Phải là $(x-3)(x+3)$, vì $x^2-9$ là hiệu hai bình phương.",
    checks: [
      {
        expr: "expand((x-3)*(x+3))",
        expect: "x**2-9",
      },
    ],
    why: "Lỗi là quên số hạng giữa: $(x-3)^2=x^2-6x+9$, còn $x^2-9=(x-3)(x+3)$.",
    ask: {
      kind: "choice",
      options: [
        "Phải là $(x-3)(x+3)$, vì $x^2-9$ là hiệu hai bình phương.",
        "Phải là $(x+3)^2$.",
        "Không có lỗi, vì $(x-3)^2$ khai triển ra $x^2-9$.",
      ],
      correct: 0,
    },
  },
  "phan-thuc": {
    prompt:
      "Hà rút gọn $\\frac{x+4}{x}=4$ bằng cách gạch $x$ ở tử và ở mẫu. Lỗi sai nằm ở đâu?",
    answer:
      "Chỉ được rút nhân tử chung của cả tử và mẫu, còn $x$ ở tử là một số hạng, không phải nhân tử.",
    checks: [
      {
        expr: "Rational(5+4,5)",
        expect: "9/5",
      },
    ],
    why: "Tại $x=5$, phân thức bằng $\\frac{9}{5}$ chứ không bằng $4$. Chỉ rút được nhân tử chung, không rút được số hạng.",
    ask: {
      kind: "choice",
      options: [
        "Phải gạch cả số $4$, được kết quả $\\frac{1}{4}$.",
        "Chỉ được rút nhân tử chung của cả tử và mẫu, còn $x$ ở tử là một số hạng, không phải nhân tử.",
        "Không có lỗi, vì $x\\neq0$ nên gạch được.",
      ],
      correct: 1,
    },
  },
  "pt-bac-nhat": {
    prompt: "Bình giải $2x+6=0$ và viết $x=3$. Lỗi sai nằm ở đâu?",
    answer: "Chuyển $6$ sang vế phải phải đổi dấu: $2x=-6$ nên $x=-3$.",
    checks: [
      {
        expr: "solve(2*x+6, x)[0]",
        expect: "-3",
      },
    ],
    why: "Khi chuyển vế phải đổi dấu, nên $2x=-6$ và $x=-3$. Thử lại: $2\\cdot(-3)+6=0$.",
    ask: {
      kind: "choice",
      options: [
        "Chuyển $6$ sang vế phải phải đổi dấu: $2x=-6$ nên $x=-3$.",
        "Phải chia cho $6$ chứ không chia cho $2$.",
        "Không có lỗi, vì $x=3$ thỏa phương trình.",
      ],
      correct: 0,
    },
  },
  "ham-bac-nhat": {
    prompt: "Đường thẳng $y=ax+3$ đi qua điểm $A(2;7)$. Tìm hệ số góc $a$.",
    answer: "Hệ số góc bằng $a=2$.",
    checks: [
      {
        expr: "solve(a*2+3-7, a)[0]",
        expect: "2",
      },
    ],
    why: "Thay $x=2$, $y=7$ vào được $2a+3=7$, nên $2a=4$ và $a=2$.",
  },
  "ti-so-dong-dang": {
    prompt:
      "Tam giác $ABC$ đồng dạng với tam giác $DEF$ với $AB=6$, $DE=9$, $BC=x$ và $EF=15$. Tìm $x$.",
    answer: "Độ dài $BC$ bằng $x=10$.",
    checks: [
      {
        expr: "solve(x/15-Rational(6,9), x)[0]",
        expect: "10",
      },
    ],
    why: "Các cạnh tương ứng tỉ lệ nên $\\frac{x}{15}=\\frac{6}{9}=\\frac{2}{3}$. Suy ra $x=15\\cdot\\frac{2}{3}=10$.",
  },
  pitago: {
    prompt:
      "Tam giác vuông có hai cạnh góc vuông là $x$ và $x+7$, cạnh huyền bằng $13$. Tìm $x$.",
    answer: "Giá trị $x$ bằng $5$.",
    checks: [
      {
        expr: "Max(*solve(x**2+(x+7)**2-13**2, x))",
        expect: "5",
      },
    ],
    why: "Theo Pythagore, $x^2+(x+7)^2=169$, rút gọn thành $x^2+7x-60=0$, tức $(x-5)(x+12)=0$. Vì $x>0$ nên $x=5$.",
  },
  "binh-hanh": {
    prompt:
      "Hình thoi có diện tích $96$ và một đường chéo bằng $12$. Tính độ dài cạnh hình thoi.",
    answer: "Cạnh hình thoi bằng $10$.",
    checks: [
      {
        expr: "sqrt((12/2)**2+(2*96/12/2)**2)",
        expect: "10",
      },
    ],
    why: "Đường chéo kia dài $2\\cdot96:12=16$. Hai đường chéo vuông góc tại trung điểm nên cạnh là $\\sqrt{6^2+8^2}=10$.",
  },
  "chop-deu": {
    prompt:
      "Hình chóp tứ giác đều có chiều cao bằng cạnh đáy $a$ và thể tích bằng $72$. Tìm $a$.",
    answer: "Cạnh đáy bằng $a=6$.",
    checks: [
      {
        expr: "(3*72)**Rational(1,3)",
        expect: "6",
      },
    ],
    why: "Thể tích là $\\frac{1}{3}a^2\\cdot a=\\frac{a^3}{3}=72$, nên $a^3=216$ và $a=6$.",
  },
  "chop-tu-giac-deu": {
    prompt:
      "Hình chóp tứ giác đều có chu vi đáy $18$ và trung đoạn $5$. Diện tích xung quanh bằng bao nhiêu?",
    answer: "Diện tích xung quanh bằng $45$.",
    why: "Lấy nửa chu vi đáy nhân với trung đoạn. Ta tính được $18\\cdot 5: 2=45$.",
    checks: [
      {
        expr: "18*5/2",
        expect: "45",
      },
    ],
  },
  "chi-phi-in": {
    prompt:
      "Tổng tiền là 190 nghìn đồng, gồm phí thiết kế 30 nghìn đồng và 5 nghìn đồng mỗi tờ. Đã in bao nhiêu tờ?",
    answer: "Kết quả là 32 tờ.",
    why: "Trừ phí thiết kế rồi chia cho giá mỗi tờ. Ta tính được $(190-30): 5=32$.",
    checks: [
      {
        expr: "(190-30)/5",
        expect: "32",
      },
    ],
  },
  "so-sanh-goi": {
    prompt:
      "Gói A thu trước 40 nghìn đồng và gói B thu trước 16 nghìn đồng. Mỗi giờ B thu 14 nghìn đồng còn A thu 8 nghìn đồng. Sau mấy giờ hai gói có tổng chi phí bằng nhau?",
    answer: "Kết quả là 4 giờ.",
    why: "Chia chênh lệch phí ban đầu cho chênh lệch giá mỗi giờ. Ta tính được $(40-16): (14-8)=4$.",
    checks: [
      {
        expr: "(40-16)/(14-8)",
        expect: "4",
      },
    ],
  },
};

export default fourth;
