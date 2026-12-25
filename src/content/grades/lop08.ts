// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeBook } from "./types.ts";

export const lop08: GradeBook = {
  "grade": 8,
  "band": "thcs",
  "title": "Hằng đẳng thức, phân thức, hàm số bậc nhất, Pythagore, tứ giác và hình chóp đều.",
  "titleEn": "Algebraic identities, algebraic fractions, linear functions, Pythagoras, quadrilaterals and regular pyramids.",
  "chapters": [
    {
      "id": "dang-thuc",
      "title": "Hằng đẳng thức, phân tích đa thức và phân thức",
      "lessons": [
        {
          "id": "binh-phuong-tong",
          "title": "Bình phương của tổng và của hiệu",
          "summary": "Với mọi số $a, b$, $(a+b)^2=a^2+2ab+b^2$ và $(a-b)^2=a^2-2ab+b^2$. Hiệu hai bình phương là $a^2-b^2=(a-b)(a+b)$.",
          "examples": [
            {
              "prompt": "Tính $(10+3)^2$ và $(10-3)^2$.",
              "steps": [
                {
                  "claim": "Ta có $(10+3)^2=100+60+9=169$.",
                  "why": "Ba số hạng là bình phương số thứ nhất, hai lần tích, và bình phương số thứ hai."
                },
                {
                  "claim": "Ta có $(10-3)^2=100-60+9=49$.",
                  "why": "Bình phương của hiệu đổi dấu số hạng $2ab$. Kết quả trùng $7^2$."
                }
              ],
              "ket": "Hai giá trị lần lượt bằng $169$ và $49$.",
              "checks": [
                {
                  "expr": "(10+3)**2",
                  "expect": "169"
                },
                {
                  "expr": "(10-3)**2",
                  "expect": "49"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $(8-3)^2$.",
              "answer": "Giá trị bằng $25$.",
              "checks": [
                {
                  "expr": "(8-3)**2",
                  "expect": "25"
                }
              ],
              "why": "Khai triển $64-48+9$. Tổng này bằng bình phương của $5$."
            },
            {
              "prompt": "Tính $17^2-3^2$ bằng $(17-3)(17+3)$.",
              "answer": "Hiệu bằng $280$.",
              "checks": [
                {
                  "expr": "(17-3)*(17+3)",
                  "expect": "280"
                }
              ],
              "why": "Hiệu hai bình phương bằng tích của hiệu và tổng. Tích $14$ với $20$ bằng $280$."
            },
            {
              "prompt": "Tính $(a-b)^2$ khi $a=6$ và $b=1$.",
              "answer": "Giá trị bằng $25$.",
              "checks": [
                {
                  "expr": "6**2-2*6*1+1**2",
                  "expect": "25"
                }
              ],
              "why": "Số hạng giữa mang dấu trừ. Phép $36-12+1$ bằng $25$."
            }
          ],
          "titleEn": "Square of a sum and of a difference",
          "figure": "area-model",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hieu-binh",
          "title": "Lập phương và hiệu, tổng hai lập phương",
          "summary": "Hằng đẳng thức $(a+b)^3=a^3+3a^2b+3ab^2+b^3$ và $(a-b)^3=a^3-3a^2b+3ab^2-b^3$. Ngoài ra $a^3+b^3=(a+b)(a^2-ab+b^2)$ và $a^3-b^3=(a-b)(a^2+ab+b^2)$.",
          "examples": [
            {
              "prompt": "Tính $(2+1)^3$ và $5^3-2^3$.",
              "steps": [
                {
                  "claim": "Ta có $(2+1)^3=8+3\\cdot 4\\cdot 1+3\\cdot 2\\cdot 1+1=27$.",
                  "why": "Bốn số hạng là lập phương, ba lần bình phương thứ nhất nhân số thứ hai, ba lần số thứ nhất nhân bình phương thứ hai, và lập phương số thứ hai."
                },
                {
                  "claim": "Ta có $5^3-2^3=(5-2)(25+10+4)=117$.",
                  "why": "Hiệu hai lập phương tách thành hiệu nhân với tổng bình phương và tích."
                }
              ],
              "ket": "Lập phương của tổng bằng $27$ và hiệu hai lập phương bằng $117$.",
              "checks": [
                {
                  "expr": "(2+1)**3",
                  "expect": "27"
                },
                {
                  "expr": "(5-2)*(5**2+5*2+2**2)",
                  "expect": "117"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $(4-1)^3$.",
              "answer": "Giá trị bằng $27$.",
              "checks": [
                {
                  "expr": "(4-1)**3",
                  "expect": "27"
                }
              ],
              "why": "Khi chuyển từ lập phương của tổng sang lập phương của hiệu, các hạng tử chứa lũy thừa lẻ của số thứ hai đổi dấu. Kết quả bằng $3^3$."
            },
            {
              "prompt": "Tính $3^3+1^3$ bằng $(3+1)(9-3+1)$.",
              "answer": "Tổng hai lập phương bằng $28$.",
              "checks": [
                {
                  "expr": "(3+1)*(3**2-3*1+1**2)",
                  "expect": "28"
                }
              ],
              "why": "Tổng hai lập phương bằng tổng hai số nhân với phần còn lại sau khi lấy tổng hai bình phương trừ tích hai số."
            },
            {
              "prompt": "Tính $6^3-3^3$.",
              "answer": "Hiệu bằng $189$.",
              "checks": [
                {
                  "expr": "6**3-3**3",
                  "expect": "189"
                }
              ],
              "why": "Có thể tính $216-27$, hoặc $(6-3)(36+18+9)$. Cả hai cách cùng ra $189$."
            }
          ],
          "titleEn": "Cubes, and the sum and difference of two cubes",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "phan-tich",
          "title": "Phân tích đa thức thành nhân tử",
          "summary": "Phân tích thành nhân tử là viết đa thức thành tích các đa thức bậc nhỏ hơn. Đặt thừa số chung ra ngoài ngoặc, hoặc dùng hằng đẳng thức, rồi có thể tách tiếp.",
          "examples": [
            {
              "prompt": "Phân tích $x^2-5x+6$ và $2x^2+4x$.",
              "steps": [
                {
                  "claim": "Tam thức $x^2-5x+6$ bằng $(x-2)(x-3)$.",
                  "why": "Hai số $-2$ và $-3$ có tổng $-5$ và tích $6$. Đây là cách tách thành hai nhân tử bậc nhất."
                },
                {
                  "claim": "Đa thức $2x^2+4x$ bằng $2x(x+2)$.",
                  "why": "Thừa số chung của hai số hạng là $2x$. Trong ngoặc còn $x+2$."
                }
              ],
              "ket": "Hai phân tích là $(x-2)(x-3)$ và $2x(x+2)$.",
              "checks": [
                {
                  "expr": "factor(x**2-5*x+6)",
                  "expect": "(x-2)*(x-3)"
                },
                {
                  "expr": "factor(2*x**2+4*x)",
                  "expect": "2*x*(x+2)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Phân tích $x^2-9$.",
              "answer": "Dạng nhân tử là $(x-3)(x+3)$.",
              "checks": [
                {
                  "expr": "factor(x**2-9)",
                  "expect": "(x-3)*(x+3)"
                }
              ],
              "why": "Đây là hiệu hai bình phương. Hai nhân tử là hiệu và tổng của $x$ với $3$."
            },
            {
              "prompt": "Tính giá trị của $(x-2)(x-3)$ khi $x=4$.",
              "answer": "Giá trị bằng $2$.",
              "checks": [
                {
                  "expr": "(4-2)*(4-3)",
                  "expect": "2"
                }
              ],
              "why": "Đa thức đã tách nhân tử thì thay số vào từng nhân tử rồi nhân. Tích $2\\cdot 1$ bằng $2$."
            },
            {
              "prompt": "Đặt thừa số chung của $6x+9$. Hệ số trong ngoặc của hạng tử không chứa $x$, khi đã đặt $3$, bằng bao nhiêu?",
              "answer": "Hạng tử đó là $3$, và đa thức bằng $3(2x+3)$.",
              "checks": [
                {
                  "expr": "factor(6*x+9).subs(x,1)",
                  "expect": "15"
                }
              ],
              "why": "Thừa số chung bằng $3$. Thay $x=1$ vào đa thức gốc được $15$, trùng giá trị của dạng đã phân tích."
            }
          ],
          "titleEn": "Factorising polynomials",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "phan-thuc",
          "title": "Phân thức đại số",
          "summary": "Phân thức đại số là thương của hai đa thức, mẫu không phải đa thức không. Rút gọn được khi tử và mẫu có nhân tử chung, và giá trị làm mẫu bằng $0$ bị loại khỏi điều kiện xác định.",
          "examples": [
            {
              "prompt": "Rút gọn $\\frac{x^2-1}{x-1}$ với $x\\neq 1$.",
              "steps": [
                {
                  "claim": "Tử là $(x-1)(x+1)$.",
                  "why": "Hiệu hai bình phương tách được nhân tử $x-1$, cùng nhân tử với mẫu."
                },
                {
                  "claim": "Với $x\\neq 1$, phân thức bằng $x+1$.",
                  "why": "Chia tử và mẫu cho nhân tử chung $x-1$. Điều kiện $x\\neq 1$ giữ nguyên sau khi rút gọn."
                }
              ],
              "ket": "Phân thức rút gọn thành $x+1$ khi $x\\neq 1$.",
              "checks": [
                {
                  "expr": "simplify((x**2-1)/(x-1))",
                  "expect": "x+1"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính giá trị của phân thức đã rút gọn $x+1$ tại $x=2$.",
              "answer": "Giá trị bằng $3$.",
              "checks": [
                {
                  "expr": "(2**2-1)/(2-1)",
                  "expect": "3"
                }
              ],
              "why": "Điểm $x=2$ không làm mẫu bằng $0$. Giá trị của phân thức gốc trùng $2+1$."
            },
            {
              "prompt": "Rút gọn $\\frac{x^2-4}{x-2}$ với $x\\neq 2$.",
              "answer": "Phân thức bằng $x+2$.",
              "checks": [
                {
                  "expr": "simplify((x**2-4)/(x-2))",
                  "expect": "x+2"
                }
              ],
              "why": "Tử có nhân tử $x-2$. Sau khi chia, còn $x+2$, với điều kiện mẫu khác $0$."
            },
            {
              "prompt": "Tại $x=3$, phân thức $\\frac{x^2-4}{x-2}$ bằng bao nhiêu?",
              "answer": "Giá trị bằng $5$.",
              "checks": [
                {
                  "expr": "(3**2-4)/(3-2)",
                  "expect": "5"
                }
              ],
              "why": "Mẫu tại $x=3$ khác $0$. Thay vào dạng rút gọn $x+2$ cũng được $5$."
            }
          ],
          "titleEn": "Algebraic fractions",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Identities, factorising and algebraic fractions"
    },
    {
      "id": "pt-ham",
      "title": "Phương trình bậc nhất và hàm số bậc nhất",
      "lessons": [
        {
          "id": "pt-bac-nhat",
          "title": "Phương trình bậc nhất một ẩn",
          "summary": "Phương trình $ax+b=0$ với $a\\neq 0$ có nghiệm duy nhất $x=-\\frac{b}{a}$. Nếu $a=0$ thì không dùng công thức này.",
          "examples": [
            {
              "prompt": "Giải $3x-12=0$.",
              "steps": [
                {
                  "claim": "Hệ số của $x$ bằng $3$, khác $0$.",
                  "why": "Đây là điều kiện để phương trình bậc nhất có đúng một nghiệm."
                },
                {
                  "claim": "Nghiệm là $x=4$.",
                  "why": "Chuyển số hạng không chứa $x$ rồi chia cho hệ số của $x$. Thử lại, vế trái bằng $0$."
                }
              ],
              "ket": "Nghiệm duy nhất là $x=4$.",
              "checks": [
                {
                  "expr": "solve(3*x-12, x)[0]",
                  "expect": "4"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giải $2x+8=0$.",
              "answer": "Nghiệm là $x=-4$.",
              "checks": [
                {
                  "expr": "solve(2*x+8, x)[0]",
                  "expect": "-4"
                }
              ],
              "why": "Hệ số của $x$ khác $0$. Chia $-8$ cho $2$ được nghiệm âm."
            },
            {
              "prompt": "Giải $5x=15$.",
              "answer": "Nghiệm là $x=3$.",
              "checks": [
                {
                  "expr": "solve(5*x-15, x)[0]",
                  "expect": "3"
                }
              ],
              "why": "Chuyển về $5x-15=0$ rồi chia cho hệ số khác $0$."
            },
            {
              "prompt": "Giải $4x-8=0$.",
              "answer": "Nghiệm là $x=2$.",
              "checks": [
                {
                  "expr": "solve(4*x-8, x)[0]",
                  "expect": "2"
                }
              ],
              "why": "Nghiệm duy nhất là số đối của hạng tử tự do, chia cho hệ số của $x$."
            }
          ],
          "titleEn": "Linear equations in one unknown",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "ham-bac-nhat",
          "title": "Hàm số bậc nhất",
          "summary": "Đồ thị của hàm số $y=ax+b$ với $a\\neq 0$ là đường thẳng. Hệ số góc là $a$. Khi $x$ tăng $1$ đơn vị, độ biến thiên của $y$ bằng $a$.",
          "examples": [
            {
              "prompt": "Cho $y=2x+1$. Tính $y$ khi $x=3$, và độ tăng của $y$ khi $x$ tăng thêm $1$.",
              "steps": [
                {
                  "claim": "Thay $x=3$ được $y=2\\cdot 3+1=7$.",
                  "why": "Mỗi giá trị của $x$ cho đúng một giá trị của $y$ trên đường thẳng."
                },
                {
                  "claim": "Khi $x$ tăng $1$, $y$ tăng thêm $2$.",
                  "why": "Hệ số góc chính là $a=2$. Đây là mức thay đổi của tung độ trên mỗi đơn vị hoành độ."
                }
              ],
              "ket": "Tại $x=3$, tung độ bằng $7$, và hệ số góc bằng $2$.",
              "checks": [
                {
                  "expr": "2*3+1",
                  "expect": "7"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cho $y=-x+4$. Tính $y$ khi $x=1$.",
              "answer": "Tung độ bằng $3$.",
              "checks": [
                {
                  "expr": "-1+4",
                  "expect": "3"
                }
              ],
              "why": "Thay hoành độ vào đúng hàm đã cho. Hệ số góc âm nên đường thẳng đi xuống."
            },
            {
              "prompt": "Đồ thị của $y=3x-6$ cắt trục hoành tại điểm có hoành độ bao nhiêu?",
              "answer": "Hoành độ giao điểm bằng $2$.",
              "checks": [
                {
                  "expr": "solve(3*x-6, x)[0]",
                  "expect": "2"
                }
              ],
              "why": "Giao với trục hoành là điểm có tung độ bằng $0$. Giải phương trình bậc nhất đó."
            },
            {
              "prompt": "Hai điểm trên đồ thị $y=2x$ có hoành độ $1$ và $4$. Hiệu tung độ bằng bao nhiêu?",
              "answer": "Hiệu tung độ bằng $6$.",
              "checks": [
                {
                  "expr": "2*4-2*1",
                  "expect": "6"
                }
              ],
              "why": "Hệ số góc $2$ nhân với hiệu hoành độ $3$ cũng ra hiệu tung độ $6$."
            }
          ],
          "titleEn": "Linear functions",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-8",
          "title": "Dự đoán bằng đường thẳng",
          "titleEn": "Predicting with a line",
          "summary": "Mô hình tuyến tính dự đoán theo quy tắc y = wx + b. Tăng x một đơn vị làm dự đoán thay đổi w đơn vị.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Đổi độ dốc rồi quan sát giao điểm với trục tung.",
          "examples": [
            {
              "prompt": "Với w = 2 và b = 3, giá trị dự đoán tại x = 4 là bao nhiêu?",
              "steps": [
                {
                  "claim": "Phần phụ thuộc vào x là 2 × 4 = 8.",
                  "why": "Thay đầu vào bằng 4 rồi nhân với hệ số góc."
                },
                {
                  "claim": "Ta tính được 2 × 4+(3) = 11.",
                  "why": "Cộng hệ số tự do sau phép nhân."
                }
              ],
              "ket": "Kết quả là 11.",
              "checks": [
                {
                  "expr": "2*4+(3)",
                  "expect": "11"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Với w = 3 và b = 1, giá trị dự đoán tại x = 4 là bao nhiêu?",
              "answer": "Kết quả là 13.",
              "why": "Cộng hệ số tự do sau phép nhân. Ta tính được 3 × 4+(1) = 13.",
              "checks": [
                {
                  "expr": "3*4+(1)",
                  "expect": "13"
                }
              ],
              "stars": 1,
              "hints": [
                "Thay đầu vào bằng 4 rồi nhân với hệ số góc."
              ],
              "ask": {
                "kind": "number",
                "value": 13
              }
            },
            {
              "prompt": "Với w = 5 và b = -7, giá trị dự đoán tại x = 4 là bao nhiêu?",
              "answer": "Kết quả là 13.",
              "why": "Cộng hệ số tự do sau phép nhân. Ta tính được 5 × 4+(-7) = 13.",
              "checks": [
                {
                  "expr": "5*4+(-7)",
                  "expect": "13"
                }
              ],
              "stars": 2,
              "hints": [
                "Thay đầu vào bằng 4 rồi nhân với hệ số góc."
              ],
              "ask": {
                "kind": "number",
                "value": 13
              }
            },
            {
              "prompt": "Với w = -2 và b = 12, giá trị dự đoán tại x = 4 là bao nhiêu?",
              "answer": "Kết quả là 4.",
              "why": "Cộng hệ số tự do sau phép nhân. Ta tính được -2 × 4+(12) = 4.",
              "checks": [
                {
                  "expr": "-2*4+(12)",
                  "expect": "4"
                }
              ],
              "stars": 3,
              "hints": [
                "Thay đầu vào bằng 4 rồi nhân với hệ số góc."
              ],
              "ask": {
                "kind": "number",
                "value": 4
              }
            }
          ]
        },
        {
          "id": "hoc-may-tiep-8",
          "title": "Khi nào nơ-ron bật?",
          "titleEn": "When does a neuron activate?",
          "summary": "Hàm ReLU giữ nguyên số dương và đưa các giá trị còn lại về 0. Với đầu vào x − 1, đồ thị nằm ngang bên trái mốc 1 rồi đi lên.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Theo dõi riêng nhánh x − 1 khi kéo x qua 1. So sánh với tổng hai nhánh.",
          "examples": [
            {
              "prompt": "Tính ReLU(x − 1) khi x = -2.",
              "steps": [
                {
                  "claim": "Đầu vào của ReLU là −2 − 1 = −3.",
                  "why": "Trừ 1 trước, sau đó so sánh với 0."
                },
                {
                  "claim": "Ta tính được max(0, -2 − 1) = 0.",
                  "why": "Chọn số lớn hơn giữa 0 và hiệu vừa tính, hoặc 0 khi hai số bằng nhau."
                }
              ],
              "ket": "Kết quả là 0.",
              "checks": [
                {
                  "expr": "Max(0,-2-1)",
                  "expect": "0"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính ReLU(x − 1) khi x = 3.",
              "answer": "Kết quả là 2.",
              "why": "Chọn số lớn hơn giữa 0 và hiệu vừa tính, hoặc 0 khi hai số bằng nhau. Ta tính được max(0, 3 − 1) = 2.",
              "checks": [
                {
                  "expr": "Max(0,3-1)",
                  "expect": "2"
                }
              ],
              "stars": 1,
              "hints": [
                "Trừ 1 trước, sau đó so sánh với 0."
              ],
              "ask": {
                "kind": "number",
                "value": 2
              }
            },
            {
              "prompt": "Tính ReLU(x − 1) khi x = 1.",
              "answer": "Kết quả là 0.",
              "why": "Chọn số lớn hơn giữa 0 và hiệu vừa tính, hoặc 0 khi hai số bằng nhau. Ta tính được max(0, 1 − 1) = 0.",
              "checks": [
                {
                  "expr": "Max(0,1-1)",
                  "expect": "0"
                }
              ],
              "stars": 2,
              "hints": [
                "Trừ 1 trước, sau đó so sánh với 0."
              ],
              "ask": {
                "kind": "number",
                "value": 0
              }
            },
            {
              "prompt": "Tính ReLU(x − 1) khi x = 9.",
              "answer": "Kết quả là 8.",
              "why": "Chọn số lớn hơn giữa 0 và hiệu vừa tính, hoặc 0 khi hai số bằng nhau. Ta tính được max(0, 9 − 1) = 8.",
              "checks": [
                {
                  "expr": "Max(0,9-1)",
                  "expect": "8"
                }
              ],
              "stars": 3,
              "hints": [
                "Trừ 1 trước, sau đó so sánh với 0."
              ],
              "ask": {
                "kind": "number",
                "value": 8
              }
            }
          ]
        }
      ],
      "titleEn": "Linear equations and linear functions"
    },
    {
      "id": "tam-giac",
      "title": "Tam giác đồng dạng và định lí Pythagore",
      "lessons": [
        {
          "id": "ti-so-dong-dang",
          "title": "Tỉ số đồng dạng",
          "summary": "Hai tam giác đồng dạng có các cạnh tương ứng tỉ lệ. Nếu tỉ số đồng dạng bằng $k$ thì mỗi cạnh của tam giác này bằng $k$ lần cạnh tương ứng của tam giác kia.",
          "examples": [
            {
              "prompt": "Tam giác nhỏ đồng dạng với tam giác lớn theo tỉ số $\\frac{2}{3}$. Cạnh tương ứng của tam giác lớn dài $12$. Cạnh của tam giác nhỏ dài bao nhiêu?",
              "steps": [
                {
                  "claim": "Cạnh nhỏ bằng $\\frac{2}{3}\\cdot 12$.",
                  "why": "Tỉ số đồng dạng nhân với cạnh của tam giác lấy làm gốc so sánh."
                },
                {
                  "claim": "Kết quả bằng $8$.",
                  "why": "Rút gọn $\\frac{2}{3}$ nhân $12$ được $8$. Đơn vị đo theo đề không đổi."
                }
              ],
              "ket": "Cạnh của tam giác nhỏ dài $8$.",
              "checks": [
                {
                  "expr": "Rational(2,3)*12",
                  "expect": "8"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tỉ số đồng dạng bằng $3$. Cạnh gốc dài $5$. Cạnh tương ứng bằng bao nhiêu?",
              "answer": "Cạnh tương ứng dài $15$.",
              "checks": [
                {
                  "expr": "3*5",
                  "expect": "15"
                }
              ],
              "why": "Nhân tỉ số đồng dạng với cạnh gốc. Cạnh ảnh dài gấp ba cạnh gốc."
            },
            {
              "prompt": "Hai đoạn $4$ và $10$ có tỉ số bằng bao nhiêu?",
              "answer": "Tỉ số bằng $\\frac{2}{5}$.",
              "checks": [
                {
                  "expr": "Rational(4,10)",
                  "expect": "Rational(2,5)"
                }
              ],
              "why": "Chia độ dài đoạn nhỏ cho đoạn lớn rồi rút gọn. Ước chung của $4$ và $10$ là $2$."
            },
            {
              "prompt": "Trong tam giác $ABC$, một đường thẳng song song với $BC$ cắt $AB$ và $AC$. Trên mỗi cạnh, đoạn từ $A$ đến giao điểm dài bằng $\\frac{1}{2}$ độ dài cả cạnh. Biết $BC=18$, tính độ dài đoạn nối hai giao điểm.",
              "answer": "Đoạn đó dài $9$.",
              "checks": [
                {
                  "expr": "18*Rational(1,2)",
                  "expect": "9"
                }
              ],
              "why": "Đường thẳng song song với cạnh thứ ba nên ta áp dụng định lí Thales. Theo giả thiết, tỉ số đồng dạng là một phần hai nên đoạn chắn dài bằng nửa cạnh $BC$."
            }
          ],
          "titleEn": "Similarity ratio",
          "figure": "triangle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "pitago",
          "title": "Định lí Pythagore",
          "summary": "Trong tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông. Cạnh huyền là cạnh đối diện góc vuông. Căn lấy khi tìm độ dài là căn không âm.",
          "examples": [
            {
              "prompt": "Tam giác vuông có hai cạnh góc vuông $3$ và $4$. Tính cạnh huyền.",
              "steps": [
                {
                  "claim": "Tổng hai bình phương bằng $9+16=25$.",
                  "why": "Định lí Pythagore cộng bình phương hai cạnh góc vuông, chưa lấy căn."
                },
                {
                  "claim": "Cạnh huyền bằng $\\sqrt{25}=5$.",
                  "why": "Độ dài là căn không âm của tổng vừa tính. Bộ $3, 4, 5$ là một tam giác vuông."
                }
              ],
              "ket": "Cạnh huyền bằng $5$.",
              "checks": [
                {
                  "expr": "sqrt(3**2+4**2)",
                  "expect": "5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cạnh huyền bằng $13$, một cạnh góc vuông bằng $5$. Cạnh góc vuông còn lại bằng bao nhiêu?",
              "answer": "Cạnh còn lại bằng $12$.",
              "checks": [
                {
                  "expr": "sqrt(13**2-5**2)",
                  "expect": "12"
                }
              ],
              "why": "Từ định lí Pythagore, bình phương cạnh còn lại bằng hiệu hai bình phương. Căn không âm bằng $12$."
            },
            {
              "prompt": "Tam giác vuông cân có cạnh góc vuông $1$. Cạnh huyền bằng bao nhiêu?",
              "answer": "Cạnh huyền bằng $\\sqrt{2}$.",
              "checks": [
                {
                  "expr": "sqrt(1**2+1**2)",
                  "expect": "sqrt(2)"
                }
              ],
              "why": "Hai cạnh góc vuông bằng nhau. Tổng hai bình phương bằng $2$, căn không âm là $\\sqrt{2}$."
            },
            {
              "prompt": "Kiểm tra bộ độ dài $6, 8, 10$ có phải tam giác vuông không.",
              "answer": "Có, vì $6^2+8^2=10^2$.",
              "checks": [
                {
                  "expr": "6**2+8**2-10**2",
                  "expect": "0"
                }
              ],
              "why": "Đảo định lí Pythagore: nếu bình phương một cạnh bằng tổng bình phương hai cạnh kia thì tam giác vuông tại góc giữa hai cạnh đó."
            }
          ],
          "titleEn": "Pythagoras' theorem",
          "figure": "pythagorean",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Similar triangles and Pythagoras' theorem"
    },
    {
      "id": "tu-giac",
      "title": "Tứ giác và hình chóp đều",
      "lessons": [
        {
          "id": "binh-hanh",
          "title": "Hình bình hành và hình chữ nhật",
          "summary": "Hình bình hành có các cặp cạnh đối song song và bằng nhau. Diện tích bằng đáy nhân chiều cao tương ứng. Hình chữ nhật là hình bình hành có một góc vuông, diện tích bằng dài nhân rộng.",
          "examples": [
            {
              "prompt": "Hình bình hành có đáy $6$ và chiều cao tương ứng $4$. Tính diện tích. Hình chữ nhật dài $6$ và rộng $4$ thì diện tích bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Diện tích hình bình hành bằng $6\\cdot 4=24$.",
                  "why": "Chiều cao phải vuông góc với đường chứa đáy đã chọn. Nhân đúng cặp đáy và cao đó."
                },
                {
                  "claim": "Diện tích hình chữ nhật cùng số đo cũng bằng $24$.",
                  "why": "Hình chữ nhật dùng dài nhân rộng. Ở đây hai phép nhân cùng ra $24$."
                }
              ],
              "ket": "Cả hai diện tích đều bằng $24$.",
              "checks": [
                {
                  "expr": "6*4",
                  "expect": "24"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hình thoi có hai đường chéo $6$ và $8$. Diện tích bằng nửa tích hai đường chéo. Tính diện tích.",
              "answer": "Diện tích bằng $24$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*6*8",
                  "expect": "24"
                }
              ],
              "why": "Hình thoi là một hình bình hành đặc biệt. Công thức đường chéo lấy một nửa tích hai đường chéo."
            },
            {
              "prompt": "Hình chữ nhật dài $7$ và rộng $3$ có diện tích bằng bao nhiêu?",
              "answer": "Diện tích bằng $21$.",
              "checks": [
                {
                  "expr": "7*3",
                  "expect": "21"
                }
              ],
              "why": "Diện tích hình chữ nhật là tích chiều dài với chiều rộng."
            },
            {
              "prompt": "Hình vuông cạnh $5$ có chu vi bằng bao nhiêu?",
              "answer": "Chu vi bằng $20$.",
              "checks": [
                {
                  "expr": "4*5",
                  "expect": "20"
                }
              ],
              "why": "Hình vuông có bốn cạnh bằng nhau. Chu vi bằng bốn lần một cạnh."
            }
          ],
          "titleEn": "Parallelograms and rectangles",
          "figure": "rect",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "chop-deu",
          "title": "Hình chóp đều",
          "summary": "Hình chóp đều có đáy là đa giác đều và chân đường cao trùng với tâm của đáy. Thể tích bằng $\\frac{1}{3}$ diện tích đáy nhân chiều cao.",
          "examples": [
            {
              "prompt": "Hình chóp đều có đáy hình vuông cạnh $6$ và chiều cao $4$. Tính thể tích.",
              "steps": [
                {
                  "claim": "Diện tích đáy bằng $6\\cdot 6=36$.",
                  "why": "Đáy là hình vuông, một đa giác đều. Chân đường cao là tâm của hình vuông đó."
                },
                {
                  "claim": "Thể tích bằng $\\frac{1}{3}\\cdot 36\\cdot 4=48$.",
                  "why": "Công thức hình chóp lấy một phần ba tích diện tích đáy với chiều cao."
                }
              ],
              "ket": "Thể tích bằng $48$.",
              "checks": [
                {
                  "expr": "Rational(1,3)*6*6*4",
                  "expect": "48"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hình chóp đều đáy vuông cạnh $4$, chiều cao $3$. Thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $16$.",
              "checks": [
                {
                  "expr": "Rational(1,3)*4*4*3",
                  "expect": "16"
                }
              ],
              "why": "Diện tích đáy bằng $16$. Một phần ba của $16\\cdot 3$ bằng $16$."
            },
            {
              "prompt": "Đáy là tam giác đều có diện tích $12$, chiều cao chóp bằng $5$. Thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $20$.",
              "checks": [
                {
                  "expr": "Rational(1,3)*12*5",
                  "expect": "20"
                }
              ],
              "why": "Đáy đa giác đều. Thể tích vẫn là một phần ba tích diện tích đáy với chiều cao."
            },
            {
              "prompt": "Nếu thể tích hình chóp đều bằng $48$ và diện tích đáy bằng $36$, chiều cao bằng bao nhiêu?",
              "answer": "Chiều cao bằng $4$.",
              "checks": [
                {
                  "expr": "solve(Rational(1,3)*36*h-48, h)[0]",
                  "expect": "4"
                }
              ],
              "why": "Từ công thức thể tích, nhân $3$ rồi chia cho diện tích đáy khác $0$ để tìm chiều cao."
            }
          ],
          "titleEn": "Regular pyramids",
          "figure": "pyramid",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "chop-tu-giac-deu",
          "title": "Diện tích xung quanh hình chóp đều",
          "summary": "Mặt bên của hình chóp đều là các tam giác cân bằng nhau có chiều cao gọi là trung đoạn $d$. Diện tích xung quanh bằng nửa chu vi đáy nhân với trung đoạn.",
          "examples": [
            {
              "prompt": "Hình chóp tứ giác đều có cạnh đáy $6$ và trung đoạn $5$. Tính diện tích xung quanh.",
              "steps": [
                {
                  "claim": "Chu vi đáy hình vuông bằng $4\\cdot 6=24$.",
                  "why": "Đáy là hình vuông cạnh $6$ nên chu vi bằng bốn lần độ dài cạnh."
                },
                {
                  "claim": "Diện tích xung quanh bằng $\\frac{1}{2}\\cdot 24\\cdot 5=60$.",
                  "why": "Lấy nửa chu vi đáy nhân với trung đoạn $5$ của mặt bên."
                }
              ],
              "ket": "Diện tích xung quanh bằng $60$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*(4*6)*5",
                  "expect": "60"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hình chóp tam giác đều có cạnh đáy $4$ và trung đoạn $6$. Diện tích xung quanh bằng bao nhiêu?",
              "answer": "Diện tích xung quanh bằng $36$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*(3*4)*6",
                  "expect": "36"
                }
              ],
              "why": "Chu vi đáy tam giác đều là $3\\cdot 4=12$, lấy nửa chu vi nhân trung đoạn $6$."
            },
            {
              "prompt": "Hình chóp tứ giác đều có chu vi đáy $20$ và trung đoạn $7$. Diện tích xung quanh bằng bao nhiêu?",
              "answer": "Diện tích xung quanh bằng $70$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*20*7",
                  "expect": "70"
                }
              ],
              "why": "Nửa chu vi đáy bằng $10$, nhân trung đoạn $7$ được $70$."
            },
            {
              "prompt": "Hình chóp tứ giác đều cạnh đáy $6$ có diện tích xung quanh $48$. Trung đoạn bằng bao nhiêu?",
              "answer": "Trung đoạn bằng $4$.",
              "checks": [
                {
                  "expr": "48/(Rational(1,2)*4*6)",
                  "expect": "4"
                }
              ],
              "why": "Chia diện tích xung quanh cho nửa chu vi đáy bằng $12$ để tìm trung đoạn."
            },
            {
              "prompt": "Hình chóp tam giác đều có chu vi đáy $18$ và trung đoạn $5$. Diện tích xung quanh bằng bao nhiêu?",
              "answer": "Diện tích xung quanh bằng $45$.",
              "why": "Lấy nửa chu vi đáy nhân với trung đoạn. Ta tính được $18\\cdot 5: 2=45$.",
              "checks": [
                {
                  "expr": "18*5/2",
                  "expect": "45"
                }
              ]
            }
          ],
          "titleEn": "Lateral area of regular pyramids",
          "figure": "pyramid",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Quadrilaterals and regular pyramids"
    },
    {
      "id": "kinh-te-8",
      "title": "Toán và kinh tế trong đời sống",
      "titleEn": "Everyday maths and economics",
      "lessons": [
        {
          "id": "chi-phi-in",
          "title": "Lập phương trình chi phí",
          "titleEn": "Writing a cost equation",
          "summary": "Một đơn in có phí thiết kế cố định và tiền in theo số tờ. Gọi x là số tờ, x là số nguyên không âm.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Tổng tiền là 90 nghìn đồng, gồm phí thiết kế 30 nghìn đồng và 3 nghìn đồng mỗi tờ. Đã in bao nhiêu tờ?",
              "steps": [
                {
                  "claim": "Gọi x là số tờ, ta có $30+3x=90$.",
                  "why": "Trừ phí cố định khỏi tổng tiền sẽ còn chi phí in. Chia phần này cho đơn giá dương để tìm số tờ."
                },
                {
                  "claim": "Ta tính được $(90-30)\\div 3=20$.",
                  "why": "Trừ phí thiết kế rồi chia cho giá in mỗi tờ."
                }
              ],
              "ket": "Kết quả là 20 tờ.",
              "checks": [
                {
                  "expr": "(90-30)/3",
                  "expect": "20"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tổng tiền là 60 nghìn đồng, gồm phí thiết kế 20 nghìn đồng và 2 nghìn đồng mỗi tờ. Đã in bao nhiêu tờ?",
              "answer": "Kết quả là 20 tờ.",
              "why": "Trừ phí thiết kế rồi chia cho giá in mỗi tờ. Ta tính được $(60-20)\\div 2=20$.",
              "checks": [
                {
                  "expr": "(60-20)/2",
                  "expect": "20"
                }
              ],
              "stars": 1,
              "hints": [
                "Trừ phí thiết kế rồi chia cho giá in mỗi tờ."
              ],
              "ask": {
                "kind": "number",
                "value": 20
              }
            },
            {
              "prompt": "Tổng tiền là 145 nghìn đồng, gồm phí thiết kế 25 nghìn đồng và 4 nghìn đồng mỗi tờ. Đã in bao nhiêu tờ?",
              "answer": "Kết quả là 30 tờ.",
              "why": "Trừ phí thiết kế rồi chia cho giá in mỗi tờ. Ta tính được $(145-25)\\div 4=30$.",
              "checks": [
                {
                  "expr": "(145-25)/4",
                  "expect": "30"
                }
              ],
              "stars": 2,
              "hints": [
                "Trừ phí thiết kế rồi chia cho giá in mỗi tờ."
              ],
              "ask": {
                "kind": "number",
                "value": 30
              }
            },
            {
              "prompt": "Tổng tiền là 255 nghìn đồng, gồm phí thiết kế 45 nghìn đồng và 6 nghìn đồng mỗi tờ. Đã in bao nhiêu tờ?",
              "answer": "Kết quả là 35 tờ.",
              "why": "Trừ phí thiết kế rồi chia cho giá in mỗi tờ. Ta tính được $(255-45)\\div 6=35$.",
              "checks": [
                {
                  "expr": "(255-45)/6",
                  "expect": "35"
                }
              ],
              "stars": 3,
              "hints": [
                "Trừ phí thiết kế rồi chia cho giá in mỗi tờ."
              ],
              "ask": {
                "kind": "number",
                "value": 35
              }
            },
            {
              "prompt": "Tổng tiền là 190 nghìn đồng, gồm phí thiết kế 30 nghìn đồng và 5 nghìn đồng mỗi tờ. Đã in bao nhiêu tờ?",
              "answer": "Kết quả là 32 tờ.",
              "why": "Trừ phí thiết kế rồi chia cho giá mỗi tờ. Ta tính được $(190-30): 5=32$.",
              "checks": [
                {
                  "expr": "(190-30)/5",
                  "expect": "32"
                }
              ]
            }
          ]
        },
        {
          "id": "so-sanh-goi",
          "title": "So sánh hai gói thuê xe",
          "titleEn": "Comparing bike rentals",
          "summary": "Mỗi gói có phí ban đầu và tiền thuê theo giờ. Tìm thời gian hai gói có cùng tổng chi phí bằng cách lập phương trình.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Gói A thu trước 40 nghìn đồng và gói B thu trước 10 nghìn đồng. Mỗi giờ B thu 15 nghìn đồng còn A thu 10 nghìn đồng. Sau mấy giờ hai gói có giá bằng nhau?",
              "steps": [
                {
                  "claim": "Gọi x là số giờ, ta có $40+10x=10+15x$.",
                  "why": "Khoản chênh lệch phí ban đầu được bù dần bằng phần tiết kiệm mỗi giờ."
                },
                {
                  "claim": "Ta tính được $(40-10)\\div (15-10)=6$.",
                  "why": "Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ."
                }
              ],
              "ket": "Kết quả là 6 giờ.",
              "checks": [
                {
                  "expr": "(40-10)/(15-10)",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Gói A thu trước 30 nghìn đồng và gói B thu trước 10 nghìn đồng. Mỗi giờ B thu 12 nghìn đồng còn A thu 7 nghìn đồng. Sau mấy giờ hai gói có giá bằng nhau?",
              "answer": "Kết quả là 4 giờ.",
              "why": "Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ. Ta tính được $(30-10)\\div (12-7)=4$.",
              "checks": [
                {
                  "expr": "(30-10)/(12-7)",
                  "expect": "4"
                }
              ],
              "stars": 1,
              "hints": [
                "Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ."
              ],
              "ask": {
                "kind": "number",
                "value": 4
              }
            },
            {
              "prompt": "Gói A thu trước 55 nghìn đồng và gói B thu trước 15 nghìn đồng. Mỗi giờ B thu 18 nghìn đồng còn A thu 10 nghìn đồng. Sau mấy giờ hai gói có giá bằng nhau?",
              "answer": "Kết quả là 5 giờ.",
              "why": "Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ. Ta tính được $(55-15)\\div (18-10)=5$.",
              "checks": [
                {
                  "expr": "(55-15)/(18-10)",
                  "expect": "5"
                }
              ],
              "stars": 2,
              "hints": [
                "Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ."
              ],
              "ask": {
                "kind": "number",
                "value": 5
              }
            },
            {
              "prompt": "Gói A thu trước 78 nghìn đồng và gói B thu trước 18 nghìn đồng. Mỗi giờ B thu 25 nghìn đồng còn A thu 19 nghìn đồng. Sau mấy giờ hai gói có giá bằng nhau?",
              "answer": "Kết quả là 10 giờ.",
              "why": "Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ. Ta tính được $(78-18)\\div (25-19)=10$.",
              "checks": [
                {
                  "expr": "(78-18)/(25-19)",
                  "expect": "10"
                }
              ],
              "stars": 3,
              "hints": [
                "Chia phần phí ban đầu A cao hơn cho số tiền A tiết kiệm mỗi giờ."
              ],
              "ask": {
                "kind": "number",
                "value": 10
              }
            },
            {
              "prompt": "Gói A thu trước 40 nghìn đồng và gói B thu trước 16 nghìn đồng. Mỗi giờ B thu 14 nghìn đồng còn A thu 8 nghìn đồng. Sau mấy giờ hai gói có tổng chi phí bằng nhau?",
              "answer": "Kết quả là 4 giờ.",
              "why": "Chia chênh lệch phí ban đầu cho chênh lệch giá mỗi giờ. Ta tính được $(40-16): (14-8)=4$.",
              "checks": [
                {
                  "expr": "(40-16)/(14-8)",
                  "expect": "4"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
