// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeBook } from "./types.ts";

export const lop07: GradeBook = {
  "grade": 7,
  "band": "thcs",
  "title": "Số hữu tỉ, tỉ lệ thuận, đa thức một biến và tam giác bằng nhau.",
  "titleEn": "Rational numbers, direct proportion, polynomials in one variable and congruent triangles.",
  "chapters": [
    {
      "id": "huu-ti",
      "title": "Số hữu tỉ và số thực",
      "lessons": [
        {
          "id": "huu-ti-bai",
          "title": "Phép tính với số hữu tỉ",
          "summary": "Số hữu tỉ viết được thành phân số có tử và mẫu nguyên, mẫu khác $0$. Các quy tắc dấu của số nguyên vẫn dùng khi nhân và cộng.",
          "examples": [
            {
              "prompt": "Tính $\\left(-\\frac{1}{2}\\right)+\\frac{3}{4}$ và $\\left(-\\frac{2}{5}\\right)\\cdot\\left(-\\frac{5}{2}\\right)$.",
              "steps": [
                {
                  "claim": "Tổng bằng $-\\frac{2}{4}+\\frac{3}{4}=\\frac{1}{4}$.",
                  "why": "Quy đồng mẫu $4$ rồi cộng tử. Tử $-2+3$ bằng $1$."
                },
                {
                  "claim": "Tích bằng $1$.",
                  "why": "Hai số âm nhân với nhau ra số dương, và các thừa số $2$ cùng $5$ được rút gọn hết."
                }
              ],
              "ket": "Tổng bằng $\\frac{1}{4}$ và tích bằng $1$.",
              "checks": [
                {
                  "expr": "Rational(-1,2)+Rational(3,4)",
                  "expect": "Rational(1,4)"
                },
                {
                  "expr": "Rational(-2,5)*Rational(-5,2)",
                  "expect": "1"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $\\frac{5}{6}-\\frac{1}{6}$.",
              "answer": "Hiệu bằng $\\frac{2}{3}$.",
              "checks": [
                {
                  "expr": "Rational(5,6)-Rational(1,6)",
                  "expect": "Rational(2,3)"
                }
              ],
              "why": "Cùng mẫu thì trừ tử. Hiệu $\\frac{4}{6}$ rút gọn thành $\\frac{2}{3}$."
            },
            {
              "prompt": "Tính $\\left(-\\frac{3}{4}\\right)\\cdot\\frac{2}{3}$.",
              "answer": "Tích bằng $-\\frac{1}{2}$.",
              "checks": [
                {
                  "expr": "Rational(-3,4)*Rational(2,3)",
                  "expect": "Rational(-1,2)"
                }
              ],
              "why": "Hai thừa số trái dấu nên tích âm. Sau khi rút gọn các thừa số $3$ và $2$, giá trị tuyệt đối của tích là $\\frac{1}{2}$. Nhớ đặt dấu trừ trước phân số."
            },
            {
              "prompt": "Tính $\\frac{7}{2}+\\left(-\\frac{1}{2}\\right)$.",
              "answer": "Tổng bằng $3$.",
              "checks": [
                {
                  "expr": "Rational(7,2)+Rational(-1,2)",
                  "expect": "3"
                }
              ],
              "why": "Cùng mẫu, cộng tử $7+(-1)$ được $6$. Phân số $\\frac{6}{2}$ bằng $3$."
            }
          ],
          "titleEn": "Operations with rational numbers",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "so-thuc",
          "title": "Số thực và căn bậc hai số học",
          "summary": "Mỗi số hữu tỉ là một số thực. Căn bậc hai số học của một số không âm là số thực không âm có bình phương bằng số đó. Căn của một số chính phương là một số nguyên.",
          "examples": [
            {
              "prompt": "Tính $\\sqrt{16}$ và $\\left(\\sqrt{2}\\right)^2$.",
              "steps": [
                {
                  "claim": "Căn bậc hai số học của $16$ bằng $4$.",
                  "why": "Bình phương của $4$ bằng $16$ và $4$ không âm. Đây là số hữu tỉ."
                },
                {
                  "claim": "Bình phương của $\\sqrt{2}$ bằng $2$.",
                  "why": "Theo định nghĩa, bình phương của căn bậc hai số học trả lại đúng số trong căn."
                }
              ],
              "ket": "Căn của $16$ bằng $4$ và bình phương của $\\sqrt{2}$ bằng $2$.",
              "checks": [
                {
                  "expr": "sqrt(16)",
                  "expect": "4"
                },
                {
                  "expr": "sqrt(2)**2",
                  "expect": "2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $\\sqrt{36}$.",
              "answer": "Căn bậc hai số học bằng $6$.",
              "checks": [
                {
                  "expr": "sqrt(36)",
                  "expect": "6"
                }
              ],
              "why": "Bình phương của $6$ bằng $36$ và $6$ không âm, nên đúng là căn số học."
            },
            {
              "prompt": "Tính $\\sqrt{9}+\\sqrt{4}$.",
              "answer": "Tổng bằng $5$.",
              "checks": [
                {
                  "expr": "sqrt(9)+sqrt(4)",
                  "expect": "5"
                }
              ],
              "why": "Mỗi căn của số chính phương là một số nguyên. Cộng $3$ với $2$ được $5$."
            },
            {
              "prompt": "Số $-\\sqrt{4}$ có phải căn bậc hai số học của $4$ không?",
              "answer": "Không. Căn số học bằng $2$, còn $-\\sqrt{4}$ bằng $-2$.",
              "checks": [
                {
                  "expr": "-sqrt(4)",
                  "expect": "-2"
                }
              ],
              "why": "Căn bậc hai số học được quy ước không âm. Số âm có bình phương bằng $4$ nhưng không phải căn số học."
            }
          ],
          "titleEn": "Real numbers and square roots",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Rational and real numbers"
    },
    {
      "id": "ti-le",
      "title": "Tỉ lệ thức và đại lượng tỉ lệ",
      "lessons": [
        {
          "id": "ti-le-thuc",
          "title": "Tính chất cơ bản của tỉ lệ thức",
          "summary": "Tỉ lệ thức $\\frac{a}{b}=\\frac{c}{d}$ với $b,d\\neq 0$ tương đương $ad=bc$. Từ một tích đã biết và một thừa số khác $0$, tìm được thừa số còn lại.",
          "examples": [
            {
              "prompt": "Cho $\\frac{2}{3}=\\frac{x}{12}$. Tìm $x$.",
              "steps": [
                {
                  "claim": "Tích chéo cho $3x=2\\cdot 12=24$.",
                  "why": "Hai tích chéo của một tỉ lệ thức bằng nhau. Đây là điều kiện cần và đủ khi các mẫu khác $0$."
                },
                {
                  "claim": "Vì $3\\neq 0$, ta được $x=8$.",
                  "why": "Chia cả hai vế cho $3$. Thử lại: $\\frac{2}{3}$ và $\\frac{8}{12}$ cùng bằng một số sau khi rút gọn."
                }
              ],
              "ket": "Giá trị $x$ bằng $8$.",
              "checks": [
                {
                  "expr": "solve(3*x-24, x)[0]",
                  "expect": "8"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cho $\\frac{4}{5}=\\frac{y}{20}$. Tìm $y$.",
              "answer": "Giá trị $y$ bằng $16$.",
              "checks": [
                {
                  "expr": "solve(5*y-80, y)[0]",
                  "expect": "16"
                }
              ],
              "why": "Tích chéo cho $5y=80$. Hệ số của $y$ khác $0$ nên chia được."
            },
            {
              "prompt": "Nếu $ab=24$ và $a=6$, tìm $b$.",
              "answer": "Giá trị $b$ bằng $4$.",
              "checks": [
                {
                  "expr": "solve(6*b-24, b)[0]",
                  "expect": "4"
                }
              ],
              "why": "Từ tích hai thừa số, chia cho thừa số khác $0$ để tìm thừa số còn lại."
            },
            {
              "prompt": "Cho $\\frac{3}{x}=\\frac{1}{4}$ với $x\\neq 0$. Tìm $x$.",
              "answer": "Giá trị $x$ bằng $12$.",
              "checks": [
                {
                  "expr": "solve(x-12, x)[0]",
                  "expect": "12"
                }
              ],
              "why": "Tích chéo cho $x=12$. Thử lại, cả hai vế của tỉ lệ thức bằng $\\frac{1}{4}$."
            }
          ],
          "titleEn": "Basic properties of proportions",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "dai-luong-ti-le",
          "title": "Đại lượng tỉ lệ thuận và tỉ lệ nghịch",
          "summary": "Hai đại lượng dương tỉ lệ thuận khi thương của chúng không đổi, tỉ lệ nghịch khi tích của chúng không đổi. Dùng một cặp giá trị để tìm hằng số tỉ lệ. Khi biết một giá trị của cặp mới, ta tính được giá trị kia.",
          "examples": [
            {
              "prompt": "Một xe đi đều $60$ kilômét trong $2$ giờ. Hỏi trong $3$ giờ xe đi bao nhiêu kilômét? Sáu người làm xong một việc trong $4$ ngày. Tám người làm việc đó trong bao nhiêu ngày, nếu năng suất mỗi người như nhau?",
              "steps": [
                {
                  "claim": "Quãng đường tỉ lệ thuận với thời gian, nên trong $3$ giờ xe đi $\\frac{60}{2}\\cdot 3=90$ kilômét.",
                  "why": "Thương quãng đường chia cho thời gian là vận tốc, không đổi khi xe đi đều."
                },
                {
                  "claim": "Số người tỉ lệ nghịch với số ngày, nên tám người làm trong $\\frac{6\\cdot 4}{8}=3$ ngày.",
                  "why": "Tích số người với số ngày không đổi khi khối lượng việc và năng suất mỗi người không đổi."
                }
              ],
              "ket": "Xe đi $90$ kilômét, và tám người làm trong $3$ ngày.",
              "checks": [
                {
                  "expr": "60/2*3",
                  "expect": "90"
                },
                {
                  "expr": "6*4/8",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một vòi chảy đều được $15$ lít trong $5$ phút. Trong $8$ phút vòi chảy được bao nhiêu lít?",
              "answer": "Vòi chảy được $24$ lít.",
              "checks": [
                {
                  "expr": "15/5*8",
                  "expect": "24"
                }
              ],
              "why": "Lượng nước tỉ lệ thuận với thời gian. Lưu lượng $3$ lít mỗi phút nhân với $8$ phút."
            },
            {
              "prompt": "Bốn máy làm xong một lô hàng trong $6$ giờ. Ba máy cùng năng suất làm trong bao nhiêu giờ?",
              "answer": "Ba máy làm trong $8$ giờ.",
              "checks": [
                {
                  "expr": "4*6/3",
                  "expect": "8"
                }
              ],
              "why": "Số máy tỉ lệ nghịch với số giờ. Tích $4\\cdot 6$ giữ nguyên, rồi chia cho $3$."
            },
            {
              "prompt": "Giá trị $y$ tỉ lệ thuận với $x$ và $y=12$ khi $x=3$. Tìm $y$ khi $x=5$.",
              "answer": "Giá trị $y$ bằng $20$.",
              "checks": [
                {
                  "expr": "12/3*5",
                  "expect": "20"
                }
              ],
              "why": "Thương $y$ chia cho $x$ bằng $4$, không đổi. Nhân $4$ với $5$ được $20$."
            }
          ],
          "titleEn": "Direct and inverse proportion",
          "figure": "proportion",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-7",
          "title": "Tìm đủ tài liệu liên quan",
          "titleEn": "Retrieval recall",
          "summary": "RAG tìm tài liệu trước khi tạo câu trả lời. Độ bao phủ đo phần tài liệu liên quan đã tìm được.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Tăng số tài liệu lấy ra. Khi nào độ bao phủ giữ nguyên?",
          "examples": [
            {
              "prompt": "Kho có 8 tài liệu liên quan. Máy trả 10 tài liệu, trong đó 6 tài liệu liên quan. Độ bao phủ là bao nhiêu phần trăm?",
              "steps": [
                {
                  "claim": "Có 6 trong 8 tài liệu liên quan được tìm thấy.",
                  "why": "Chỉ đếm tài liệu liên quan trong kết quả."
                },
                {
                  "claim": "Ta tính được 6 × 100 ÷ 8 = 75.",
                  "why": "Chia cho số tài liệu liên quan trong toàn kho rồi nhân 100."
                }
              ],
              "ket": "Kết quả là 75 %.",
              "checks": [
                {
                  "expr": "6*100/8",
                  "expect": "75"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Kho có 4 tài liệu liên quan. Máy trả 10 tài liệu, trong đó 2 tài liệu liên quan. Độ bao phủ là bao nhiêu phần trăm?",
              "answer": "Kết quả là 50 %.",
              "why": "Chia cho số tài liệu liên quan trong toàn kho rồi nhân 100. Ta tính được 2 × 100 ÷ 4 = 50.",
              "checks": [
                {
                  "expr": "2*100/4",
                  "expect": "50"
                }
              ],
              "stars": 1,
              "hints": [
                "Chỉ đếm tài liệu liên quan trong kết quả."
              ],
              "ask": {
                "kind": "number",
                "value": 50
              }
            },
            {
              "prompt": "Kho có 20 tài liệu liên quan. Máy trả 10 tài liệu, trong đó 7 tài liệu liên quan. Độ bao phủ là bao nhiêu phần trăm?",
              "answer": "Kết quả là 35 %.",
              "why": "Chia cho số tài liệu liên quan trong toàn kho rồi nhân 100. Ta tính được 7 × 100 ÷ 20 = 35.",
              "checks": [
                {
                  "expr": "7*100/20",
                  "expect": "35"
                }
              ],
              "stars": 2,
              "hints": [
                "Chỉ đếm tài liệu liên quan trong kết quả."
              ],
              "ask": {
                "kind": "number",
                "value": 35
              }
            },
            {
              "prompt": "Kho có 25 tài liệu liên quan. Máy trả 10 tài liệu, trong đó 9 tài liệu liên quan. Độ bao phủ là bao nhiêu phần trăm?",
              "answer": "Kết quả là 36 %.",
              "why": "Chia cho số tài liệu liên quan trong toàn kho rồi nhân 100. Ta tính được 9 × 100 ÷ 25 = 36.",
              "checks": [
                {
                  "expr": "9*100/25",
                  "expect": "36"
                }
              ],
              "stars": 3,
              "hints": [
                "Chỉ đếm tài liệu liên quan trong kết quả."
              ],
              "ask": {
                "kind": "number",
                "value": 36
              }
            }
          ]
        },
        {
          "id": "hoc-may-tiep-7",
          "title": "Tìm đúng trong những gì đã lấy",
          "titleEn": "Precision of retrieved results",
          "summary": "Precision đo phần tài liệu hữu ích trong nhóm đã lấy. Recall đo phần tìm được trong toàn bộ tài liệu liên quan.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Tăng số tài liệu lấy đến khi gặp một tài liệu không liên quan. So sánh hai tỉ lệ.",
          "examples": [
            {
              "prompt": "Máy lấy 5 tài liệu, trong đó 4 tài liệu liên quan. Precision bằng bao nhiêu phần trăm? Nhập số.",
              "steps": [
                {
                  "claim": "Trong 5 tài liệu đã lấy có 4 tài liệu đúng.",
                  "why": "Khoanh nhóm đã lấy rồi đếm tài liệu đúng trong nhóm."
                },
                {
                  "claim": "Ta tính được 100 × 4 ÷ 5 = 80.",
                  "why": "Lấy số đúng chia số đã lấy rồi nhân 100. Ở đây số đã lấy luôn dương."
                }
              ],
              "ket": "Kết quả là 80 %.",
              "checks": [
                {
                  "expr": "100*4/5",
                  "expect": "80"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Máy lấy 4 tài liệu, trong đó 1 tài liệu liên quan. Precision bằng bao nhiêu phần trăm? Nhập số.",
              "answer": "Kết quả là 25 %.",
              "why": "Lấy số đúng chia số đã lấy rồi nhân 100. Ở đây số đã lấy luôn dương. Ta tính được 100 × 1 ÷ 4 = 25.",
              "checks": [
                {
                  "expr": "100*1/4",
                  "expect": "25"
                }
              ],
              "stars": 1,
              "hints": [
                "Khoanh nhóm đã lấy rồi đếm tài liệu đúng trong nhóm."
              ],
              "ask": {
                "kind": "number",
                "value": 25
              }
            },
            {
              "prompt": "Máy lấy 8 tài liệu, trong đó 6 tài liệu liên quan. Precision bằng bao nhiêu phần trăm? Nhập số.",
              "answer": "Kết quả là 75 %.",
              "why": "Lấy số đúng chia số đã lấy rồi nhân 100. Ở đây số đã lấy luôn dương. Ta tính được 100 × 6 ÷ 8 = 75.",
              "checks": [
                {
                  "expr": "100*6/8",
                  "expect": "75"
                }
              ],
              "stars": 2,
              "hints": [
                "Khoanh nhóm đã lấy rồi đếm tài liệu đúng trong nhóm."
              ],
              "ask": {
                "kind": "number",
                "value": 75
              }
            },
            {
              "prompt": "Máy lấy 20 tài liệu, trong đó 13 tài liệu liên quan. Precision bằng bao nhiêu phần trăm? Nhập số.",
              "answer": "Kết quả là 65 %.",
              "why": "Lấy số đúng chia số đã lấy rồi nhân 100. Ở đây số đã lấy luôn dương. Ta tính được 100 × 13 ÷ 20 = 65.",
              "checks": [
                {
                  "expr": "100*13/20",
                  "expect": "65"
                }
              ],
              "stars": 3,
              "hints": [
                "Khoanh nhóm đã lấy rồi đếm tài liệu đúng trong nhóm."
              ],
              "ask": {
                "kind": "number",
                "value": 65
              }
            }
          ]
        }
      ],
      "titleEn": "Proportions and proportional quantities"
    },
    {
      "id": "dai-so",
      "title": "Biểu thức đại số và đa thức một biến",
      "lessons": [
        {
          "id": "gia-tri-bt",
          "title": "Giá trị của biểu thức",
          "summary": "Thay số vào mỗi chữ rồi tính theo đúng thứ tự phép tính. Hai chữ khác nhau có thể nhận hai giá trị khác nhau.",
          "examples": [
            {
              "prompt": "Tính giá trị của $2x+3$ khi $x=4$.",
              "steps": [
                {
                  "claim": "Thay $x=4$ được $2\\cdot 4+3$.",
                  "why": "Mỗi chỗ có chữ $x$ đều nhận cùng giá trị $4$."
                },
                {
                  "claim": "Nhân trước rồi cộng: $8+3=11$.",
                  "why": "Thứ tự nhân trước cộng sau vẫn giữ khi đã thay số."
                }
              ],
              "ket": "Giá trị của biểu thức bằng $11$.",
              "checks": [
                {
                  "expr": "2*4+3",
                  "expect": "11"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $x^2-1$ khi $x=5$.",
              "answer": "Giá trị bằng $24$.",
              "checks": [
                {
                  "expr": "5**2-1",
                  "expect": "24"
                }
              ],
              "why": "Thay đúng một giá trị vào mọi chỗ có $x$. Bình phương $5$ rồi trừ $1$."
            },
            {
              "prompt": "Cộng đơn thức $3x+5x$.",
              "answer": "Tổng bằng $8x$.",
              "checks": [
                {
                  "expr": "3+5",
                  "expect": "8"
                }
              ],
              "why": "Hai đơn thức cùng biến và cùng số mũ thì cộng hệ số. Biến $x$ được giữ nguyên."
            },
            {
              "prompt": "Tính $a+b$ khi $a=2$ và $b=-7$.",
              "answer": "Tổng bằng $-5$.",
              "checks": [
                {
                  "expr": "2+(-7)",
                  "expect": "-5"
                }
              ],
              "why": "Hai chữ khác nhau nhận hai giá trị khác nhau. Cộng $2$ với $-7$ được $-5$."
            }
          ],
          "titleEn": "Evaluating an expression",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "da-thuc",
          "title": "Đa thức một biến",
          "summary": "Đa thức một biến là tổng các đơn thức của cùng biến đó. Cộng đa thức thì cộng các hệ số của cùng số mũ. Nhân hai đa thức thì nhân từng số hạng rồi cộng các tích.",
          "examples": [
            {
              "prompt": "Tính $(2x+1)+(3x-4)$ và kiểm tra khi $x=2$.",
              "steps": [
                {
                  "claim": "Cộng hệ số của $x$ và các hạng tử tự do: $(2+3)x+(1-4)=5x-3$.",
                  "why": "Chỉ cộng các số hạng cùng bậc. Hạng tử tự do là số hạng không chứa biến."
                },
                {
                  "claim": "Khi $x=2$, giá trị bằng $5\\cdot 2-3=7$.",
                  "why": "Thay số sau khi đã thu gọn. Cùng kết quả nếu thay vào tổng ban đầu."
                }
              ],
              "ket": "Tổng là đa thức $5x-3$, và giá trị tại $x=2$ bằng $7$.",
              "checks": [
                {
                  "expr": "(2+3)*2+(1-4)",
                  "expect": "7"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Viết gọn $(x+2)(x+3)$ rồi tính tại $x=1$.",
              "answer": "Đa thức là $x^2+5x+6$, và giá trị tại $x=1$ bằng $12$.",
              "checks": [
                {
                  "expr": "(1+2)*(1+3)",
                  "expect": "12"
                }
              ],
              "why": "Nhân từng số hạng được $x^2+3x+2x+6$. Tại $x=1$, tích hai thừa số $3$ và $4$ cũng bằng $12$."
            },
            {
              "prompt": "Tính $4x-x$ khi $x=6$.",
              "answer": "Giá trị bằng $18$.",
              "checks": [
                {
                  "expr": "(4-1)*6",
                  "expect": "18"
                }
              ],
              "why": "Hiệu hai đơn thức cùng bậc là đơn thức hệ số $3$. Nhân $3$ với $6$ được $18$."
            },
            {
              "prompt": "Đa thức $x^2-4$ tại $x=3$ bằng bao nhiêu?",
              "answer": "Giá trị bằng $5$.",
              "checks": [
                {
                  "expr": "3**2-4",
                  "expect": "5"
                }
              ],
              "why": "Thay $3$ vào biến. Bình phương bằng $9$, trừ $4$ còn $5$."
            }
          ],
          "titleEn": "Polynomials in one variable",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Algebraic expressions and polynomials in one variable"
    },
    {
      "id": "tam-giac",
      "title": "Tam giác",
      "lessons": [
        {
          "id": "tong-goc",
          "title": "Tổng ba góc trong của một tam giác",
          "summary": "Tổng số đo ba góc trong của một tam giác bằng $180^\\circ$. Biết hai góc thì góc còn lại bằng $180^\\circ$ trừ tổng hai góc đó.",
          "examples": [
            {
              "prompt": "Tam giác có hai góc $50^\\circ$ và $60^\\circ$. Góc thứ ba bằng bao nhiêu độ?",
              "steps": [
                {
                  "claim": "Tổng hai góc đã biết bằng $110^\\circ$.",
                  "why": "Cộng đúng hai số đo đã cho, chưa trừ khỏi $180^\\circ$."
                },
                {
                  "claim": "Góc thứ ba bằng $180^\\circ-110^\\circ=70^\\circ$.",
                  "why": "Tổng ba góc trong bằng $180^\\circ$. Góc còn lại bằng $180^\\circ$ trừ tổng hai góc đã biết."
                }
              ],
              "ket": "Góc thứ ba bằng $70^\\circ$.",
              "checks": [
                {
                  "expr": "180-50-60",
                  "expect": "70"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tam giác đều có mỗi góc bằng bao nhiêu độ?",
              "answer": "Mỗi góc bằng $60^\\circ$.",
              "checks": [
                {
                  "expr": "180/3",
                  "expect": "60"
                }
              ],
              "why": "Ba góc bằng nhau và có tổng $180^\\circ$. Chia đều cho ba góc."
            },
            {
              "prompt": "Tam giác vuông có một góc nhọn $35^\\circ$. Góc nhọn còn lại bằng bao nhiêu độ?",
              "answer": "Góc còn lại bằng $55^\\circ$.",
              "checks": [
                {
                  "expr": "90-35",
                  "expect": "55"
                }
              ],
              "why": "Hai góc nhọn của tam giác vuông có tổng $90^\\circ$. Góc vuông đã chiếm $90^\\circ$ trong tổng $180^\\circ$."
            },
            {
              "prompt": "Tam giác có các góc $40^\\circ$, $60^\\circ$ và $80^\\circ$. Tổng ba góc bằng bao nhiêu độ?",
              "answer": "Tổng bằng $180^\\circ$.",
              "checks": [
                {
                  "expr": "40+60+80",
                  "expect": "180"
                }
              ],
              "why": "Cộng đủ ba số đo. Kết quả khớp định lí tổng ba góc trong."
            }
          ],
          "titleEn": "Angle sum of a triangle",
          "figure": "triangle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "bang-nhau",
          "title": "Tam giác bằng nhau",
          "summary": "Hai tam giác bằng nhau khi các cạnh và các góc tương ứng bằng nhau. Trường hợp cạnh-cạnh-cạnh: nếu ba cạnh của tam giác này lần lượt bằng ba cạnh của tam giác kia thì hai tam giác bằng nhau.",
          "examples": [
            {
              "prompt": "Tam giác $ABC$ có các cạnh $5$, $6$ và $7$. Tam giác $DEF$ có các cạnh $5$, $6$ và $7$. Hai tam giác có bằng nhau không, và chu vi mỗi tam giác bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Ba cặp cạnh tương ứng bằng nhau, nên hai tam giác bằng nhau theo trường hợp cạnh-cạnh-cạnh.",
                  "why": "Đủ ba cạnh, không cần thêm một góc. Các góc tương ứng khi đó cũng bằng nhau."
                },
                {
                  "claim": "Chu vi mỗi tam giác bằng $5+6+7=18$.",
                  "why": "Hai tam giác bằng nhau có chu vi bằng nhau vì các cạnh tương ứng bằng nhau."
                }
              ],
              "ket": "Hai tam giác bằng nhau và mỗi tam giác có chu vi $18$.",
              "checks": [
                {
                  "expr": "5+6+7",
                  "expect": "18"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tam giác bằng nhau với tam giác có các cạnh $5$, $6$ và $7$. Chu vi của tam giác kia bằng bao nhiêu?",
              "answer": "Chu vi bằng $18$.",
              "checks": [
                {
                  "expr": "5+6+7",
                  "expect": "18"
                }
              ],
              "why": "Tam giác bằng nhau thì các cạnh tương ứng bằng nhau, nên chu vi bằng tổng đúng ba cạnh đã cho."
            },
            {
              "prompt": "Tam giác có các cạnh $3$, $4$ và $5$. Chu vi bằng bao nhiêu?",
              "answer": "Chu vi bằng $12$.",
              "checks": [
                {
                  "expr": "3+4+5",
                  "expect": "12"
                }
              ],
              "why": "Chu vi là tổng ba cạnh. Bộ ba này cũng là một trường hợp dùng được cho cạnh-cạnh-cạnh khi tam giác kia có cùng ba cạnh."
            },
            {
              "prompt": "Hai tam giác có các cạnh $7$, $8$, $9$ và $7$, $8$, $9$. Chúng bằng nhau theo trường hợp nào, và chu vi mỗi tam giác bằng bao nhiêu?",
              "answer": "Bằng nhau theo cạnh-cạnh-cạnh. Chu vi bằng $24$.",
              "checks": [
                {
                  "expr": "7+8+9",
                  "expect": "24"
                }
              ],
              "why": "Đủ ba cặp cạnh tương ứng bằng nhau thì dùng cạnh-cạnh-cạnh. Chu vi là tổng ba cạnh."
            }
          ],
          "titleEn": "Congruent triangles",
          "figure": "triangle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "can-deu",
          "title": "Tam giác cân và tam giác đều",
          "summary": "Tam giác cân có hai cạnh bên bằng nhau và hai góc đáy bằng nhau. Tam giác đều có ba cạnh bằng nhau và mỗi góc bằng $60^\\circ$.",
          "examples": [
            {
              "prompt": "Tam giác cân có góc ở đỉnh bằng $40^\\circ$. Mỗi góc đáy bằng bao nhiêu độ?",
              "steps": [
                {
                  "claim": "Hai góc đáy cộng lại bằng $180^\\circ-40^\\circ=140^\\circ$.",
                  "why": "Tổng ba góc trong bằng $180^\\circ$. Góc đỉnh đã biết nên phần còn lại thuộc hai góc đáy."
                },
                {
                  "claim": "Hai góc đáy bằng nhau, nên mỗi góc bằng $70^\\circ$.",
                  "why": "Tam giác cân có hai góc đáy bằng nhau. Chia $140^\\circ$ cho $2$ ra $70^\\circ$."
                }
              ],
              "ket": "Mỗi góc đáy bằng $70^\\circ$.",
              "checks": [
                {
                  "expr": "(180-40)/2",
                  "expect": "70"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tam giác đều cạnh $6$ có chu vi bằng bao nhiêu?",
              "answer": "Chu vi bằng $18$.",
              "checks": [
                {
                  "expr": "6*3",
                  "expect": "18"
                }
              ],
              "why": "Ba cạnh của tam giác đều bằng nhau. Nhân độ dài một cạnh với $3$."
            },
            {
              "prompt": "Tam giác cân có hai góc đáy, mỗi góc $50^\\circ$. Góc ở đỉnh bằng bao nhiêu độ?",
              "answer": "Góc ở đỉnh bằng $80^\\circ$.",
              "checks": [
                {
                  "expr": "180-50-50",
                  "expect": "80"
                }
              ],
              "why": "Hai góc đáy bằng nhau. Phần còn lại của tổng $180^\\circ$ là góc đỉnh."
            },
            {
              "prompt": "Góc ngoài kề bù với một góc trong $50^\\circ$ bằng bao nhiêu độ?",
              "answer": "Góc kề bù bằng $130^\\circ$.",
              "checks": [
                {
                  "expr": "180-50",
                  "expect": "130"
                }
              ],
              "why": "Hai góc kề bù có tổng $180^\\circ$. Biết một góc thì góc kia là phần bù đến $180^\\circ$."
            }
          ],
          "titleEn": "Isosceles and equilateral triangles",
          "figure": "triangle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Triangles"
    },
    {
      "id": "thong-ke",
      "title": "Thống kê và xác suất",
      "lessons": [
        {
          "id": "doan-thang",
          "title": "Biểu đồ đoạn thẳng",
          "summary": "Biểu đồ đoạn thẳng nối các điểm theo thứ tự thời gian. Đoạn đi lên khi số liệu tăng, đi xuống khi số liệu giảm. Hiệu hai mốc liên tiếp là mức thay đổi.",
          "examples": [
            {
              "prompt": "Nhiệt độ ba buổi là $20^\\circ\\mathrm{C}$, $26^\\circ\\mathrm{C}$ và $23^\\circ\\mathrm{C}$. Từ buổi một sang buổi hai, nhiệt độ tăng bao nhiêu độ?",
              "steps": [
                {
                  "claim": "Hai mốc liên tiếp là $20$ và $26$.",
                  "why": "Biểu đồ đoạn thẳng đọc theo đúng thứ tự các mốc, không nhảy cóc."
                },
                {
                  "claim": "Mức tăng bằng $26-20=6$ độ.",
                  "why": "Hiệu dương nghĩa là đoạn thẳng đi lên."
                }
              ],
              "ket": "Nhiệt độ tăng $6$ độ.",
              "checks": [
                {
                  "expr": "26-20",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Từ $26^\\circ\\mathrm{C}$ xuống $23^\\circ\\mathrm{C}$, nhiệt độ giảm bao nhiêu độ?",
              "answer": "Nhiệt độ giảm $3$ độ.",
              "checks": [
                {
                  "expr": "26-23",
                  "expect": "3"
                }
              ],
              "why": "Hiệu của mốc trước trừ mốc sau là mức giảm. Đoạn thẳng tương ứng đi xuống."
            },
            {
              "prompt": "Một đoạn thẳng trên biểu đồ nối mốc $4$ với mốc $9$. Mức tăng bằng bao nhiêu?",
              "answer": "Mức tăng bằng $5$.",
              "checks": [
                {
                  "expr": "9-4",
                  "expect": "5"
                }
              ],
              "why": "Đi từ trái sang phải theo thời gian. Mốc sau lớn hơn mốc trước nên đoạn đi lên."
            },
            {
              "prompt": "Ba mốc $2, 5, 5$. Đoạn thứ hai đi lên, đi xuống hay nằm ngang?",
              "answer": "Đoạn thứ hai nằm ngang.",
              "checks": [
                {
                  "expr": "5-5",
                  "expect": "0"
                }
              ],
              "why": "Hai mốc bằng nhau thì hiệu bằng $0$. Đoạn thẳng nằm ngang."
            }
          ],
          "titleEn": "Line graphs",
          "figure": "segment",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "quat-tron",
          "title": "Biểu đồ quạt tròn",
          "summary": "Một biểu đồ quạt tròn dùng cả hình tròn, tức $360^\\circ$, để biểu diễn toàn bộ nhóm khảo sát. Góc ở tâm của mỗi hình quạt bằng tỉ phần của nhóm tương ứng nhân với $360^\\circ$.",
          "examples": [
            {
              "prompt": "Một lớp $40$ bạn có $10$ bạn chọn môn A. Quạt của môn A có số đo bao nhiêu độ?",
              "steps": [
                {
                  "claim": "Phần của môn A là $\\frac{10}{40}=\\frac{1}{4}$.",
                  "why": "Tử đếm bạn chọn môn A. Mẫu đếm cả lớp, tức cả hình tròn."
                },
                {
                  "claim": "Số đo quạt bằng $\\frac{1}{4}\\cdot 360^\\circ=90^\\circ$.",
                  "why": "Nhân phần đó với một vòng $360^\\circ$. Quạt vuông là một phần tư hình tròn."
                }
              ],
              "ket": "Quạt của môn A là $90^\\circ$.",
              "checks": [
                {
                  "expr": "Rational(10,40)*360",
                  "expect": "90"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một nửa hình tròn ứng với bao nhiêu độ?",
              "answer": "Một nửa là $180^\\circ$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*360",
                  "expect": "180"
                }
              ],
              "why": "Một nửa của $360^\\circ$ là góc bẹt. Quạt này chiếm nửa biểu đồ."
            },
            {
              "prompt": "Nhóm chiếm $\\frac{1}{5}$ số bạn. Quạt đó bao nhiêu độ?",
              "answer": "Quạt là $72^\\circ$.",
              "checks": [
                {
                  "expr": "Rational(1,5)*360",
                  "expect": "72"
                }
              ],
              "why": "Nhân phần của nhóm với $360^\\circ$. Một phần năm của $360$ là $72$."
            },
            {
              "prompt": "Ba quạt $90^\\circ$, $120^\\circ$ và phần còn lại. Phần còn lại bao nhiêu độ?",
              "answer": "Phần còn lại là $150^\\circ$.",
              "checks": [
                {
                  "expr": "360-90-120",
                  "expect": "150"
                }
              ],
              "why": "Tổng các quạt của một biểu đồ đủ nhóm bằng $360^\\circ$. Trừ hai quạt đã biết."
            }
          ],
          "titleEn": "Pie charts",
          "figure": "circle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "xs-bien-co",
          "title": "Xác suất của biến cố",
          "summary": "Khi các kết quả đồng khả năng, xác suất của biến cố $A$ là $\\frac{n(A)}{n(\\Omega)}$. Tử đếm kết quả thuận lợi. Mẫu đếm mọi kết quả có thể.",
          "examples": [
            {
              "prompt": "Túi có $3$ bi đỏ và $2$ bi xanh, các bi cùng khả năng được rút. Xác suất rút được bi đỏ bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Có $5$ bi, nên $n(\\Omega)=5$. Có $3$ bi đỏ.",
                  "why": "Mỗi bi là một kết quả. Bi đỏ là kết quả thuận lợi của biến cố đang xét."
                },
                {
                  "claim": "Xác suất bằng $\\frac{3}{5}$.",
                  "why": "Chia số kết quả thuận lợi cho số kết quả có thể. Phân số này đã tối giản."
                }
              ],
              "ket": "Xác suất rút được bi đỏ bằng $\\frac{3}{5}$.",
              "checks": [
                {
                  "expr": "Rational(3,5)",
                  "expect": "3/5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một xúc xắc cân đối có $6$ mặt. Xác suất ra mặt $6$ bằng bao nhiêu?",
              "answer": "Xác suất bằng $\\frac{1}{6}$.",
              "checks": [
                {
                  "expr": "Rational(1,6)",
                  "expect": "1/6"
                }
              ],
              "why": "Có một mặt thuận lợi trong sáu mặt đồng khả năng."
            },
            {
              "prompt": "Túi $3$ bi đỏ và $2$ bi xanh. Xác suất rút được bi xanh bằng bao nhiêu?",
              "answer": "Xác suất bằng $\\frac{2}{5}$.",
              "checks": [
                {
                  "expr": "Rational(2,5)",
                  "expect": "2/5"
                }
              ],
              "why": "Hai bi xanh trên năm bi. Đây là biến cố còn lại so với biến cố rút bi đỏ."
            },
            {
              "prompt": "Xác suất bi đỏ $\\frac{3}{5}$ và xác suất bi xanh $\\frac{2}{5}$. Tổng hai xác suất bằng bao nhiêu?",
              "answer": "Tổng bằng $1$.",
              "checks": [
                {
                  "expr": "Rational(3,5)+Rational(2,5)",
                  "expect": "1"
                }
              ],
              "why": "Hai biến cố này không xảy ra cùng lúc và phủ hết các bi trong túi."
            }
          ],
          "titleEn": "Probability of an event",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Statistics and probability"
    },
    {
      "id": "khoi-7",
      "title": "Hình khối trong thực tiễn",
      "lessons": [
        {
          "id": "hop-lap-phuong-7",
          "title": "Công thức thể tích và diện tích xung quanh hình hộp",
          "summary": "Hình hộp chữ nhật có hai đáy kích thước $a, b$ và chiều cao $h$ có diện tích xung quanh $2(a+b)h$ và thể tích $abh$. Với hình lập phương cạnh $a$, thể tích là $a^3$.",
          "examples": [
            {
              "prompt": "Hình hộp chữ nhật có đáy $4$ và $3$, chiều cao $5$. Tính diện tích xung quanh và thể tích.",
              "steps": [
                {
                  "claim": "Diện tích xung quanh bằng $2(4+3)\\cdot 5=70$.",
                  "why": "Chu vi đáy bằng $2(4+3)=14$, nhân với chiều cao $5$ được $70$."
                },
                {
                  "claim": "Thể tích bằng $4\\cdot 3\\cdot 5=60$.",
                  "why": "Thể tích hình hộp chữ nhật bằng tích ba kích thước dài, rộng và cao."
                }
              ],
              "ket": "Diện tích xung quanh bằng $70$ và thể tích bằng $60$.",
              "checks": [
                {
                  "expr": "2*(4+3)*5",
                  "expect": "70"
                },
                {
                  "expr": "4*3*5",
                  "expect": "60"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hình lập phương cạnh $4$ có thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $64$.",
              "checks": [
                {
                  "expr": "4**3",
                  "expect": "64"
                }
              ],
              "why": "Lập phương độ dài cạnh cho thể tích hình lập phương."
            },
            {
              "prompt": "Hình hộp chữ nhật đáy $5$ và $2$, cao $3$ có diện tích xung quanh bằng bao nhiêu?",
              "answer": "Diện tích xung quanh bằng $42$.",
              "checks": [
                {
                  "expr": "2*(5+2)*3",
                  "expect": "42"
                }
              ],
              "why": "Lấy chu vi đáy nhân với chiều cao."
            },
            {
              "prompt": "Hình hộp chữ nhật có diện tích đáy $12$ và chiều cao $6$. Thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $72$.",
              "checks": [
                {
                  "expr": "12*6",
                  "expect": "72"
                }
              ],
              "why": "Thể tích bằng diện tích đáy nhân chiều cao tương ứng."
            },
            {
              "prompt": "Hình hộp chữ nhật đáy $6$ và $4$, cao $5$ có thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $120$.",
              "why": "Nhân hai kích thước đáy với chiều cao. Ta tính được $6\\cdot 4\\cdot 5=120$.",
              "checks": [
                {
                  "expr": "6*4*5",
                  "expect": "120"
                }
              ]
            }
          ],
          "titleEn": "Volume and lateral area formulas for cuboids",
          "figure": "cube",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "lang-tru-dung-7",
          "title": "Công thức hình lăng trụ đứng tam giác và tứ giác",
          "summary": "Hình lăng trụ đứng có các mặt bên là hình chữ nhật vuông góc với hai đáy. Diện tích xung quanh bằng chu vi đáy nhân chiều cao, còn thể tích bằng diện tích đáy nhân chiều cao.",
          "examples": [
            {
              "prompt": "Lăng trụ đứng có đáy là tam giác vuông cạnh góc vuông $3$ và $4$, cạnh huyền $5$, chiều cao $6$. Tính diện tích xung quanh và thể tích.",
              "steps": [
                {
                  "claim": "Chu vi đáy là $3+4+5=12$, nên diện tích xung quanh bằng $12\\cdot 6=72$.",
                  "why": "Diện tích xung quanh của lăng trụ đứng bằng chu vi đáy nhân chiều cao."
                },
                {
                  "claim": "Diện tích đáy là $\\frac{1}{2}\\cdot 3\\cdot 4=6$, nên thể tích bằng $6\\cdot 6=36$.",
                  "why": "Thể tích lăng trụ đứng bằng diện tích mặt đáy nhân với chiều cao."
                }
              ],
              "ket": "Diện tích xung quanh bằng $72$ và thể tích bằng $36$.",
              "checks": [
                {
                  "expr": "(3+4+5)*6",
                  "expect": "72"
                },
                {
                  "expr": "Rational(1,2)*3*4*6",
                  "expect": "36"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Lăng trụ đứng có chu vi đáy $15$ và chiều cao $4$. Diện tích xung quanh bằng bao nhiêu?",
              "answer": "Diện tích xung quanh bằng $60$.",
              "checks": [
                {
                  "expr": "15*4",
                  "expect": "60"
                }
              ],
              "why": "Nhân chu vi đáy với chiều cao của hình lăng trụ đứng."
            },
            {
              "prompt": "Lăng trụ đứng có diện tích đáy $18$ và chiều cao $5$. Thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $90$.",
              "checks": [
                {
                  "expr": "18*5",
                  "expect": "90"
                }
              ],
              "why": "Nhân diện tích đáy với chiều cao để tìm thể tích."
            },
            {
              "prompt": "Lăng trụ đứng đáy vuông cạnh $3$ và chiều cao $7$. Diện tích xung quanh bằng bao nhiêu?",
              "answer": "Diện tích xung quanh bằng $84$.",
              "checks": [
                {
                  "expr": "4*3*7",
                  "expect": "84"
                }
              ],
              "why": "Chu vi đáy vuông bằng $4\\cdot 3=12$, nhân chiều cao $7$ được $84$."
            },
            {
              "prompt": "Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông $3$ và $4$, chiều cao lăng trụ là $10$. Thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $60$.",
              "why": "Diện tích đáy là $3\\cdot 4: 2=6$, rồi nhân với chiều cao $10$ được $60$.",
              "checks": [
                {
                  "expr": "(3*4/2)*10",
                  "expect": "60"
                }
              ]
            }
          ],
          "titleEn": "Right prism formulas, triangular and quadrilateral",
          "figure": "prism",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "3D solids in practice"
    },
    {
      "id": "kinh-te-7",
      "title": "Toán và kinh tế trong đời sống",
      "titleEn": "Everyday maths and economics",
      "lessons": [
        {
          "id": "nang-suat-in",
          "title": "Năng suất và thời gian sản xuất",
          "titleEn": "Productivity and production time",
          "summary": "Với cùng một đơn hàng, số máy và thời gian tỉ lệ nghịch nếu các máy chạy đều, nhanh như nhau và chia việc được đều.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Có 3 máy in xong một đơn hàng trong 8 giờ. Dùng 4 máy cùng năng suất, chia đều việc và không có thời gian chờ thì cần mấy giờ?",
              "steps": [
                {
                  "claim": "Đơn hàng cần 3 × 8 = 24 giờ máy.",
                  "why": "Tổng số giờ máy cần cho đơn hàng không đổi. Hai máy chạy một giờ làm được bằng một máy chạy hai giờ."
                },
                {
                  "claim": "Ta tính được $3\\times 8\\div 4=6$.",
                  "why": "Nhân số máy ban đầu với số giờ rồi chia cho số máy mới."
                }
              ],
              "ket": "Kết quả là 6 giờ.",
              "checks": [
                {
                  "expr": "3*8/4",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Có 2 máy in xong một đơn hàng trong 6 giờ. Dùng 3 máy cùng năng suất, chia đều việc và không có thời gian chờ thì cần mấy giờ?",
              "answer": "Kết quả là 4 giờ.",
              "why": "Nhân số máy ban đầu với số giờ rồi chia cho số máy mới. Ta tính được $2\\times 6\\div 3=4$.",
              "checks": [
                {
                  "expr": "2*6/3",
                  "expect": "4"
                }
              ],
              "stars": 1,
              "hints": [
                "Nhân số máy ban đầu với số giờ rồi chia cho số máy mới."
              ],
              "ask": {
                "kind": "number",
                "value": 4
              }
            },
            {
              "prompt": "Có 5 máy in xong một đơn hàng trong 6 giờ. Dùng 2 máy cùng năng suất, chia đều việc và không có thời gian chờ thì cần mấy giờ?",
              "answer": "Kết quả là 15 giờ.",
              "why": "Nhân số máy ban đầu với số giờ rồi chia cho số máy mới. Ta tính được $5\\times 6\\div 2=15$.",
              "checks": [
                {
                  "expr": "5*6/2",
                  "expect": "15"
                }
              ],
              "stars": 2,
              "hints": [
                "Nhân số máy ban đầu với số giờ rồi chia cho số máy mới."
              ],
              "ask": {
                "kind": "number",
                "value": 15
              }
            },
            {
              "prompt": "Có 6 máy in xong một đơn hàng trong 14 giờ. Dùng 7 máy cùng năng suất, chia đều việc và không có thời gian chờ thì cần mấy giờ?",
              "answer": "Kết quả là 12 giờ.",
              "why": "Nhân số máy ban đầu với số giờ rồi chia cho số máy mới. Ta tính được $6\\times 14\\div 7=12$.",
              "checks": [
                {
                  "expr": "6*14/7",
                  "expect": "12"
                }
              ],
              "stars": 3,
              "hints": [
                "Nhân số máy ban đầu với số giờ rồi chia cho số máy mới."
              ],
              "ask": {
                "kind": "number",
                "value": 12
              }
            },
            {
              "prompt": "Có 4 máy in xong một đơn hàng trong 9 giờ. Dùng 6 máy cùng năng suất, chia đều việc và không có thời gian chờ thì cần mấy giờ?",
              "answer": "Kết quả là 6 giờ.",
              "why": "Số máy nhân thời gian là không đổi nên $4\\cdot 9=6\\cdot t$, suy ra $t=6$.",
              "checks": [
                {
                  "expr": "4*9/6",
                  "expect": "6"
                }
              ]
            }
          ]
        },
        {
          "id": "gia-ti-le",
          "title": "Đơn hàng và tỉ lệ thuận",
          "titleEn": "Orders and direct proportion",
          "summary": "Nếu đơn giá không đổi và không có phụ phí thì tổng tiền tỉ lệ thuận với số sản phẩm.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Một đơn giá 180 nghìn đồng cho 3 áo. Cùng đơn giá, mua 5 áo hết bao nhiêu nghìn đồng?",
              "steps": [
                {
                  "claim": "Giá mỗi áo là 180 ÷ 3 = 60 nghìn đồng.",
                  "why": "Chia tổng tiền cho số sản phẩm dương luôn cho cùng một đơn giá."
                },
                {
                  "claim": "Ta tính được $180\\div 3\\times 5=300$.",
                  "why": "Tìm giá một áo rồi nhân với số áo mới."
                }
              ],
              "ket": "Kết quả là 300 nghìn đồng.",
              "checks": [
                {
                  "expr": "180/3*5",
                  "expect": "300"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một đơn giá 120 nghìn đồng cho 4 áo. Cùng đơn giá, mua 6 áo hết bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 180 nghìn đồng.",
              "why": "Tìm giá một áo rồi nhân với số áo mới. Ta tính được $120\\div 4\\times 6=180$.",
              "checks": [
                {
                  "expr": "120/4*6",
                  "expect": "180"
                }
              ],
              "stars": 1,
              "hints": [
                "Tìm giá một áo rồi nhân với số áo mới."
              ],
              "ask": {
                "kind": "number",
                "value": 180
              }
            },
            {
              "prompt": "Một đơn giá 315 nghìn đồng cho 7 áo. Cùng đơn giá, mua 9 áo hết bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 405 nghìn đồng.",
              "why": "Tìm giá một áo rồi nhân với số áo mới. Ta tính được $315\\div 7\\times 9=405$.",
              "checks": [
                {
                  "expr": "315/7*9",
                  "expect": "405"
                }
              ],
              "stars": 2,
              "hints": [
                "Tìm giá một áo rồi nhân với số áo mới."
              ],
              "ask": {
                "kind": "number",
                "value": 405
              }
            },
            {
              "prompt": "Một đơn giá 450 nghìn đồng cho 12 áo. Cùng đơn giá, mua 8 áo hết bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 300 nghìn đồng.",
              "why": "Tìm giá một áo rồi nhân với số áo mới. Ta tính được $450\\div 12\\times 8=300$.",
              "checks": [
                {
                  "expr": "450/12*8",
                  "expect": "300"
                }
              ],
              "stars": 3,
              "hints": [
                "Tìm giá một áo rồi nhân với số áo mới."
              ],
              "ask": {
                "kind": "number",
                "value": 300
              }
            },
            {
              "prompt": "Một đơn giá 252 nghìn đồng cho 9 áo. Cùng đơn giá, mua 5 áo hết bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 140 nghìn đồng.",
              "why": "Tìm giá một áo rồi nhân với số áo cần mua. Ta tính được $252: 9\\cdot 5=140$.",
              "checks": [
                {
                  "expr": "252/9*5",
                  "expect": "140"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
