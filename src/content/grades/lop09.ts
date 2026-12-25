// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeBook } from "./types.ts";

export const lop09: GradeBook = {
  "grade": 9,
  "band": "thcs",
  "title": "Căn bậc hai, hàm số bậc hai, bất phương trình, đường tròn và tần số tương đối.",
  "titleEn": "Square roots, quadratic functions, inequalities, circles and relative frequency.",
  "chapters": [
    {
      "id": "can",
      "title": "Căn bậc hai",
      "lessons": [
        {
          "id": "rut-gon-can",
          "title": "Đưa thừa số ra ngoài căn",
          "summary": "Với $b\\ge 0$, $\\sqrt{a^2 b}=|a|\\sqrt{b}$. Căn số học không âm, nên thừa số đưa ra ngoài căn là trị tuyệt đối của $a$, không phải chính $a$ khi $a$ âm.",
          "examples": [
            {
              "prompt": "Rút gọn $\\sqrt{12}$.",
              "steps": [
                {
                  "claim": "Viết $12=2^2\\cdot 3$.",
                  "why": "Số $4$ là số chính phương, và $3$ không phải số chính phương. Tách $12$ thành tích của hai số này."
                },
                {
                  "claim": "Vậy $\\sqrt{12}=|2|\\sqrt{3}=2\\sqrt{3}$.",
                  "why": "Công thức đưa thừa số ra ngoài căn dùng trị tuyệt đối. Ở đây $|2|=2$."
                }
              ],
              "ket": "Dạng rút gọn là $2\\sqrt{3}$.",
              "checks": [
                {
                  "expr": "sqrt(12)",
                  "expect": "2*sqrt(3)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Rút gọn $\\sqrt{50}$.",
              "answer": "Dạng rút gọn là $5\\sqrt{2}$.",
              "checks": [
                {
                  "expr": "sqrt(50)",
                  "expect": "5*sqrt(2)"
                }
              ],
              "why": "Tách $50=25\\cdot 2$. Căn của $25$ bằng $5$ và được đưa ra ngoài căn."
            },
            {
              "prompt": "Tính $\\sqrt{9}+\\sqrt{16}$.",
              "answer": "Tổng bằng $7$.",
              "checks": [
                {
                  "expr": "sqrt(9)+sqrt(16)",
                  "expect": "7"
                }
              ],
              "why": "Mỗi căn của số chính phương là một số nguyên không âm. Cộng $3$ với $4$."
            },
            {
              "prompt": "Rút gọn $\\sqrt{(-3)^2\\cdot 2}$.",
              "answer": "Dạng rút gọn là $3\\sqrt{2}$.",
              "checks": [
                {
                  "expr": "sqrt((-3)**2*2)",
                  "expect": "Abs(-3)*sqrt(2)"
                }
              ],
              "why": "Vì $-3$ âm, thừa số đưa ra ngoài căn là $|-3|=3$, không phải $-3$."
            }
          ],
          "titleEn": "Taking a factor out of a square root",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "nhan-can",
          "title": "Nhân hai căn bậc hai",
          "summary": "Với $a\\ge 0$ và $b\\ge 0$, $\\sqrt{a}\\cdot\\sqrt{b}=\\sqrt{ab}$. Điều kiện không âm giữ cho cả hai căn số học.",
          "examples": [
            {
              "prompt": "Tính $\\sqrt{3}\\cdot\\sqrt{12}$.",
              "steps": [
                {
                  "claim": "Tích hai căn bằng $\\sqrt{3\\cdot 12}=\\sqrt{36}$.",
                  "why": "Nhân các số trong căn khi cả hai đều không âm."
                },
                {
                  "claim": "Căn số học của $36$ bằng $6$.",
                  "why": "Số $36$ là số chính phương. Căn lấy giá trị không âm."
                }
              ],
              "ket": "Tích bằng $6$.",
              "checks": [
                {
                  "expr": "sqrt(3)*sqrt(12)",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $\\sqrt{8}\\cdot\\sqrt{2}$.",
              "answer": "Tích bằng $4$.",
              "checks": [
                {
                  "expr": "sqrt(8)*sqrt(2)",
                  "expect": "4"
                }
              ],
              "why": "Tích trong căn bằng $16$. Căn số học của $16$ bằng $4$."
            },
            {
              "prompt": "Tính $\\sqrt{5}\\cdot\\sqrt{5}$.",
              "answer": "Tích bằng $5$.",
              "checks": [
                {
                  "expr": "sqrt(5)*sqrt(5)",
                  "expect": "5"
                }
              ],
              "why": "Tích hai căn cùng một số không âm bằng chính số đó."
            },
            {
              "prompt": "Rút gọn $\\sqrt{18}\\cdot\\sqrt{2}$.",
              "answer": "Tích bằng $6$.",
              "checks": [
                {
                  "expr": "sqrt(18)*sqrt(2)",
                  "expect": "6"
                }
              ],
              "why": "Tích trong căn bằng $36$. Căn số học bằng $6$."
            }
          ],
          "titleEn": "Multiplying two square roots",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Square roots"
    },
    {
      "id": "ham-b2",
      "title": "Hàm số $y=ax^2$",
      "lessons": [
        {
          "id": "y-ax2",
          "title": "Hàm số $y=ax^2$",
          "summary": "Hàm số $y=ax^2$ với $a\\neq 0$ có đồ thị là một parabol đỉnh $O$. Nếu $a>0$ thì giá trị nhỏ nhất bằng $0$ tại $x=0$. Nếu $a<0$ thì giá trị lớn nhất bằng $0$ tại $x=0$.",
          "examples": [
            {
              "prompt": "Cho $y=x^2$ và $y=-2x^2$. Tính giá trị tại $x=3$ của hàm thứ nhất, và cho biết hàm thứ hai đạt giá trị lớn nhất bằng bao nhiêu.",
              "steps": [
                {
                  "claim": "Tại $x=3$, $y=3^2=9$.",
                  "why": "Hệ số $a=1>0$. Parabol nằm phía trên trục hoành và có giá trị nhỏ nhất $0$ tại đỉnh."
                },
                {
                  "claim": "Hàm $y=-2x^2$ có $a<0$, nên giá trị lớn nhất bằng $0$ tại $x=0$.",
                  "why": "Mọi giá trị khác của $-2x^2$ đều âm. Đỉnh vẫn là gốc tọa độ."
                }
              ],
              "ket": "Giá trị $x^2$ tại $x=3$ bằng $9$. Giá trị lớn nhất của $-2x^2$ bằng $0$.",
              "checks": [
                {
                  "expr": "3**2",
                  "expect": "9"
                },
                {
                  "expr": "(-2)*0**2",
                  "expect": "0"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $y=2x^2$ tại $x=4$.",
              "answer": "Tung độ bằng $32$.",
              "checks": [
                {
                  "expr": "2*4**2",
                  "expect": "32"
                }
              ],
              "why": "Bình phương hoành độ trước, rồi nhân hệ số $2$. Hệ số dương nên tung độ không âm."
            },
            {
              "prompt": "Tính $y=-x^2$ tại $x=5$.",
              "answer": "Tung độ bằng $-25$.",
              "checks": [
                {
                  "expr": "-(5**2)",
                  "expect": "-25"
                }
              ],
              "why": "Hệ số âm nên tung độ âm khi $x$ khác $0$. Bình phương $5$ bằng $25$."
            },
            {
              "prompt": "Đỉnh của parabol $y=ax^2$ có tọa độ nào?",
              "answer": "Đỉnh là gốc $O(0;0)$.",
              "checks": [
                {
                  "expr": "0*0**2",
                  "expect": "0"
                }
              ],
              "why": "Công thức $y=ax^2$ không có hạng tử bậc nhất, nên trục đối xứng là trục tung và đỉnh nằm tại gốc."
            }
          ],
          "titleEn": "The function $y=ax^2$",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": "quadratic"
        },
        {
          "id": "doi-xung",
          "title": "Tính đối xứng của đồ thị $y=ax^2$",
          "summary": "Đồ thị $y=ax^2$ nhận trục tung làm trục đối xứng, vì $a(-x)^2=ax^2$. Hai điểm có hoành độ đối nhau thì có cùng tung độ.",
          "examples": [
            {
              "prompt": "Cho $y=3x^2$. So sánh tung độ tại $x=2$ và tại $x=-2$.",
              "steps": [
                {
                  "claim": "Tại $x=2$, tung độ bằng $3\\cdot 4=12$.",
                  "why": "Bình phương của $2$ bằng $4$, rồi nhân hệ số $3$."
                },
                {
                  "claim": "Tại $x=-2$, bình phương vẫn bằng $4$, nên tung độ cũng bằng $12$.",
                  "why": "Bình phương của số đối bằng bình phương của chính số đó. Đây là lí do đồ thị đối xứng qua trục tung."
                }
              ],
              "ket": "Hai tung độ cùng bằng $12$.",
              "checks": [
                {
                  "expr": "3*2**2",
                  "expect": "12"
                },
                {
                  "expr": "3*((-2)**2)",
                  "expect": "12"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cho $y=x^2$. Hiệu tung độ tại $x=4$ và tại $x=-4$ bằng bao nhiêu?",
              "answer": "Hiệu bằng $0$.",
              "checks": [
                {
                  "expr": "4**2-(-4)**2",
                  "expect": "0"
                }
              ],
              "why": "Hai hoành độ đối nhau cho cùng một bình phương. Hiệu hai tung độ bằng $0$."
            },
            {
              "prompt": "Tính $y=\\frac{1}{2}x^2$ tại $x=6$.",
              "answer": "Tung độ bằng $18$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*6**2",
                  "expect": "18"
                }
              ],
              "why": "Bình phương $6$ bằng $36$. Một nửa của $36$ bằng $18$."
            },
            {
              "prompt": "Hệ số $a$ của $y=-3x^2$ cho giá trị lớn nhất hay nhỏ nhất tại đỉnh?",
              "answer": "Cho giá trị lớn nhất, và giá trị đó bằng $0$.",
              "checks": [
                {
                  "expr": "(-3)*0**2",
                  "expect": "0"
                }
              ],
              "why": "Hệ số âm làm parabol quay bề lõm xuống. Đỉnh là điểm cao nhất.",
              "ask": {
                "kind": "choice",
                "options": [
                  "Giá trị lớn nhất.",
                  "Giá trị nhỏ nhất."
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Symmetry of the graph of $y=ax^2$",
          "figure": "symmetry",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": "quadratic"
        },
        {
          "id": "hoc-may-9",
          "title": "Bình phương sai số",
          "titleEn": "Squared error",
          "summary": "Bình phương phần dư khiến hai sai số trái dấu không triệt tiêu nhau. Sai lệch gấp đôi tạo mức phạt gấp bốn.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Tìm độ dốc cho sai số bình phương trung bình nhỏ nhất trên thanh trượt.",
          "examples": [
            {
              "prompt": "Với giá trị thật 5 và dự đoán 8, bình phương sai số bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Phần dư là 5 − 8 = −3.",
                  "why": "Tính hiệu giữa giá trị thật và dự đoán."
                },
                {
                  "claim": "Ta tính được (5-8)² = 9.",
                  "why": "Bình phương toàn bộ hiệu vừa tính."
                }
              ],
              "ket": "Kết quả là 9.",
              "checks": [
                {
                  "expr": "(5-8)**2",
                  "expect": "9"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Với giá trị thật 7 và dự đoán 5, bình phương sai số bằng bao nhiêu?",
              "answer": "Kết quả là 4.",
              "why": "Bình phương toàn bộ hiệu vừa tính. Ta tính được (7-5)² = 4.",
              "checks": [
                {
                  "expr": "(7-5)**2",
                  "expect": "4"
                }
              ],
              "stars": 1,
              "hints": [
                "Tính hiệu giữa giá trị thật và dự đoán."
              ],
              "ask": {
                "kind": "number",
                "value": 4
              }
            },
            {
              "prompt": "Với giá trị thật 2 và dự đoán 10, bình phương sai số bằng bao nhiêu?",
              "answer": "Kết quả là 64.",
              "why": "Bình phương toàn bộ hiệu vừa tính. Ta tính được (2-10)² = 64.",
              "checks": [
                {
                  "expr": "(2-10)**2",
                  "expect": "64"
                }
              ],
              "stars": 2,
              "hints": [
                "Tính hiệu giữa giá trị thật và dự đoán."
              ],
              "ask": {
                "kind": "number",
                "value": 64
              }
            },
            {
              "prompt": "Với giá trị thật -3 và dự đoán 6, bình phương sai số bằng bao nhiêu?",
              "answer": "Kết quả là 81.",
              "why": "Bình phương toàn bộ hiệu vừa tính. Ta tính được (-3-6)² = 81.",
              "checks": [
                {
                  "expr": "(-3-6)**2",
                  "expect": "81"
                }
              ],
              "stars": 3,
              "hints": [
                "Tính hiệu giữa giá trị thật và dự đoán."
              ],
              "ask": {
                "kind": "number",
                "value": 81
              }
            }
          ]
        },
        {
          "id": "hoc-may-tiep-9",
          "title": "Hai sai số có triệt tiêu nhau?",
          "titleEn": "Do opposite errors cancel?",
          "summary": "MSE là trung bình các bình phương phần dư. Bình phương khiến hai sai số trái dấu không thể bù trừ nhau.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Thay đổi độ dốc và quan sát MSE khi đường thẳng đi qua giữa các điểm.",
          "examples": [
            {
              "prompt": "Hai phần dư là -3 và 3. Tính MSE của hai dự đoán.",
              "steps": [
                {
                  "claim": "Hai bình phương đều bằng 9 dù phần dư có tổng bằng 0.",
                  "why": "Bình phương từng số trước khi cộng."
                },
                {
                  "claim": "Ta tính được ((-3)²+(3)²) ÷ 2 = 9.",
                  "why": "Có hai dự đoán nên chia tổng bình phương cho 2."
                }
              ],
              "ket": "Kết quả là 9.",
              "checks": [
                {
                  "expr": "((-3)**2+(3)**2)/2",
                  "expect": "9"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai phần dư là 0 và 4. Tính MSE của hai dự đoán.",
              "answer": "Kết quả là 8.",
              "why": "Có hai dự đoán nên chia tổng bình phương cho 2. Ta tính được ((0)²+(4)²) ÷ 2 = 8.",
              "checks": [
                {
                  "expr": "((0)**2+(4)**2)/2",
                  "expect": "8"
                }
              ],
              "stars": 1,
              "hints": [
                "Bình phương từng số trước khi cộng."
              ],
              "ask": {
                "kind": "number",
                "value": 8
              }
            },
            {
              "prompt": "Hai phần dư là -1 và 5. Tính MSE của hai dự đoán.",
              "answer": "Kết quả là 13.",
              "why": "Có hai dự đoán nên chia tổng bình phương cho 2. Ta tính được ((-1)²+(5)²) ÷ 2 = 13.",
              "checks": [
                {
                  "expr": "((-1)**2+(5)**2)/2",
                  "expect": "13"
                }
              ],
              "stars": 2,
              "hints": [
                "Bình phương từng số trước khi cộng."
              ],
              "ask": {
                "kind": "number",
                "value": 13
              }
            },
            {
              "prompt": "Hai phần dư là -6 và -2. Tính MSE của hai dự đoán.",
              "answer": "Kết quả là 20.",
              "why": "Có hai dự đoán nên chia tổng bình phương cho 2. Ta tính được ((-6)²+(-2)²) ÷ 2 = 20.",
              "checks": [
                {
                  "expr": "((-6)**2+(-2)**2)/2",
                  "expect": "20"
                }
              ],
              "stars": 3,
              "hints": [
                "Bình phương từng số trước khi cộng."
              ],
              "ask": {
                "kind": "number",
                "value": 20
              }
            }
          ]
        }
      ],
      "titleEn": "The function $y=ax^2$"
    },
    {
      "id": "he-pt",
      "title": "Hệ phương trình bậc nhất hai ẩn",
      "lessons": [
        {
          "id": "he-hai-an",
          "title": "Giải hệ bằng cộng đại số",
          "summary": "Cộng hoặc trừ từng vế để khử một ẩn khi các hệ số của ẩn đó đối nhau hoặc bằng nhau. Sau khi có một ẩn, thế lại để tìm ẩn còn lại, rồi thử cả hai phương trình.",
          "examples": [
            {
              "prompt": "Giải hệ $x+y=5$ và $x-y=1$.",
              "steps": [
                {
                  "claim": "Cộng từng vế được $2x=6$, nên $x=3$.",
                  "why": "Hệ số của $y$ là $1$ và $-1$, cộng lại thì $y$ bị khử."
                },
                {
                  "claim": "Thế vào $x+y=5$ được $y=2$.",
                  "why": "Thử phương trình thứ hai: $3-2=1$, đúng. Cặp $(3;2)$ thỏa cả hệ."
                }
              ],
              "ket": "Nghiệm là $x=3$ và $y=2$.",
              "checks": [
                {
                  "expr": "solve([x+y-5, x-y-1],[x,y])[x]",
                  "expect": "3"
                },
                {
                  "expr": "solve([x+y-5, x-y-1],[x,y])[y]",
                  "expect": "2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giải $x+y=10$ và $x-y=4$.",
              "answer": "Nghiệm là $x=7$ và $y=3$.",
              "checks": [
                {
                  "expr": "solve([x+y-10, x-y-4],[x,y])[x]",
                  "expect": "7"
                }
              ],
              "why": "Cộng hai phương trình để khử $y$. Nghiệm $x=7$ được thế lại để tìm $y=3$."
            },
            {
              "prompt": "Từ $2x=8$, tìm $x$.",
              "answer": "Nghiệm là $x=4$.",
              "checks": [
                {
                  "expr": "solve(2*x-8, x)[0]",
                  "expect": "4"
                }
              ],
              "why": "Hệ số của $x$ khác $0$. Chia cả hai vế cho $2$."
            },
            {
              "prompt": "Cặp $x=1$, $y=1$ có thỏa $x+2y=3$ không?",
              "answer": "Có, vì vế trái bằng $3$.",
              "checks": [
                {
                  "expr": "1+2*1",
                  "expect": "3"
                }
              ],
              "why": "Thay cả hai ẩn vào cùng một phương trình. Vế trái khớp vế phải."
            }
          ],
          "titleEn": "Solving systems by elimination",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "he-the",
          "title": "Giải hệ bằng thế",
          "summary": "Từ một phương trình, rút một ẩn theo ẩn kia rồi thế vào phương trình còn lại. Nghiệm của phương trình một ẩn được thay trở lại để tìm ẩn đã rút.",
          "examples": [
            {
              "prompt": "Giải hệ $y=2x$ và $x+y=9$.",
              "steps": [
                {
                  "claim": "Thế $y=2x$ vào phương trình thứ hai được $x+2x=9$.",
                  "why": "Phương trình thứ nhất đã cho $y$ theo $x$. Thế là thay đúng biểu thức đó."
                },
                {
                  "claim": "Suy ra $3x=9$, nên $x=3$ và $y=6$.",
                  "why": "Chia cho hệ số khác $0$. Thay lại $y=2\\cdot 3$ được $6$, và $3+6=9$."
                }
              ],
              "ket": "Nghiệm là $x=3$ và $y=6$.",
              "checks": [
                {
                  "expr": "solve([y-2*x, x+y-9],[x,y])[x]",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giải $y=x+1$ và $x+y=7$.",
              "answer": "Nghiệm là $x=3$ và $y=4$.",
              "checks": [
                {
                  "expr": "solve([y-x-1, x+y-7],[x,y])[y]",
                  "expect": "4"
                }
              ],
              "why": "Thế $y$ vào phương trình tổng. Nghiệm thỏa cả hai phương trình của hệ."
            },
            {
              "prompt": "Từ $y=3x$ và $y=12$, tìm $x$.",
              "answer": "Nghiệm là $x=4$.",
              "checks": [
                {
                  "expr": "solve(3*x-12, x)[0]",
                  "expect": "4"
                }
              ],
              "why": "Hai biểu thức của $y$ bằng nhau. Chia $12$ cho hệ số $3$."
            },
            {
              "prompt": "Cặp $x=2$, $y=5$ có thỏa $y=2x+1$ không?",
              "answer": "Có, vì vế phải bằng $5$.",
              "checks": [
                {
                  "expr": "2*2+1",
                  "expect": "5"
                }
              ],
              "why": "Thay hoành độ vào biểu thức. Kết quả trùng tung độ đã cho."
            }
          ],
          "titleEn": "Solving systems by substitution",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Systems of two linear equations in two unknowns"
    },
    {
      "id": "pt-b2",
      "title": "Phương trình bậc hai",
      "lessons": [
        {
          "id": "delta",
          "title": "Biệt thức và ba trường hợp nghiệm",
          "summary": "Với $a\\neq 0$, biệt thức $\\Delta=b^2-4ac$. Nếu $\\Delta>0$ thì có hai nghiệm phân biệt $x=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}$. Nếu $\\Delta=0$ thì có nghiệm kép $x=-\\frac{b}{2a}$. Nếu $\\Delta<0$ thì phương trình vô nghiệm trong tập số thực. Nếu $a=0$ thì công thức này không dùng được.",
          "examples": [
            {
              "prompt": "Xét $x^2-2x+1=0$ và $x^2+1=0$.",
              "steps": [
                {
                  "claim": "Với $x^2-2x+1$, ta có $\\Delta=4-4=0$, nên nghiệm kép $x=1$.",
                  "why": "Biệt thức bằng $0$ là điều kiện của nghiệm kép. Công thức còn một giá trị $x=-\\frac{b}{2a}$."
                },
                {
                  "claim": "Với $x^2+1$, ta có $\\Delta=-4<0$, nên vô nghiệm thực.",
                  "why": "Biệt thức âm thì căn của biệt thức không là số thực. Tập nghiệm thực là tập rỗng."
                }
              ],
              "ket": "Phương trình thứ nhất có nghiệm kép $x=1$. Phương trình thứ hai vô nghiệm thực vì $\\Delta<0$.",
              "checks": [
                {
                  "expr": "(-2)**2-4*1*1",
                  "expect": "0"
                },
                {
                  "expr": "solve(x**2-2*x+1, x)[0]",
                  "expect": "1"
                },
                {
                  "expr": "solveset(x**2+1, x, S.Reals)",
                  "expect": "EmptySet"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giải $x^2-3x+2=0$.",
              "answer": "Vì $\\Delta=1>0$, hai nghiệm là $x=1$ và $x=2$.",
              "checks": [
                {
                  "expr": "solve(x**2-3*x+2, x)[0]",
                  "expect": "1"
                },
                {
                  "expr": "solve(x**2-3*x+2, x)[1]",
                  "expect": "2"
                }
              ],
              "why": "Biệt thức dương cho hai nghiệm thực phân biệt. Công thức nghiệm dùng được vì hệ số bậc hai khác $0$."
            },
            {
              "prompt": "Tính $\\Delta$ của $x^2+x+1=0$.",
              "answer": "Biệt thức bằng $-3$, nên $\\Delta<0$ và phương trình vô nghiệm thực.",
              "checks": [
                {
                  "expr": "1**2-4*1*1",
                  "expect": "-3"
                }
              ],
              "why": "Bình phương hệ số bậc nhất trừ bốn lần tích hai hệ số còn lại. Kết quả âm nên không có nghiệm thực."
            },
            {
              "prompt": "Phương trình $0\\cdot x^2+2x-6=0$ có nghiệm nào?",
              "answer": "Vì hệ số bậc hai bằng $0$, đây là phương trình bậc nhất và nghiệm là $x=3$.",
              "checks": [
                {
                  "expr": "solve(2*x-6, x)[0]",
                  "expect": "3"
                }
              ],
              "why": "Công thức biệt thức không dùng khi $a=0$. Phương trình còn lại là bậc nhất một ẩn."
            }
          ],
          "titleEn": "The discriminant and the three cases for roots",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": "quadratic-general"
        },
        {
          "id": "viete",
          "title": "Định lí Vi-ét",
          "summary": "Nếu $x^2+bx+c=0$ có hai nghiệm thì tổng hai nghiệm bằng $-b$ và tích hai nghiệm bằng $c$. Với phương trình $ax^2+bx+c=0$, $a\\neq 0$, tổng bằng $-\\frac{b}{a}$ và tích bằng $\\frac{c}{a}$, khi các nghiệm tồn tại.",
          "examples": [
            {
              "prompt": "Phương trình $x^2-5x+6=0$ có hai nghiệm. Tính tổng và tích hai nghiệm theo định lí Vi-ét, rồi đối chiếu.",
              "steps": [
                {
                  "claim": "Tổng bằng $5$ và tích bằng $6$.",
                  "why": "Hệ số bậc hai bằng $1$. Tổng là số đối của hệ số bậc nhất, tích là hạng tử tự do."
                },
                {
                  "claim": "Hai nghiệm $2$ và $3$ có tổng $5$ và tích $6$.",
                  "why": "Đối chiếu với nghiệm tìm được. Định lí Vi-ét khớp cả tổng lẫn tích."
                }
              ],
              "ket": "Tổng hai nghiệm bằng $5$ và tích hai nghiệm bằng $6$.",
              "checks": [
                {
                  "expr": "solve(x**2-5*x+6, x)[0]+solve(x**2-5*x+6, x)[1]",
                  "expect": "5"
                },
                {
                  "expr": "solve(x**2-5*x+6, x)[0]*solve(x**2-5*x+6, x)[1]",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Phương trình $x^2+3x-4=0$ có tổng hai nghiệm bằng bao nhiêu?",
              "answer": "Tổng bằng $-3$.",
              "checks": [
                {
                  "expr": "solve(x**2+3*x-4, x)[0]+solve(x**2+3*x-4, x)[1]",
                  "expect": "-3"
                }
              ],
              "why": "Định lí Vi-ét lấy số đối của hệ số bậc nhất khi hệ số bậc hai bằng $1$."
            },
            {
              "prompt": "Cùng phương trình đó, tích hai nghiệm bằng bao nhiêu?",
              "answer": "Tích bằng $-4$.",
              "checks": [
                {
                  "expr": "solve(x**2+3*x-4, x)[0]*solve(x**2+3*x-4, x)[1]",
                  "expect": "-4"
                }
              ],
              "why": "Tích hai nghiệm bằng hạng tử tự do khi hệ số của $x^2$ bằng $1$."
            },
            {
              "prompt": "Phương trình $2x^2-8x+6=0$ có tổng hai nghiệm bằng bao nhiêu?",
              "answer": "Tổng bằng $4$.",
              "checks": [
                {
                  "expr": "-(-8)/2",
                  "expect": "4"
                }
              ],
              "why": "Tổng bằng trừ hệ số bậc nhất, chia cho hệ số bậc hai. Mẫu $2$ khác $0$."
            }
          ],
          "titleEn": "Vieta's theorem",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": "quadratic-general"
        }
      ],
      "titleEn": "Quadratic equations"
    },
    {
      "id": "bpt",
      "title": "Bất phương trình bậc nhất một ẩn",
      "lessons": [
        {
          "id": "bpt-mot-an",
          "title": "Bất phương trình bậc nhất một ẩn",
          "summary": "Với $a>0$, bất phương trình $ax+b>0$ tương đương $x>-\\frac{b}{a}$. Bất phương trình chặt, dấu lớn hơn, nên nghiệm làm vế trái bằng $0$ không thuộc tập nghiệm. Dạng một ẩn này học trước các bất phương trình hai ẩn của lớp 10.",
          "examples": [
            {
              "prompt": "Giải bất phương trình $2x-6>0$.",
              "steps": [
                {
                  "claim": "Hệ số của $x$ bằng $2>0$, nên giữ chiều khi chia.",
                  "why": "Chia cho số dương không đảo chiều bất phương trình."
                },
                {
                  "claim": "Ta được $x>3$. Bất phương trình chặt, dấu lớn hơn, nên $x=3$ không thuộc tập nghiệm.",
                  "why": "Tại $x=3$, vế trái bằng $0$, không thỏa dấu lớn hơn."
                }
              ],
              "ket": "Tập nghiệm là $(3;+\\infty)$.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(2*x-6>0, x, relational=False)",
                  "expect": "Interval.open(3, oo)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giải bất phương trình $3x+6\\le 0$.",
              "answer": "Tập nghiệm là $(-\\infty;-2]$.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(3*x+6<=0, x, relational=False)",
                  "expect": "Interval(-oo, -2)"
                }
              ],
              "why": "Hệ số của $x$ dương nên giữ chiều. Dấu nhỏ hơn hoặc bằng nhận cả điểm làm vế trái bằng $0$."
            },
            {
              "prompt": "Giải bất phương trình $x-1\\ge 0$.",
              "answer": "Tập nghiệm là $[1;+\\infty)$.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(x-1>=0, x, relational=False)",
                  "expect": "Interval(1, oo)"
                }
              ],
              "why": "Nghiệm biên $x=1$ làm vế trái bằng $0$ và được nhận vì bất phương trình không chặt."
            },
            {
              "prompt": "Số $x=3$ có thuộc tập nghiệm của bất phương trình $2x-6>0$ không?",
              "answer": "Không thuộc. Bất phương trình chặt, dấu lớn hơn, nên $x=3$ không thuộc tập nghiệm.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(2*x-6>0, x, relational=False)",
                  "expect": "Interval.open(3, oo)"
                }
              ],
              "why": "Điểm biên của một bất phương trình chặt bị loại. Tập nghiệm là khoảng mở."
            }
          ],
          "titleEn": "Solving linear inequalities in one unknown",
          "figure": "number-line",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "bpt-am",
          "title": "Chia cho số âm thì đổi chiều",
          "summary": "Khi nhân hoặc chia cả hai vế của một bất phương trình cho một số âm, chiều của bất phương trình đổi ngược. Chia cho số dương thì giữ chiều.",
          "examples": [
            {
              "prompt": "Giải bất phương trình $-x<4$.",
              "steps": [
                {
                  "claim": "Nhân cả hai vế với $-1$ và đổi chiều, được $x>-4$.",
                  "why": "Thừa số $-1$ âm, nên dấu nhỏ hơn đổi thành dấu lớn hơn."
                },
                {
                  "claim": "Tập nghiệm là $(-4;+\\infty)$.",
                  "why": "Bất phương trình chặt nên $-4$ không thuộc tập nghiệm. Mọi số lớn hơn $-4$ đều thỏa."
                }
              ],
              "ket": "Tập nghiệm là $(-4;+\\infty)$.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(-x-4<0, x, relational=False)",
                  "expect": "Interval.open(-4, oo)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giải bất phương trình $-2x\\ge 6$.",
              "answer": "Tập nghiệm là $(-\\infty;-3]$.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(-2*x-6>=0, x, relational=False)",
                  "expect": "Interval(-oo, -3)"
                }
              ],
              "why": "Chia cho $-2$ thì đổi chiều. Dấu lớn hơn hoặc bằng đổi thành nhỏ hơn hoặc bằng, và $-3$ được nhận."
            },
            {
              "prompt": "Giải bất phương trình $-x+1>0$.",
              "answer": "Tập nghiệm là $(-\\infty;1)$.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(-x+1>0, x, relational=False)",
                  "expect": "Interval.open(-oo, 1)"
                }
              ],
              "why": "Đưa về $-x>-1$, rồi đổi chiều khi nhân với $-1$. Điểm $1$ không thuộc tập nghiệm."
            },
            {
              "prompt": "Số $x=-4$ có thuộc tập nghiệm của $-x<4$ không?",
              "answer": "Không thuộc, vì bất phương trình chặt loại điểm làm hai vế bằng nhau.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(-x-4<0, x, relational=False)",
                  "expect": "Interval.open(-4, oo)"
                }
              ],
              "why": "Tại $x=-4$, hai vế cùng bằng $4$. Dấu nhỏ hơn không nhận trường hợp bằng."
            }
          ],
          "titleEn": "Dividing by a negative number reverses the sign",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Linear inequalities in one unknown"
    },
    {
      "id": "lg-vuong",
      "title": "Tỉ số lượng giác của góc nhọn",
      "lessons": [
        {
          "id": "ti-so-lg",
          "title": "Sin, côsin và tang của góc nhọn",
          "summary": "Trong tam giác vuông, sin của một góc nhọn bằng cạnh đối chia cho cạnh huyền, côsin bằng cạnh kề chia cho cạnh huyền, và tang bằng cạnh đối chia cho cạnh kề.",
          "examples": [
            {
              "prompt": "Tam giác vuông có cạnh đối một góc nhọn bằng $3$, cạnh kề bằng $4$ và cạnh huyền bằng $5$. Tính sin và côsin của góc đó.",
              "steps": [
                {
                  "claim": "Sin bằng $\\frac{3}{5}$.",
                  "why": "Cạnh đối là $3$, cạnh huyền là $5$. Tỉ số này là sin của góc nhọn đã chọn."
                },
                {
                  "claim": "Côsin bằng $\\frac{4}{5}$.",
                  "why": "Cạnh kề góc đó là $4$. Cùng cạnh huyền $5$ ở mẫu."
                }
              ],
              "ket": "Sin bằng $\\frac{3}{5}$ và côsin bằng $\\frac{4}{5}$.",
              "checks": [
                {
                  "expr": "Rational(3,5)",
                  "expect": "3/5"
                },
                {
                  "expr": "Rational(4,5)",
                  "expect": "4/5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cùng tam giác trên, tang của góc đối diện cạnh $3$ bằng bao nhiêu?",
              "answer": "Tang bằng $\\frac{3}{4}$.",
              "checks": [
                {
                  "expr": "Rational(3,4)",
                  "expect": "3/4"
                }
              ],
              "why": "Tang là cạnh đối chia cho cạnh kề. Mẫu là cạnh $4$, không phải cạnh huyền."
            },
            {
              "prompt": "Góc nhọn có cạnh kề $8$ và cạnh huyền $10$. Côsin bằng bao nhiêu?",
              "answer": "Côsin bằng $\\frac{4}{5}$.",
              "checks": [
                {
                  "expr": "Rational(8,10)",
                  "expect": "Rational(4,5)"
                }
              ],
              "why": "Chia cạnh kề cho cạnh huyền rồi rút gọn. Ước chung của $8$ và $10$ là $2$."
            },
            {
              "prompt": "Sin của một góc nhọn bằng $\\frac{5}{13}$ và cạnh huyền bằng $13$. Cạnh đối bằng bao nhiêu?",
              "answer": "Cạnh đối bằng $5$.",
              "checks": [
                {
                  "expr": "13*Rational(5,13)",
                  "expect": "5"
                }
              ],
              "why": "Cạnh đối bằng cạnh huyền nhân với sin của góc đó."
            }
          ],
          "titleEn": "Sine, cosine and tangent of an acute angle",
          "figure": "triangle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "canh-lg",
          "title": "Tính cạnh bằng tỉ số lượng giác",
          "summary": "Biết cạnh huyền và một tỉ số thì cạnh góc vuông bằng cạnh huyền nhân với sin hoặc với côsin tương ứng. Tang dùng khi biết một cạnh góc vuông và cần cạnh góc vuông còn lại.",
          "examples": [
            {
              "prompt": "Cạnh huyền bằng $10$ và sin của một góc nhọn bằng $\\frac{3}{5}$. Cạnh đối góc đó bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Cạnh đối bằng cạnh huyền nhân sin.",
                  "why": "Đảo định nghĩa sin. Mẫu của tỉ số là cạnh huyền, tử là cạnh đối."
                },
                {
                  "claim": "Vậy cạnh đối bằng $10\\cdot\\frac{3}{5}=6$.",
                  "why": "Rút gọn $\\frac{10}{5}$ trước khi nhân với $3$. Kết quả là độ dài cạnh đối."
                }
              ],
              "ket": "Cạnh đối bằng $6$.",
              "checks": [
                {
                  "expr": "10*Rational(3,5)",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cạnh huyền $13$, côsin của góc nhọn bằng $\\frac{5}{13}$. Cạnh kề bằng bao nhiêu?",
              "answer": "Cạnh kề bằng $5$.",
              "checks": [
                {
                  "expr": "13*Rational(5,13)",
                  "expect": "5"
                }
              ],
              "why": "Cạnh kề bằng cạnh huyền nhân với côsin. Tích rút gọn còn $5$."
            },
            {
              "prompt": "Cạnh đối bằng $6$ và tang bằng $\\frac{3}{4}$. Cạnh kề bằng bao nhiêu?",
              "answer": "Cạnh kề bằng $8$.",
              "checks": [
                {
                  "expr": "6/Rational(3,4)",
                  "expect": "8"
                }
              ],
              "why": "Tang bằng đối chia kề, nên cạnh kề bằng cạnh đối chia cho tang."
            },
            {
              "prompt": "Cạnh huyền $25$ và cạnh đối $7$. Sin của góc đối cạnh $7$ bằng bao nhiêu?",
              "answer": "Sin bằng $\\frac{7}{25}$.",
              "checks": [
                {
                  "expr": "Rational(7,25)",
                  "expect": "7/25"
                }
              ],
              "why": "Sin là tỉ số cạnh đối trên cạnh huyền. Hai số đã cho chưa có ước chung lớn hơn $1$."
            }
          ],
          "titleEn": "Finding sides with trigonometric ratios",
          "figure": "right-triangle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Trigonometric ratios of acute angles"
    },
    {
      "id": "tron",
      "title": "Đường tròn",
      "lessons": [
        {
          "id": "tiep-tuyen",
          "title": "Tiếp tuyến của đường tròn",
          "summary": "Tiếp tuyến vuông góc với bán kính tại tiếp điểm. Nếu từ một điểm ngoài đường tròn kẻ một tiếp tuyến, thì bình phương độ dài tiếp tuyến bằng hiệu giữa bình phương khoảng cách tới tâm và bình phương bán kính.",
          "examples": [
            {
              "prompt": "Đường tròn tâm $O$ bán kính $5$. Điểm $A$ cách $O$ một đoạn $13$. Tiếp tuyến kẻ từ $A$ chạm đường tròn tại $H$. Tính $AH$.",
              "steps": [
                {
                  "claim": "Tam giác $OHA$ vuông tại $H$, vì tiếp tuyến vuông góc với bán kính $OH$.",
                  "why": "Tiếp điểm là chân của bán kính vuông góc với tiếp tuyến."
                },
                {
                  "claim": "Độ dài $AH$ bằng $\\sqrt{13^2-5^2}=12$.",
                  "why": "Cạnh góc vuông còn lại lấy căn không âm của hiệu hai bình phương."
                }
              ],
              "ket": "Đoạn tiếp tuyến $AH$ dài $12$.",
              "checks": [
                {
                  "expr": "sqrt(13**2-5**2)",
                  "expect": "12"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tâm cách điểm ngoài một đoạn $10$, bán kính bằng $6$. Đoạn tiếp tuyến dài bao nhiêu?",
              "answer": "Đoạn tiếp tuyến dài $8$.",
              "checks": [
                {
                  "expr": "sqrt(10**2-6**2)",
                  "expect": "8"
                }
              ],
              "why": "Tam giác vuông tại tiếp điểm. Hiệu $100-36$ bằng $64$, căn không âm bằng $8$."
            },
            {
              "prompt": "Bán kính $9$ và đoạn tiếp tuyến $12$. Khoảng cách từ tâm đến điểm ngoài bằng bao nhiêu?",
              "answer": "Khoảng cách bằng $15$.",
              "checks": [
                {
                  "expr": "sqrt(9**2+12**2)",
                  "expect": "15"
                }
              ],
              "why": "Khoảng cách tới tâm là cạnh huyền của tam giác vuông tạo bởi bán kính và tiếp tuyến."
            },
            {
              "prompt": "Bán kính $5$, tiếp tuyến $12$ và khoảng cách từ tâm đến điểm ngoài $13$. Hệ thức nào xác nhận góc tại tiếp điểm là góc vuông?",
              "answer": "Ta có $5^2+12^2=13^2$, nên góc tại tiếp điểm là góc vuông.",
              "checks": [
                {
                  "expr": "5**2+12**2-13**2",
                  "expect": "0"
                }
              ],
              "why": "Bán kính và tiếp tuyến là hai cạnh góc vuông, khoảng cách tới tâm là cạnh huyền. Hiệu bằng $0$ xác nhận góc vuông."
            }
          ],
          "titleEn": "Tangents to a circle",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "goc-noi-tiep",
          "title": "Góc nội tiếp và góc ở tâm",
          "summary": "Góc nội tiếp chắn một cung có số đo bằng nửa số đo góc ở tâm cùng chắn cung đó. Góc nội tiếp chắn nửa đường tròn là góc vuông.",
          "examples": [
            {
              "prompt": "Góc ở tâm chắn một cung bằng $80^\\circ$. Góc nội tiếp chắn cùng cung đó bằng bao nhiêu độ?",
              "steps": [
                {
                  "claim": "Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung.",
                  "why": "Đỉnh góc nội tiếp nằm trên đường tròn, đỉnh góc ở tâm là tâm."
                },
                {
                  "claim": "Số đo bằng $\\frac{80^\\circ}{2}=40^\\circ$.",
                  "why": "Chia số đo cung, cũng là số đo góc ở tâm, cho $2$."
                }
              ],
              "ket": "Góc nội tiếp bằng $40^\\circ$.",
              "checks": [
                {
                  "expr": "80/2",
                  "expect": "40"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Góc ở tâm bằng $120^\\circ$. Góc nội tiếp cùng chắn cung đó bằng bao nhiêu độ?",
              "answer": "Góc nội tiếp bằng $60^\\circ$.",
              "checks": [
                {
                  "expr": "120/2",
                  "expect": "60"
                }
              ],
              "why": "Cùng một cung, góc nội tiếp bằng nửa góc ở tâm."
            },
            {
              "prompt": "Góc nội tiếp chắn nửa đường tròn. Nửa đường tròn là cung $180^\\circ$. Góc đó bằng bao nhiêu độ?",
              "answer": "Góc bằng $90^\\circ$.",
              "checks": [
                {
                  "expr": "180/2",
                  "expect": "90"
                }
              ],
              "why": "Góc nội tiếp chắn nửa đường tròn là góc vuông. Nửa của $180^\\circ$ bằng $90^\\circ$."
            },
            {
              "prompt": "Góc nội tiếp bằng $35^\\circ$. Góc ở tâm cùng chắn cung đó bằng bao nhiêu độ?",
              "answer": "Góc ở tâm bằng $70^\\circ$.",
              "checks": [
                {
                  "expr": "35*2",
                  "expect": "70"
                }
              ],
              "why": "Đảo hệ thức: góc ở tâm bằng hai lần góc nội tiếp cùng chắn một cung."
            }
          ],
          "titleEn": "Inscribed angles and angles at the centre",
          "figure": "circle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Circles"
    },
    {
      "id": "khoi",
      "title": "Hình trụ, hình nón và hình cầu",
      "lessons": [
        {
          "id": "tru",
          "title": "Thể tích hình trụ",
          "summary": "Hình trụ bán kính đáy $r$ và chiều cao $h$ có thể tích $\\pi r^2 h$. Chiều cao phải vuông góc với mặt đáy. Bán kính không phải đường kính.",
          "examples": [
            {
              "prompt": "Hình trụ có bán kính đáy $2$ và chiều cao $3$. Thể tích bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Bình phương bán kính bằng $4$.",
                  "why": "Dùng bán kính $2$, không thay đường kính $4$ vào công thức."
                },
                {
                  "claim": "Thể tích bằng $\\pi\\cdot 4\\cdot 3=12\\pi$.",
                  "why": "Nhân diện tích đáy với chiều cao. Hệ số $\\pi$ giữ nguyên trong kết quả chính xác."
                }
              ],
              "ket": "Thể tích bằng $12\\pi$.",
              "checks": [
                {
                  "expr": "pi*2**2*3",
                  "expect": "12*pi"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hình trụ bán kính $1$ và chiều cao $5$ có thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $5\\pi$.",
              "checks": [
                {
                  "expr": "pi*1**2*5",
                  "expect": "5*pi"
                }
              ],
              "why": "Diện tích đáy là $\\pi$ nhân bình phương bán kính $1$. Nhân tiếp với chiều cao $5$."
            },
            {
              "prompt": "Đường kính đáy bằng $6$. Bán kính bằng bao nhiêu?",
              "answer": "Bán kính bằng $3$.",
              "checks": [
                {
                  "expr": "6/2",
                  "expect": "3"
                }
              ],
              "why": "Bán kính là nửa đường kính. Công thức thể tích dùng bán kính, không dùng đường kính."
            },
            {
              "prompt": "Hình trụ bán kính $3$ và chiều cao $2$ có thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $18\\pi$.",
              "checks": [
                {
                  "expr": "pi*3**2*2",
                  "expect": "18*pi"
                }
              ],
              "why": "Bình phương bán kính bằng $9$. Nhân với chiều cao $2$ và với $\\pi$."
            }
          ],
          "titleEn": "Volume of a cylinder",
          "figure": "cylinder",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "non-cau",
          "title": "Thể tích hình nón và hình cầu",
          "summary": "Hình nón có cùng bán kính đáy và cùng chiều cao với một hình trụ thì thể tích bằng một phần ba thể tích trụ đó. Hình cầu bán kính $r$ có thể tích $\\frac{4}{3}\\pi r^3$.",
          "examples": [
            {
              "prompt": "Hình nón có bán kính đáy $2$ và chiều cao $3$. Hình cầu có bán kính $3$. Tính hai thể tích.",
              "steps": [
                {
                  "claim": "Thể tích nón bằng $\\frac{1}{3}\\pi\\cdot 4\\cdot 3=4\\pi$.",
                  "why": "Lấy một phần ba tích diện tích đáy với chiều cao. Chiều cao vuông góc với đáy."
                },
                {
                  "claim": "Thể tích cầu bằng $\\frac{4}{3}\\pi\\cdot 27=36\\pi$.",
                  "why": "Lập phương bán kính trước. Hệ số $\\frac{4}{3}\\pi$ nhân với $27$."
                }
              ],
              "ket": "Nón có thể tích $4\\pi$ và cầu có thể tích $36\\pi$.",
              "checks": [
                {
                  "expr": "Rational(1,3)*pi*2**2*3",
                  "expect": "4*pi"
                },
                {
                  "expr": "Rational(4,3)*pi*3**3",
                  "expect": "36*pi"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hình nón bán kính đáy $3$ và chiều cao $4$ có thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $12\\pi$.",
              "checks": [
                {
                  "expr": "Rational(1,3)*pi*3**2*4",
                  "expect": "12*pi"
                }
              ],
              "why": "Diện tích đáy là $9\\pi$. Một phần ba của $9\\pi\\cdot 4$ bằng $12\\pi$."
            },
            {
              "prompt": "Hình cầu bán kính $1$ có thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $\\frac{4}{3}\\pi$.",
              "checks": [
                {
                  "expr": "Rational(4,3)*pi*1**3",
                  "expect": "Rational(4,3)*pi"
                }
              ],
              "why": "Lập phương bán kính $1$ vẫn bằng $1$. Còn lại đúng hệ số của công thức."
            },
            {
              "prompt": "Hình nón và hình trụ có cùng đáy bán kính $2$ và cùng chiều cao $3$. Thể tích nón bằng một phần mấy thể tích trụ?",
              "answer": "Thể tích nón bằng một phần ba thể tích trụ, tức $4\\pi$ khi trụ là $12\\pi$.",
              "checks": [
                {
                  "expr": "Rational(1,3)*pi*2**2*3",
                  "expect": "4*pi"
                }
              ],
              "why": "Cùng đáy và cùng chiều cao thì nón bằng một phần ba trụ. Phép tính cho đúng thể tích nón."
            }
          ],
          "titleEn": "Volume of a cone and a sphere",
          "figure": "cone",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hinh-cau-9",
          "title": "Diện tích mặt cầu và diện tích xung quanh hình nón",
          "summary": "Hình nón bán kính đáy $r$ và đường sinh $l$ có diện tích xung quanh $\\pi rl$. Mặt cầu bán kính $r$ có diện tích bằng $4\\pi r^2$, gấp bốn lần diện tích hình tròn lớn.",
          "examples": [
            {
              "prompt": "Hình nón có bán kính đáy $3$ và đường sinh $5$. Mặt cầu có bán kính $2$. Tính diện tích xung quanh hình nón và diện tích mặt cầu.",
              "steps": [
                {
                  "claim": "Diện tích xung quanh hình nón bằng $\\pi\\cdot 3\\cdot 5=15\\pi$.",
                  "why": "Thay bán kính đáy $3$ và đường sinh $5$ vào công thức $\\pi rl$."
                },
                {
                  "claim": "Diện tích mặt cầu bằng $4\\pi\\cdot 2^2=16\\pi$.",
                  "why": "Bình phương bán kính bằng $4$, rồi nhân với $4\\pi$ được $16\\pi$."
                }
              ],
              "ket": "Diện tích xung quanh hình nón bằng $15\\pi$ và diện tích mặt cầu bằng $16\\pi$.",
              "checks": [
                {
                  "expr": "pi*3*5",
                  "expect": "15*pi"
                },
                {
                  "expr": "4*pi*2**2",
                  "expect": "16*pi"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Mặt cầu bán kính $3$ có diện tích bằng bao nhiêu?",
              "answer": "Diện tích bằng $36\\pi$.",
              "checks": [
                {
                  "expr": "4*pi*3**2",
                  "expect": "36*pi"
                }
              ],
              "why": "Dùng công thức $4\\pi r^2$ với bình phương bán kính bằng $9$."
            },
            {
              "prompt": "Hình nón bán kính đáy $4$, chiều cao $3$ có đường sinh $l=\\sqrt{3^2+4^2}=5$. Diện tích xung quanh bằng bao nhiêu?",
              "answer": "Diện tích xung quanh bằng $20\\pi$.",
              "checks": [
                {
                  "expr": "pi*4*5",
                  "expect": "20*pi"
                }
              ],
              "why": "Nhân $\\pi$ với bán kính đáy $4$ và đường sinh $5$."
            },
            {
              "prompt": "Mặt cầu có diện tích $100\\pi$. Bán kính mặt cầu bằng bao nhiêu?",
              "answer": "Bán kính bằng $5$.",
              "checks": [
                {
                  "expr": "sqrt(100/4)",
                  "expect": "5"
                }
              ],
              "why": "Chia diện tích cho $4\\pi$ được $r^2=25$, lấy căn không âm được $5$."
            },
            {
              "prompt": "Hình cầu bán kính $3$ có thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $36\\pi$.",
              "why": "Lấy bốn phần ba nhân $\\pi$ rồi nhân lập phương bán kính. Ta tính được $\\frac{4}{3}\\pi\\cdot 3^3=36\\pi$.",
              "checks": [
                {
                  "expr": "4/3*pi*3**3",
                  "expect": "36*pi"
                }
              ]
            }
          ],
          "titleEn": "Surface area of a sphere and lateral area of a cone",
          "figure": "sphere",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Cylinders, cones and spheres"
    },
    {
      "id": "tan-so",
      "title": "Tần số tương đối",
      "lessons": [
        {
          "id": "tan-so-tuong-doi",
          "title": "Tần số và tần số tương đối",
          "summary": "Tần số là số lần một giá trị xuất hiện. Tần số tương đối bằng tần số chia cho cỡ mẫu. Tổng các tần số bằng cỡ mẫu.",
          "examples": [
            {
              "prompt": "Một mẫu $20$ bạn có $4$ bạn chọn môn A. Tần số tương đối của môn A bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Tần số là $4$ và cỡ mẫu là $20$.",
                  "why": "Tần số đếm số bạn chọn môn A. Cỡ mẫu đếm toàn bộ bạn được hỏi."
                },
                {
                  "claim": "Tần số tương đối bằng $\\frac{4}{20}=\\frac{1}{5}$.",
                  "why": "Chia tần số cho cỡ mẫu rồi rút gọn. Kết quả là tần số tương đối, không phải tần số."
                }
              ],
              "ket": "Tần số tương đối bằng $\\frac{1}{5}$.",
              "checks": [
                {
                  "expr": "Rational(4,20)",
                  "expect": "Rational(1,5)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Mẫu $10$ số có $3$ số bằng $5$. Tần số tương đối của giá trị $5$ bằng bao nhiêu?",
              "answer": "Tần số tương đối bằng $\\frac{3}{10}$.",
              "checks": [
                {
                  "expr": "Rational(3,10)",
                  "expect": "3/10"
                }
              ],
              "why": "Chia tần số $3$ cho cỡ mẫu $10$. Phân số này đã tối giản."
            },
            {
              "prompt": "Ba nhóm có tần số $2$, $5$ và $3$. Cỡ mẫu bằng bao nhiêu?",
              "answer": "Cỡ mẫu bằng $10$.",
              "checks": [
                {
                  "expr": "2+5+3",
                  "expect": "10"
                }
              ],
              "why": "Tổng các tần số bằng cỡ mẫu. Mẫu số của mọi tần số tương đối là số này."
            },
            {
              "prompt": "Tần số $4$ trên mẫu $20$ bạn. Tần số tương đối của nhóm còn lại, gồm $16$ bạn, bằng bao nhiêu?",
              "answer": "Tần số tương đối bằng $\\frac{4}{5}$.",
              "checks": [
                {
                  "expr": "Rational(16,20)",
                  "expect": "Rational(4,5)"
                }
              ],
              "why": "Nhóm còn lại có tần số $16$. Chia cho cỡ mẫu $20$ rồi rút gọn."
            }
          ],
          "titleEn": "Frequency and relative frequency",
          "figure": "bar",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "tong-tuong-doi",
          "title": "Tổng các tần số tương đối",
          "summary": "Tổng các tần số tương đối của một bảng phân loại đủ và không chồng nhau bằng $1$. Mỗi tần số tương đối nằm trong đoạn $[0;1]$.",
          "examples": [
            {
              "prompt": "Một mẫu chia hai nhóm với tần số tương đối $\\frac{1}{5}$ và phần còn lại. Tính tần số tương đối của phần còn lại.",
              "steps": [
                {
                  "claim": "Hai nhóm phủ hết mẫu và không chồng nhau.",
                  "why": "Mỗi phần tử thuộc đúng một nhóm, nên hai tần số tương đối cộng đủ $1$."
                },
                {
                  "claim": "Phần còn lại có tần số tương đối $1-\\frac{1}{5}=\\frac{4}{5}$.",
                  "why": "Lấy $1$ trừ tần số tương đối đã biết. Kết quả vẫn không âm và không vượt quá $1$."
                }
              ],
              "ket": "Tần số tương đối của phần còn lại bằng $\\frac{4}{5}$.",
              "checks": [
                {
                  "expr": "1-Rational(1,5)",
                  "expect": "Rational(4,5)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Ba tần số tương đối là $\\frac{1}{2}$, $\\frac{1}{5}$ và phần còn lại. Phần còn lại bằng bao nhiêu?",
              "answer": "Tần số tương đối còn lại bằng $\\frac{3}{10}$.",
              "checks": [
                {
                  "expr": "1-Rational(1,2)-Rational(1,5)",
                  "expect": "Rational(3,10)"
                }
              ],
              "why": "Tổng cả bảng bằng $1$. Trừ lần lượt hai tần số tương đối đã biết."
            },
            {
              "prompt": "Tần số $2$, $3$ và $5$ trên mẫu $10$. Tổng ba tần số tương đối bằng bao nhiêu?",
              "answer": "Tổng bằng $1$.",
              "checks": [
                {
                  "expr": "Rational(2,10)+Rational(3,10)+Rational(5,10)",
                  "expect": "1"
                }
              ],
              "why": "Cộng các tỉ số tần số trên cùng một cỡ mẫu. Tử cộng lại đúng bằng mẫu."
            },
            {
              "prompt": "Trung bình của các giá trị đại diện $1, 2, 3$ với tần số $1, 1, 2$ bằng bao nhiêu?",
              "answer": "Trung bình bằng $\\frac{9}{4}$.",
              "checks": [
                {
                  "expr": "Rational(1*1+2*1+3*2,1+1+2)",
                  "expect": "Rational(9,4)"
                }
              ],
              "why": "Nhân mỗi giá trị với tần số của nó, cộng lại rồi chia cho tổng tần số."
            }
          ],
          "titleEn": "The sum of relative frequencies",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Relative frequency"
    },
    {
      "id": "kinh-te-9",
      "title": "Toán và kinh tế trong đời sống",
      "titleEn": "Everyday maths and economics",
      "lessons": [
        {
          "id": "hoa-von",
          "title": "Điểm hòa vốn của gian hàng",
          "titleEn": "A stall’s break-even point",
          "summary": "Hòa vốn khi doanh thu bằng tổng chi phí. Giả sử làm bao nhiêu bán hết bấy nhiêu, giá bán và chi phí mỗi sản phẩm không đổi.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Tiền thuê quầy là 120 nghìn đồng. Mỗi túi bán 20 nghìn đồng và tốn 12 nghìn đồng để làm. Không có chi phí khác. Bán bao nhiêu túi thì hòa vốn?",
              "steps": [
                {
                  "claim": "Gọi x là số túi, ta có $20x=120+12x$.",
                  "why": "Mỗi sản phẩm bán ra giúp bù một phần chi phí cố định bằng giá bán trừ chi phí biến đổi của sản phẩm đó."
                },
                {
                  "claim": "Ta tính được $120\\div (20-12)=15$.",
                  "why": "Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi."
                }
              ],
              "ket": "Kết quả là 15 túi.",
              "checks": [
                {
                  "expr": "120/(20-12)",
                  "expect": "15"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tiền thuê quầy là 90 nghìn đồng. Mỗi túi bán 15 nghìn đồng và tốn 10 nghìn đồng để làm. Không có chi phí khác. Bán bao nhiêu túi thì hòa vốn?",
              "answer": "Kết quả là 18 túi.",
              "why": "Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi. Ta tính được $90\\div (15-10)=18$.",
              "checks": [
                {
                  "expr": "90/(15-10)",
                  "expect": "18"
                }
              ],
              "stars": 1,
              "hints": [
                "Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi."
              ],
              "ask": {
                "kind": "number",
                "value": 18
              }
            },
            {
              "prompt": "Tiền thuê quầy là 240 nghìn đồng. Mỗi túi bán 32 nghìn đồng và tốn 20 nghìn đồng để làm. Không có chi phí khác. Bán bao nhiêu túi thì hòa vốn?",
              "answer": "Kết quả là 20 túi.",
              "why": "Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi. Ta tính được $240\\div (32-20)=20$.",
              "checks": [
                {
                  "expr": "240/(32-20)",
                  "expect": "20"
                }
              ],
              "stars": 2,
              "hints": [
                "Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi."
              ],
              "ask": {
                "kind": "number",
                "value": 20
              }
            },
            {
              "prompt": "Tiền thuê quầy là 375 nghìn đồng. Mỗi túi bán 40 nghìn đồng và tốn 25 nghìn đồng để làm. Không có chi phí khác. Bán bao nhiêu túi thì hòa vốn?",
              "answer": "Kết quả là 25 túi.",
              "why": "Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi. Ta tính được $375\\div (40-25)=25$.",
              "checks": [
                {
                  "expr": "375/(40-25)",
                  "expect": "25"
                }
              ],
              "stars": 3,
              "hints": [
                "Chia tiền thuê cho phần mỗi túi đóng góp sau khi trừ chi phí làm túi."
              ],
              "ask": {
                "kind": "number",
                "value": 25
              }
            },
            {
              "prompt": "Tiền thuê quầy là 300 nghìn đồng. Mỗi chai bán 25 nghìn đồng và tốn 10 nghìn đồng để làm. Không có chi phí khác. Bán bao nhiêu chai thì hòa vốn?",
              "answer": "Kết quả là 20 chai.",
              "why": "Chia tiền thuê cho phần mỗi chai đóng góp sau khi trừ chi phí làm. Ta tính được $300: (25-10)=20$.",
              "checks": [
                {
                  "expr": "300/(25-10)",
                  "expect": "20"
                }
              ]
            }
          ]
        },
        {
          "id": "he-gia-ve",
          "title": "Hệ phương trình giá vé",
          "titleEn": "Ticket prices and simultaneous equations",
          "summary": "Hai loại vé có giá cố định. Dùng số vé và tổng tiền để tìm số vé từng loại.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Thu 160 nghìn đồng từ 10 vé. Vé thường giá 10 nghìn đồng, vé đặc biệt giá 20 nghìn đồng. Đã bán bao nhiêu vé đặc biệt?",
              "steps": [
                {
                  "claim": "Gọi x là số vé đặc biệt và y là số vé thường. Ta có $x+y=10$ và $20x+10y=160$.",
                  "why": "Nếu tạm tính tất cả theo giá thấp, mỗi vé giá cao làm tổng tiền tăng đúng bằng chênh lệch hai giá."
                },
                {
                  "claim": "Ta tính được $(160-10\\times 10)\\div (20-10)=6$.",
                  "why": "Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé."
                }
              ],
              "ket": "Kết quả là 6 vé đặc biệt.",
              "checks": [
                {
                  "expr": "(160-10*10)/(20-10)",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Thu 90 nghìn đồng từ 6 vé. Vé thường giá 10 nghìn đồng, vé đặc biệt giá 20 nghìn đồng. Đã bán bao nhiêu vé đặc biệt?",
              "answer": "Kết quả là 3 vé đặc biệt.",
              "why": "Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé. Ta tính được $(90-6\\times 10)\\div (20-10)=3$.",
              "checks": [
                {
                  "expr": "(90-6*10)/(20-10)",
                  "expect": "3"
                }
              ],
              "stars": 1,
              "hints": [
                "Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé."
              ],
              "ask": {
                "kind": "number",
                "value": 3
              }
            },
            {
              "prompt": "Thu 225 nghìn đồng từ 12 vé. Vé thường giá 15 nghìn đồng, vé đặc biệt giá 30 nghìn đồng. Đã bán bao nhiêu vé đặc biệt?",
              "answer": "Kết quả là 3 vé đặc biệt.",
              "why": "Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé. Ta tính được $(225-12\\times 15)\\div (30-15)=3$.",
              "checks": [
                {
                  "expr": "(225-12*15)/(30-15)",
                  "expect": "3"
                }
              ],
              "stars": 2,
              "hints": [
                "Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé."
              ],
              "ask": {
                "kind": "number",
                "value": 3
              }
            },
            {
              "prompt": "Thu 560 nghìn đồng từ 25 vé. Vé thường giá 20 nghìn đồng, vé đặc biệt giá 35 nghìn đồng. Đã bán bao nhiêu vé đặc biệt?",
              "answer": "Kết quả là 4 vé đặc biệt.",
              "why": "Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé. Ta tính được $(560-25\\times 20)\\div (35-20)=4$.",
              "checks": [
                {
                  "expr": "(560-25*20)/(35-20)",
                  "expect": "4"
                }
              ],
              "stars": 3,
              "hints": [
                "Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé."
              ],
              "ask": {
                "kind": "number",
                "value": 4
              }
            },
            {
              "prompt": "Thu 340 nghìn đồng từ 14 vé. Vé thường giá 20 nghìn đồng, vé ưu tiên giá 30 nghìn đồng. Đã bán bao nhiêu vé ưu tiên?",
              "answer": "Kết quả là 6 vé ưu tiên.",
              "why": "Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé. Ta tính được $(340-14\\cdot 20): (30-20)=6$.",
              "checks": [
                {
                  "expr": "(340-14*20)/(30-20)",
                  "expect": "6"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
