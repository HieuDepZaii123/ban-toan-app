// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeBook } from "./types.ts";

export const lop05: GradeBook = {
  "grade": 5,
  "band": "tieu-hoc",
  "title": "Số thập phân, phần trăm, diện tích tam giác, hình tròn và thể tích hình hộp.",
  "titleEn": "Decimals, percentages, the area of triangles and circles, and the volume of cuboids.",
  "chapters": [
    {
      "id": "thap-phan",
      "title": "Số thập phân",
      "lessons": [
        {
          "id": "nhan-thap-phan",
          "title": "Nhân số thập phân",
          "summary": "Nhân số thập phân có thể đổi về nhân phân số. Số chữ số sau dấu phẩy của tích bằng tổng số chữ số sau dấu phẩy của hai thừa số, trước khi rút gọn kết quả.",
          "examples": [
            {
              "prompt": "Tính $2{,}5\\times 1{,}2$.",
              "steps": [
                {
                  "claim": "Đổi $2{,}5=\\frac{5}{2}$ và $1{,}2=\\frac{6}{5}$.",
                  "why": "Số có một chữ số sau dấu phẩy có thể viết thành phân số mẫu $10$. Các phân số ở đây đã được rút gọn."
                },
                {
                  "claim": "Tích bằng $\\frac{5}{2}\\times\\frac{6}{5}=3$.",
                  "why": "Khử hai thừa số $5$ ở tử và mẫu, rồi chia cả $2$ và $6$ cho 2. Kết quả là $3$."
                }
              ],
              "ket": "Tích bằng $3$.",
              "checks": [
                {
                  "expr": "Rational(5,2)*Rational(6,5)",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $0{,}5\\times 0{,}4$.",
              "answer": "Tích bằng $0{,}2$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*Rational(2,5)",
                  "expect": "Rational(1,5)"
                }
              ],
              "why": "Đổi sang phân số rồi nhân. Một nửa của $\\frac{2}{5}$ bằng $\\frac{1}{5}$, tức $0{,}2$."
            },
            {
              "prompt": "Tính $1{,}5\\times 2$.",
              "answer": "Tích bằng $3$.",
              "checks": [
                {
                  "expr": "Rational(3,2)*2",
                  "expect": "3"
                }
              ],
              "why": "Một phẩy năm là $\\frac{3}{2}$. Nhân với $2$ được $3$."
            },
            {
              "prompt": "Tính $2{,}4\\times 0{,}5$.",
              "answer": "Tích bằng $1{,}2$.",
              "checks": [
                {
                  "expr": "Rational(24,10)*Rational(1,2)",
                  "expect": "Rational(6,5)"
                }
              ],
              "why": "Một nửa của $2{,}4$ là $1{,}2$. Đây vẫn là phép nhân số thập phân."
            },
            {
              "prompt": "Một mảnh vườn hình chữ nhật dài $12{,}5$ m, rộng $3{,}2$ m. Diện tích mảnh vườn bằng bao nhiêu mét vuông?",
              "answer": "Diện tích bằng $40$ mét vuông.",
              "checks": [
                {
                  "expr": "Rational(125,10)*Rational(32,10)",
                  "expect": "40"
                }
              ],
              "why": "Nhân $125\\times 32=4\\,000$. Hai thừa số có tất cả hai chữ số sau dấu phẩy, nên tích là $40{,}00=40$."
            },
            {
              "prompt": "Bạn An tính $0{,}6\\times 0{,}7$ bằng cách làm $6\\times 7=42$ rồi viết ngay kết quả là $4{,}2$. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $0{,}42$.",
              "checks": [
                {
                  "expr": "Rational(6,10)*Rational(7,10)",
                  "expect": "Rational(42,100)"
                }
              ],
              "why": "Hai thừa số có tất cả $2$ chữ số sau dấu phẩy nên tích $42$ phải có $2$ chữ số sau dấu phẩy, tức là $0{,}42$. Bạn An đặt dấu phẩy sai chỗ, còn $0{,}042$ thì có tới ba chữ số thập phân.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$4{,}2$",
                  "$0{,}42$",
                  "$0{,}042$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Multiplying decimals",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "lam-tron",
          "title": "Làm tròn số thập phân",
          "summary": "Làm tròn đến hàng phần mười: nhìn chữ số phần trăm. Nếu chữ số đó từ $5$ trở lên thì tăng chữ số phần mười thêm $1$. Nếu nhỏ hơn $5$ thì giữ nguyên chữ số phần mười.",
          "examples": [
            {
              "prompt": "Làm tròn $3{,}26$ và $3{,}24$ đến hàng phần mười.",
              "steps": [
                {
                  "claim": "Số $3{,}26$ có chữ số phần trăm là $6\\ge 5$, nên làm tròn thành $3{,}3$.",
                  "why": "Chữ số cần xét là chữ số ngay sau hàng làm tròn. Từ $5$ trở lên thì làm tròn lên."
                },
                {
                  "claim": "Số $3{,}24$ có chữ số phần trăm là $4<5$, nên làm tròn thành $3{,}2$.",
                  "why": "Chữ số nhỏ hơn $5$ thì giữ nguyên chữ số phần mười và bỏ các chữ số phía sau."
                }
              ],
              "ket": "Hai số làm tròn lần lượt thành $3{,}3$ và $3{,}2$.",
              "checks": [
                {
                  "expr": "round(Rational(326,100),1)",
                  "expect": "33/10"
                },
                {
                  "expr": "round(Rational(324,100),1)",
                  "expect": "16/5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Làm tròn $7{,}86$ đến hàng phần mười.",
              "answer": "Kết quả là $7{,}9$.",
              "checks": [
                {
                  "expr": "round(Rational(786,100),1)",
                  "expect": "79/10"
                }
              ],
              "why": "Chữ số phần trăm là $6$, lớn hơn $5$, nên tăng chữ số phần mười từ $8$ lên $9$."
            },
            {
              "prompt": "Làm tròn $4{,}13$ đến hàng phần mười.",
              "answer": "Kết quả là $4{,}1$.",
              "checks": [
                {
                  "expr": "round(Rational(413,100),1)",
                  "expect": "41/10"
                }
              ],
              "why": "Chữ số phần trăm là $3$, nhỏ hơn $5$, nên giữ chữ số phần mười."
            },
            {
              "prompt": "Hiệu giữa $3{,}3$ và $3{,}26$ bằng bao nhiêu?",
              "answer": "Hiệu bằng $0{,}04$.",
              "checks": [
                {
                  "expr": "Rational(33,10)-Rational(326,100)",
                  "expect": "Rational(4,100)"
                }
              ],
              "why": "Số sau khi làm tròn lớn hơn số ban đầu đúng 0,04 đơn vị."
            },
            {
              "prompt": "Làm tròn $12{,}496$ đến hàng phần trăm.",
              "answer": "Kết quả là $12{,}50$.",
              "checks": [
                {
                  "expr": "floor(Rational(12496,1000)*100+Rational(1,2))/100",
                  "expect": "25/2"
                }
              ],
              "why": "Chữ số hàng phần nghìn là $6$, từ $5$ trở lên nên tăng chữ số hàng phần trăm $9$ thêm $1$, được $12{,}50$."
            },
            {
              "prompt": "Bạn Bình làm tròn $5{,}449$ đến hàng phần mười như sau: chữ số $9$ nên $5{,}449\\approx5{,}45$, rồi $5{,}45\\approx5{,}5$. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $5{,}4$.",
              "checks": [
                {
                  "expr": "floor(Rational(5449,1000)*10)/10",
                  "expect": "Rational(27,5)"
                }
              ],
              "why": "Chỉ cần nhìn chữ số ngay sau hàng phần mười, là chữ số phần trăm $4$. Vì $4<5$ nên giữ nguyên chữ số phần mười và được $5{,}4$. Bạn Bình làm tròn hai lần liên tiếp nên ra $5{,}5$, còn $5{,}45$ là kết quả làm tròn đến hàng phần trăm.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$5{,}4$",
                  "$5{,}5$",
                  "$5{,}45$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Rounding decimals",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Decimals"
    },
    {
      "id": "phan-tram",
      "title": "Phần trăm",
      "lessons": [
        {
          "id": "mot-phan-tram",
          "title": "Tìm một số phần trăm của một số",
          "summary": "Có $p\\%$ của một số là lấy số đó nhân với $\\frac{p}{100}$. Muốn tìm cả số khi biết một phần trăm thì làm phép chia tương ứng.",
          "examples": [
            {
              "prompt": "Tính $25\\%$ của $80$ và tìm số mà $20\\%$ của nó bằng $6$.",
              "steps": [
                {
                  "claim": "Lấy $25\\%$ của $80$ được $80\\times\\frac{25}{100}=20$.",
                  "why": "Phần trăm là phân số mẫu $100$. Một phần tư của $80$ cũng bằng $20$."
                },
                {
                  "claim": "Nếu $20\\%$ của một số bằng $6$ thì số đó bằng $6$ chia cho $\\frac{20}{100}$, tức $30$.",
                  "why": "Biết một phần thì chia để tìm cả số, và thương bằng $30$."
                }
              ],
              "ket": "Có $25\\%$ của $80$ bằng $20$, và số cần tìm bằng $30$.",
              "checks": [
                {
                  "expr": "80*Rational(25,100)",
                  "expect": "20"
                },
                {
                  "expr": "6/Rational(20,100)",
                  "expect": "30"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $10\\%$ của $250$.",
              "answer": "Kết quả bằng $25$.",
              "checks": [
                {
                  "expr": "250*Rational(10,100)",
                  "expect": "25"
                }
              ],
              "why": "Mười phần trăm là một phần mười. Một phần mười của $250$ bằng $25$."
            },
            {
              "prompt": "Tính $50\\%$ của $18$.",
              "answer": "Kết quả bằng $9$.",
              "checks": [
                {
                  "expr": "18*Rational(1,2)",
                  "expect": "9"
                }
              ],
              "why": "Năm mươi phần trăm bằng một nửa. Nửa của $18$ là $9$."
            },
            {
              "prompt": "Một lớp $40$ bạn có $30\\%$ đạt giải. Có bao nhiêu bạn đạt giải?",
              "answer": "Có $12$ bạn đạt giải.",
              "checks": [
                {
                  "expr": "40*Rational(30,100)",
                  "expect": "12"
                }
              ],
              "why": "Lấy $30$ phần trăm của $40$. Nhân $40$ với $\\frac{30}{100}$ được $12$."
            },
            {
              "prompt": "Một cửa hàng có $240$ kg gạo, buổi sáng bán $35\\%$ số gạo đó. Cửa hàng còn lại bao nhiêu kilôgam gạo?",
              "answer": "Còn lại $156$ kg gạo.",
              "checks": [
                {
                  "expr": "240-240*Rational(35,100)",
                  "expect": "156"
                }
              ],
              "why": "Số gạo đã bán là $240\\times 0{,}35=84$ kg, nên còn lại $240-84=156$ kg."
            },
            {
              "prompt": "Bạn Hà tính $20\\%$ của $150$ bằng cách làm $150\\times 20=3000$. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $30$.",
              "checks": [
                {
                  "expr": "150*20/100",
                  "expect": "30"
                }
              ],
              "why": "Có $20\\%$ của một số là nhân số đó với $\\frac{20}{100}$, nên $150\\times\\frac{20}{100}=30$. Bạn Hà quên chia cho $100$ nên ra $3000$. Nếu lấy $150:20$ thì ra $7{,}5$, đó là phép chia chứ không phải tìm phần trăm.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$7{,}5$",
                  "$30$",
                  "$3000$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Finding a percentage of a number",
          "figure": "percent-bar",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "doi-phan-tram",
          "title": "Đổi phân số thành phần trăm",
          "summary": "Muốn đổi một phân số thành phần trăm, viết phân số đó với mẫu $100$, hoặc nhân phân số với $100$ rồi đọc kết quả kèm dấu phần trăm.",
          "examples": [
            {
              "prompt": "Đổi $\\frac{1}{4}$ và $\\frac{3}{5}$ thành phần trăm.",
              "steps": [
                {
                  "claim": "Phân số $\\frac{1}{4}$ bằng $\\frac{25}{100}$, tức $25\\%$.",
                  "why": "Nhân tử và mẫu với $25$ để mẫu thành $100$. Tử $25$ là số phần trăm."
                },
                {
                  "claim": "Phân số $\\frac{3}{5}$ bằng $\\frac{60}{100}$, tức $60\\%$.",
                  "why": "Nhân tử và mẫu với $20$. Ba phần năm là sáu mươi phần trăm."
                }
              ],
              "ket": "Một phần tư bằng $25\\%$ và ba phần năm bằng $60\\%$.",
              "checks": [
                {
                  "expr": "Rational(1,4)*100",
                  "expect": "25"
                },
                {
                  "expr": "Rational(3,5)*100",
                  "expect": "60"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đổi $\\frac{1}{2}$ thành phần trăm.",
              "answer": "Một nửa bằng $50\\%$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*100",
                  "expect": "50"
                }
              ],
              "why": "Nhân phân số với $100$. Một nửa của $100$ là $50$."
            },
            {
              "prompt": "Đổi $\\frac{1}{5}$ thành phần trăm.",
              "answer": "Một phần năm bằng $20\\%$.",
              "checks": [
                {
                  "expr": "Rational(1,5)*100",
                  "expect": "20"
                }
              ],
              "why": "Nhân $\\frac{1}{5}$ với $100$ được $20$. Đó là số phần trăm."
            },
            {
              "prompt": "Biết $25\\%$ của một số bằng $10$. Cả số bằng bao nhiêu?",
              "answer": "Cả số bằng $40$.",
              "checks": [
                {
                  "expr": "10/Rational(25,100)",
                  "expect": "40"
                }
              ],
              "why": "Chia phần đã biết cho phân số phần trăm. Thương là cả số ban đầu."
            },
            {
              "prompt": "Đổi $\\frac{3}{8}$ thành phần trăm.",
              "answer": "Bằng $37{,}5\\%$.",
              "checks": [
                {
                  "expr": "Rational(3,8)*100",
                  "expect": "75/2"
                }
              ],
              "why": "Nhân $\\frac{3}{8}$ với $100$ được $37{,}5$, nên phân số đó bằng $37{,}5\\%$."
            },
            {
              "prompt": "Bạn Khoa đổi $\\frac{3}{20}$ thành phần trăm: $3:20=0{,}15$ nên bằng $0{,}15\\%$. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $15\\%$.",
              "checks": [
                {
                  "expr": "Rational(3,20)*100",
                  "expect": "15"
                }
              ],
              "why": "Đổi sang phần trăm thì nhân với $100$: $0{,}15\\times 100=15$, nên $\\frac{3}{20}=15\\%$. Bạn Khoa viết thẳng $0{,}15$ rồi thêm dấu phần trăm mà quên nhân $100$. Nhân nhầm với $1000$ thì ra $150\\%$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$15\\%$",
                  "$0{,}15\\%$",
                  "$150\\%$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Converting fractions to percentages",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-5",
          "title": "Tỉ lệ dự đoán đúng",
          "titleEn": "Prediction accuracy",
          "summary": "Độ chính xác tổng thể là phần trăm dự đoán đúng trong tất cả các lần thử. Cả hai loại nhãn đều được tính.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Đổi ngưỡng và cộng hai ô đúng TP và TN.",
          "examples": [
            {
              "prompt": "Trong 20 lần thử, số lần đúng là 16. Tính độ chính xác theo phần trăm.",
              "steps": [
                {
                  "claim": "Tỉ số đúng là 16/20.",
                  "why": "Lấy số lần đúng chia cho tổng số lần thử."
                },
                {
                  "claim": "Ta tính được 16 × 100 ÷ 20 = 80.",
                  "why": "Nhân tỉ số với 100 để đổi sang phần trăm."
                }
              ],
              "ket": "Kết quả là 80 %.",
              "checks": [
                {
                  "expr": "16*100/20",
                  "expect": "80"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Trong 10 lần thử, số lần đúng là 7. Tính độ chính xác theo phần trăm.",
              "answer": "Kết quả là 70 %.",
              "why": "Nhân tỉ số với 100 để đổi sang phần trăm. Ta tính được 7 × 100 ÷ 10 = 70.",
              "checks": [
                {
                  "expr": "7*100/10",
                  "expect": "70"
                }
              ],
              "stars": 1,
              "hints": [
                "Lấy số lần đúng chia cho tổng số lần thử."
              ],
              "ask": {
                "kind": "number",
                "value": 70
              }
            },
            {
              "prompt": "Trong 25 lần thử, số lần đúng là 23. Tính độ chính xác theo phần trăm.",
              "answer": "Kết quả là 92 %.",
              "why": "Nhân tỉ số với 100 để đổi sang phần trăm. Ta tính được 23 × 100 ÷ 25 = 92.",
              "checks": [
                {
                  "expr": "23*100/25",
                  "expect": "92"
                }
              ],
              "stars": 2,
              "hints": [
                "Lấy số lần đúng chia cho tổng số lần thử."
              ],
              "ask": {
                "kind": "number",
                "value": 92
              }
            },
            {
              "prompt": "Trong 50 lần thử, số lần đúng là 41. Tính độ chính xác theo phần trăm.",
              "answer": "Kết quả là 82 %.",
              "why": "Nhân tỉ số với 100 để đổi sang phần trăm. Ta tính được 41 × 100 ÷ 50 = 82.",
              "checks": [
                {
                  "expr": "41*100/50",
                  "expect": "82"
                }
              ],
              "stars": 3,
              "hints": [
                "Lấy số lần đúng chia cho tổng số lần thử."
              ],
              "ask": {
                "kind": "number",
                "value": 82
              }
            }
          ]
        },
        {
          "id": "hoc-may-tiep-5",
          "title": "Máy đoán sai bao nhiêu phần trăm?",
          "titleEn": "What percentage is wrong?",
          "summary": "Mỗi dự đoán được chấm đúng hoặc sai. Hai tỉ lệ cộng lại bằng 100% khi có ít nhất một dự đoán.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Đổi ngưỡng và cộng hai ô báo nhầm và bỏ sót.",
          "examples": [
            {
              "prompt": "Máy đoán đúng 17 lần trong 20 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số.",
              "steps": [
                {
                  "claim": "Có 20 − 17 = 3 lần sai.",
                  "why": "Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai."
                },
                {
                  "claim": "Ta tính được (20-17) × 100 ÷ 20 = 15.",
                  "why": "Chia số sai cho tổng số lần rồi nhân 100."
                }
              ],
              "ket": "Kết quả là 15 %.",
              "checks": [
                {
                  "expr": "(20-17)*100/20",
                  "expect": "15"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Máy đoán đúng 10 lần trong 10 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số.",
              "answer": "Kết quả là 0 %.",
              "why": "Chia số sai cho tổng số lần rồi nhân 100. Ta tính được (10-10) × 100 ÷ 10 = 0.",
              "checks": [
                {
                  "expr": "(10-10)*100/10",
                  "expect": "0"
                }
              ],
              "stars": 1,
              "hints": [
                "Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai."
              ],
              "ask": {
                "kind": "number",
                "value": 0
              }
            },
            {
              "prompt": "Máy đoán đúng 21 lần trong 25 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số.",
              "answer": "Kết quả là 16 %.",
              "why": "Chia số sai cho tổng số lần rồi nhân 100. Ta tính được (25-21) × 100 ÷ 25 = 16.",
              "checks": [
                {
                  "expr": "(25-21)*100/25",
                  "expect": "16"
                }
              ],
              "stars": 2,
              "hints": [
                "Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai."
              ],
              "ask": {
                "kind": "number",
                "value": 16
              }
            },
            {
              "prompt": "Máy đoán đúng 60 lần trong 80 lần. Tỉ lệ sai là bao nhiêu phần trăm? Nhập số.",
              "answer": "Kết quả là 25 %.",
              "why": "Chia số sai cho tổng số lần rồi nhân 100. Ta tính được (80-60) × 100 ÷ 80 = 25.",
              "checks": [
                {
                  "expr": "(80-60)*100/80",
                  "expect": "25"
                }
              ],
              "stars": 3,
              "hints": [
                "Lấy số lần dự đoán trừ số lần đúng để tìm số lần sai."
              ],
              "ask": {
                "kind": "number",
                "value": 25
              }
            }
          ]
        }
      ],
      "titleEn": "Percentages"
    },
    {
      "id": "dien-tich",
      "title": "Diện tích",
      "lessons": [
        {
          "id": "tam-giac-thang",
          "title": "Diện tích hình tam giác và hình thang",
          "summary": "Diện tích tam giác bằng một nửa đáy nhân chiều cao. Diện tích hình thang bằng trung bình cộng hai đáy, rồi nhân với chiều cao.",
          "examples": [
            {
              "prompt": "Tam giác có đáy $6$ và chiều cao $4$. Hình thang có hai đáy $3$ và $5$, chiều cao $4$. Tính hai diện tích.",
              "steps": [
                {
                  "claim": "Diện tích tam giác bằng $\\frac{1}{2}\\times 6\\times 4=12$.",
                  "why": "Một nửa tích đáy với chiều cao đúng ứng với đáy đó."
                },
                {
                  "claim": "Diện tích hình thang bằng $\\frac{3+5}{2}\\times 4=16$.",
                  "why": "Trung bình hai đáy là $4$, nhân với chiều cao $4$ được $16$."
                }
              ],
              "ket": "Diện tích tam giác bằng $12$ và diện tích hình thang bằng $16$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*6*4",
                  "expect": "12"
                },
                {
                  "expr": "(3+5)/2*4",
                  "expect": "16"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tam giác đáy $10$ và cao $3$ có diện tích bằng bao nhiêu?",
              "answer": "Diện tích bằng $15$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*10*3",
                  "expect": "15"
                }
              ],
              "why": "Một nửa của tích $10$ với $3$ bằng $15$. Chiều cao phải ứng với đúng đáy đã chọn."
            },
            {
              "prompt": "Hình thang hai đáy $2$ và $6$, cao $5$, có diện tích bằng bao nhiêu?",
              "answer": "Diện tích bằng $20$.",
              "checks": [
                {
                  "expr": "(2+6)/2*5",
                  "expect": "20"
                }
              ],
              "why": "Trung bình hai đáy bằng $4$. Nhân với chiều cao $5$ được $20$."
            },
            {
              "prompt": "Hình chữ nhật $4$ trên $4$ có diện tích bằng bao nhiêu?",
              "answer": "Diện tích bằng $16$.",
              "checks": [
                {
                  "expr": "4*4",
                  "expect": "16"
                }
              ],
              "why": "Hình chữ nhật này có hai kích thước bằng nhau, nên là hình vuông cạnh $4$. Diện tích là bình phương cạnh."
            },
            {
              "prompt": "Hình thang có hai đáy $14$ và $6$, diện tích bằng $50$. Chiều cao bằng bao nhiêu?",
              "answer": "Chiều cao bằng $5$.",
              "checks": [
                {
                  "expr": "2*50/(14+6)",
                  "expect": "5"
                }
              ],
              "why": "Diện tích là $(14+6)\\times h:2=50$, nên $h=50\\times 2:20=5$."
            },
            {
              "prompt": "Bạn Lan tính diện tích hình thang có hai đáy $6$ và $10$, chiều cao $4$ bằng $(6+10)\\times 4=64$. Kết quả đúng là bao nhiêu?",
              "answer": "Diện tích đúng là $32$.",
              "checks": [
                {
                  "expr": "(6+10)*4/2",
                  "expect": "32"
                }
              ],
              "why": "Diện tích hình thang bằng tổng hai đáy nhân chiều cao rồi chia $2$: $(6+10)\\times 4:2=32$. Bạn Lan quên chia $2$ nên ra $64$. Nếu chỉ chia đôi một đáy, tức tính $(6+10:2)\\times 4$, thì ra $44$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$64$",
                  "$44$",
                  "$32$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Area of triangles and trapeziums",
          "figure": "triangle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": "area"
        },
        {
          "id": "hinh-tron-5",
          "title": "Chu vi và diện tích hình tròn",
          "summary": "Ở lớp $5$, lấy $3{,}14$ thay cho hệ số của đường tròn. Bán kính $r$ xentimét thì chu vi là $2\\times 3{,}14\\times r$ xentimét và diện tích là $3{,}14\\times r\\times r$ xentimét vuông.",
          "examples": [
            {
              "prompt": "Hình tròn có bán kính $5$ xentimét. Tính chu vi và diện tích, lấy $3{,}14$.",
              "steps": [
                {
                  "claim": "Chu vi bằng $2\\times 3{,}14\\times 5=31{,}4$ xentimét.",
                  "why": "Nhân đôi bán kính rồi nhân với $3{,}14$. Không thay đường kính vào chỗ bán kính."
                },
                {
                  "claim": "Diện tích bằng $3{,}14\\times 5\\times 5=78{,}5$ xentimét vuông.",
                  "why": "Bình phương bán kính là $25$, rồi nhân với $3{,}14$."
                }
              ],
              "ket": "Chu vi bằng $31{,}4$ xentimét và diện tích bằng $78{,}5$ xentimét vuông.",
              "checks": [
                {
                  "expr": "Rational(314,100)*2*5",
                  "expect": "Rational(157,5)"
                },
                {
                  "expr": "Rational(314,100)*5**2",
                  "expect": "Rational(157,2)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đường kính bằng $10$ xentimét. Bán kính bằng bao nhiêu?",
              "answer": "Bán kính bằng $5$ xentimét.",
              "checks": [
                {
                  "expr": "10/2",
                  "expect": "5"
                }
              ],
              "why": "Bán kính là nửa đường kính. Công thức chu vi và diện tích dùng bán kính."
            },
            {
              "prompt": "Hình tròn bán kính $1$ xentimét, lấy $3{,}14$. Chu vi bằng bao nhiêu?",
              "answer": "Chu vi bằng $6{,}28$ xentimét.",
              "checks": [
                {
                  "expr": "Rational(314,100)*2*1",
                  "expect": "Rational(157,25)"
                }
              ],
              "why": "Nhân $2$ với $3{,}14$ và với bán kính $1$."
            },
            {
              "prompt": "Hình tròn bán kính $3$ xentimét, lấy $3{,}14$. Diện tích bằng bao nhiêu?",
              "answer": "Diện tích bằng $28{,}26$ xentimét vuông.",
              "checks": [
                {
                  "expr": "Rational(314,100)*3**2",
                  "expect": "Rational(1413,50)"
                }
              ],
              "why": "Bình phương bán kính bằng $9$. Nhân $9$ với $3{,}14$."
            },
            {
              "prompt": "Hình tròn có chu vi $31{,}4$ xentimét, lấy $3{,}14$. Bán kính bằng bao nhiêu xentimét?",
              "answer": "Bán kính bằng $5$ xentimét.",
              "checks": [
                {
                  "expr": "Rational(314,10)/(2*Rational(314,100))",
                  "expect": "5"
                }
              ],
              "why": "Chu vi là $2\\times 3{,}14\\times r=31{,}4$, nên $r=31{,}4:6{,}28=5$."
            },
            {
              "prompt": "Bạn Minh tính diện tích hình tròn bán kính $4$ xentimét (lấy $3{,}14$) bằng $3{,}14\\times 4\\times 2=25{,}12$ xentimét vuông. Kết quả đúng là bao nhiêu?",
              "answer": "Diện tích đúng là $50{,}24$ xentimét vuông.",
              "checks": [
                {
                  "expr": "Rational(314,100)*4*4",
                  "expect": "Rational(1256,25)"
                }
              ],
              "why": "Diện tích hình tròn là $3{,}14\\times r\\times r=3{,}14\\times 4\\times 4=50{,}24$ xentimét vuông. Bạn Minh nhân $r$ với $2$ thay vì với $r$, nên ra $25{,}12$. Nếu chỉ tính $3{,}14\\times 4$ thì ra $12{,}56$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$25{,}12$",
                  "$50{,}24$",
                  "$12{,}56$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Circumference and area of a circle",
          "figure": "circle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": "circle"
        }
      ],
      "titleEn": "Area"
    },
    {
      "id": "the-tich",
      "title": "Thể tích hình hộp",
      "lessons": [
        {
          "id": "hop",
          "title": "Thể tích hình hộp chữ nhật",
          "summary": "Hình hộp chữ nhật có ba kích thước $a, b, c$ thì thể tích bằng $a\\times b\\times c$. Đơn vị thể tích là đơn vị dài lập phương, ví dụ xentimét khối.",
          "examples": [
            {
              "prompt": "Hộp có chiều dài $2$ xentimét, chiều rộng $3$ xentimét và chiều cao $4$ xentimét. Thể tích bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Diện tích đáy bằng $2\\times 3=6$ xentimét vuông.",
                  "why": "Đáy là hình chữ nhật. Diện tích đáy nhân với chiều cao ra thể tích."
                },
                {
                  "claim": "Thể tích bằng $6\\times 4=24$ xentimét khối.",
                  "why": "Ba kích thước đều được nhân. Đơn vị là xentimét khối."
                }
              ],
              "ket": "Thể tích bằng $24$ xentimét khối.",
              "checks": [
                {
                  "expr": "2*3*4",
                  "expect": "24"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hình lập phương cạnh $3$ có thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $27$.",
              "checks": [
                {
                  "expr": "3**3",
                  "expect": "27"
                }
              ],
              "why": "Hình lập phương có ba kích thước bằng nhau. Thể tích là lập phương của cạnh."
            },
            {
              "prompt": "Hộp $5\\times 2\\times 2$ có thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $20$.",
              "checks": [
                {
                  "expr": "5*2*2",
                  "expect": "20"
                }
              ],
              "why": "Nhân lần lượt ba kích thước. Diện tích đáy $10$ nhân chiều cao $2$ cũng ra $20$."
            },
            {
              "prompt": "Hộp có thể tích $24$ xentimét khối và chiều cao $4$ xentimét. Diện tích mặt đáy bằng bao nhiêu?",
              "answer": "Diện tích mặt đáy bằng $6$ xentimét vuông.",
              "checks": [
                {
                  "expr": "24/4",
                  "expect": "6"
                }
              ],
              "why": "Thể tích bằng diện tích đáy nhân chiều cao. Lấy $24:4$ được diện tích mặt đáy."
            },
            {
              "prompt": "Một bể hình hộp chữ nhật dài $50$ xentimét, rộng $30$ xentimét, nước cao $20$ xentimét. Biết $1$ lít bằng $1000$ xentimét khối. Bể chứa bao nhiêu lít nước?",
              "answer": "Bể chứa $30$ lít nước.",
              "checks": [
                {
                  "expr": "50*30*20/1000",
                  "expect": "30"
                }
              ],
              "why": "Thể tích nước là $50\\times 30\\times 20=30000$ xentimét khối. Chia cho $1000$ được $30$ lít."
            },
            {
              "prompt": "Bạn Nam tính thể tích hình hộp chữ nhật dài $6$ xentimét, rộng $4$ xentimét, cao $3$ xentimét bằng $6+4+3=13$ xentimét khối. Kết quả đúng là bao nhiêu?",
              "answer": "Thể tích đúng là $72$ xentimét khối.",
              "checks": [
                {
                  "expr": "6*4*3",
                  "expect": "72"
                }
              ],
              "why": "Thể tích hình hộp chữ nhật bằng tích ba kích thước: $6\\times 4\\times 3=72$ xentimét khối. Bạn Nam cộng ba kích thước nên ra $13$. Nếu bỏ chiều cao, chỉ tính $6\\times 4$, thì ra $24$ là diện tích đáy chứ không phải thể tích.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$13$ xentimét khối.",
                  "$24$ xentimét khối.",
                  "$72$ xentimét khối."
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Volume of a cuboid",
          "figure": "rect",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "lap-phuong",
          "title": "Hình lập phương",
          "summary": "Hình lập phương có mười hai cạnh bằng nhau, sáu mặt là hình vuông. Thể tích bằng lập phương cạnh. Diện tích toàn phần bằng sáu lần diện tích một mặt.",
          "examples": [
            {
              "prompt": "Hình lập phương cạnh $4$ xentimét. Tính thể tích và diện tích toàn phần.",
              "steps": [
                {
                  "claim": "Thể tích bằng $4^3=64$ xentimét khối.",
                  "why": "Ba kích thước cùng bằng $4$. Nhân $4\\times 4\\times 4$."
                },
                {
                  "claim": "Một mặt có diện tích $16$, sáu mặt có diện tích $96$ xentimét vuông.",
                  "why": "Mỗi mặt là hình vuông cạnh $4$. Sáu mặt không chồng nhau khi tính diện tích toàn phần."
                }
              ],
              "ket": "Thể tích bằng $64$ xentimét khối và diện tích toàn phần bằng $96$ xentimét vuông.",
              "checks": [
                {
                  "expr": "4**3",
                  "expect": "64"
                },
                {
                  "expr": "6*4**2",
                  "expect": "96"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hình lập phương cạnh $2$ có thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $8$.",
              "checks": [
                {
                  "expr": "2**3",
                  "expect": "8"
                }
              ],
              "why": "Lập phương của $2$ là $8$. Để tính thể tích hình lập phương, lấy tích của ba thừa số đều bằng độ dài cạnh."
            },
            {
              "prompt": "Hình lập phương cạnh $5$ có diện tích một mặt bằng bao nhiêu?",
              "answer": "Diện tích một mặt bằng $25$.",
              "checks": [
                {
                  "expr": "5**2",
                  "expect": "25"
                }
              ],
              "why": "Mỗi mặt là hình vuông. Diện tích một mặt là bình phương cạnh."
            },
            {
              "prompt": "Hình lập phương cạnh $5$ có diện tích toàn phần bằng bao nhiêu?",
              "answer": "Diện tích toàn phần bằng $150$.",
              "checks": [
                {
                  "expr": "6*5**2",
                  "expect": "150"
                }
              ],
              "why": "Sáu mặt vuông, mỗi mặt diện tích $25$. Sáu lần $25$ bằng $150$."
            },
            {
              "prompt": "Hình lập phương có diện tích toàn phần $216$. Cạnh của nó dài bao nhiêu?",
              "answer": "Cạnh dài $6$.",
              "checks": [
                {
                  "expr": "sqrt(216/6)",
                  "expect": "6"
                }
              ],
              "why": "Một mặt có diện tích $216:6=36$. Vì $36=6\\times 6$ nên cạnh dài $6$."
            },
            {
              "prompt": "Bạn Phúc tính diện tích toàn phần của hình lập phương cạnh $3$ bằng $3\\times 3\\times 3=27$. Kết quả đúng là bao nhiêu?",
              "answer": "Diện tích toàn phần đúng là $54$.",
              "checks": [
                {
                  "expr": "6*3**2",
                  "expect": "54"
                }
              ],
              "why": "Diện tích toàn phần bằng sáu lần diện tích một mặt: $6\\times 3\\times 3=54$. Bạn Phúc tính $3\\times 3\\times 3=27$ là thể tích. Nếu chỉ nhân $6\\times 3$ thì ra $18$, quên rằng mỗi mặt có diện tích $3\\times 3$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$27$",
                  "$18$",
                  "$54$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Cubes",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Volume of cuboids"
    },
    {
      "id": "ti-so",
      "title": "Tỉ số, tỉ lệ bản đồ và chuyển động đều",
      "lessons": [
        {
          "id": "ti-so-5",
          "title": "Tỉ số",
          "summary": "Tỉ số của $a$ và $b$, với $b\\neq 0$, viết là $a:b$. Hai tỉ số $a:b$ và $c:d$ bằng nhau khi và chỉ khi $a\\times d=b\\times c$, với điều kiện cả hai số chia đều khác không.",
          "examples": [
            {
              "prompt": "Tỉ số $2:3$ có bằng tỉ số $4:6$ không?",
              "steps": [
                {
                  "claim": "Tích chéo $2\\times 6$ và $3\\times 4$.",
                  "why": "Hai tỉ số bằng nhau khi hai tích chéo bằng nhau."
                },
                {
                  "claim": "Cả hai tích đều bằng $12$, nên hai tỉ số bằng nhau.",
                  "why": "Hiệu hai tích chéo bằng $0$."
                }
              ],
              "ket": "Hai tỉ số bằng nhau.",
              "checks": [
                {
                  "expr": "2*6-3*4",
                  "expect": "0"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tỉ số $3:5$ có bằng $6:10$ không?",
              "answer": "Có, vì hai tích chéo cùng bằng $30$.",
              "checks": [
                {
                  "expr": "3*10-5*6",
                  "expect": "0"
                }
              ],
              "why": "Nhân các số chéo. Hiệu bằng $0$ thì hai tỉ số bằng nhau."
            },
            {
              "prompt": "Cho $4:x=2:5$ và $x\\neq 0$. Tìm $x$.",
              "answer": "Giá trị $x$ bằng $10$.",
              "checks": [
                {
                  "expr": "4*5/2",
                  "expect": "10"
                }
              ],
              "why": "Tích chéo cho $2x=20$. Chia cho $2$ được $10$."
            },
            {
              "prompt": "Tỉ số $8:2$ bằng bao nhiêu?",
              "answer": "Tỉ số bằng $4$.",
              "checks": [
                {
                  "expr": "8/2",
                  "expect": "4"
                }
              ],
              "why": "Chia số đứng trước cho số đứng sau khi số sau khác $0$."
            },
            {
              "prompt": "Tỉ số số bút đỏ và số bút xanh là $3:4$. Có $12$ bút đỏ. Có bao nhiêu bút xanh?",
              "answer": "Có $16$ bút xanh.",
              "checks": [
                {
                  "expr": "12*4/3",
                  "expect": "16"
                }
              ],
              "why": "Cứ $3$ bút đỏ thì có $4$ bút xanh. Vì $12=3\\times 4$ nên số bút xanh là $4\\times 4=16$."
            },
            {
              "prompt": "Bạn Quân giải $3:5=x:20$ như sau: mẫu tăng thêm $20-5=15$ nên tử cũng tăng thêm $15$, được $x=3+15=18$. Giá trị đúng của $x$ là bao nhiêu?",
              "answer": "Giá trị đúng là $x=12$.",
              "checks": [
                {
                  "expr": "3*20/5",
                  "expect": "12"
                }
              ],
              "why": "Hai tỉ số bằng nhau khi hai số cùng được nhân lên với một số: $5\\times 4=20$ nên $x=3\\times 4=12$. Bạn Quân cộng thêm cùng một số vào hai số hạng, cách đó không giữ nguyên tỉ số. Giá trị $15$ chính là hiệu $20-5$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$18$",
                  "$12$",
                  "$15$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Ratios",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "ban-do",
          "title": "Tỉ lệ bản đồ",
          "summary": "Tỉ lệ $1:100\\,000$ nghĩa là $1$ xentimét trên bản đồ ứng với $100\\,000$ xentimét ngoài thực địa. Một kilômét bằng $100\\,000$ xentimét.",
          "examples": [
            {
              "prompt": "Trên bản đồ tỉ lệ $1:100\\,000$, đoạn dài $3$ xentimét. Ngoài thực địa đoạn đó dài bao nhiêu kilômét?",
              "steps": [
                {
                  "claim": "Độ dài thực bằng $3\\times 100\\,000=300\\,000$ xentimét.",
                  "why": "Nhân độ dài trên bản đồ với mẫu tỉ lệ."
                },
                {
                  "claim": "Đổi ra kilômét: $300\\,000:100\\,000=3$ kilômét.",
                  "why": "Một kilômét có $100\\,000$ xentimét."
                }
              ],
              "ket": "Đoạn ngoài thực địa dài $3$ kilômét.",
              "checks": [
                {
                  "expr": "3*100000/100000",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Bản đồ $1:50\\,000$, đoạn trên bản đồ dài $2$ xentimét. Độ dài thực bằng bao nhiêu xentimét?",
              "answer": "Độ dài thực bằng $100\\,000$ xentimét.",
              "checks": [
                {
                  "expr": "2*50000",
                  "expect": "100000"
                }
              ],
              "why": "Nhân độ dài trên bản đồ với $50\\,000$."
            },
            {
              "prompt": "Đổi $100\\,000$ xentimét ra kilômét thì được bao nhiêu?",
              "answer": "Bằng $1$ kilômét.",
              "checks": [
                {
                  "expr": "100000/100000",
                  "expect": "1"
                }
              ],
              "why": "Chia cho $100\\,000$ vì đó là số xentimét trong một kilômét."
            },
            {
              "prompt": "Bản đồ $1:100\\,000$, quãng đường thực $4$ kilômét. Trên bản đồ dài bao nhiêu xentimét?",
              "answer": "Dài $4$ xentimét.",
              "checks": [
                {
                  "expr": "4*100000/100000",
                  "expect": "4"
                }
              ],
              "why": "Bốn kilômét là $400\\,000$ xentimét. Chia cho mẫu tỉ lệ $100\\,000$ được $4$ xentimét."
            },
            {
              "prompt": "Bản đồ tỉ lệ $1:200\\,000$. Hai thành phố cách nhau $7{,}5$ xentimét trên bản đồ. Khoảng cách thực bằng bao nhiêu kilômét?",
              "answer": "Khoảng cách thực là $15$ kilômét.",
              "checks": [
                {
                  "expr": "Rational(15,2)*200000/100000",
                  "expect": "15"
                }
              ],
              "why": "Độ dài thực là $7{,}5\\times 200\\,000=1\\,500\\,000$ xentimét. Đổi ra kilômét thì được $15$."
            },
            {
              "prompt": "Bản đồ có tỉ lệ $1:50\\,000$. Bạn Hà đổi đoạn $3$ xentimét trên bản đồ như sau: $3\\times 50\\,000=150\\,000$ xentimét, chia $1000$ được $150$ kilômét. Độ dài thực đúng là bao nhiêu?",
              "answer": "Độ dài thực đúng là $1{,}5$ kilômét.",
              "checks": [
                {
                  "expr": "3*50000/100000",
                  "expect": "Rational(3,2)"
                }
              ],
              "why": "Một kilômét bằng $100\\,000$ xentimét, nên $150\\,000$ xentimét là $150\\,000:100\\,000=1{,}5$ kilômét. Bạn Hà chia cho $1000$ như khi đổi mét ra kilômét nên ra $150$. Chia cho $10\\,000$ thì ra $15$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$150$ kilômét.",
                  "$15$ kilômét.",
                  "$1{,}5$ kilômét."
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Map scales",
          "figure": "map-scale",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "chuyen-dong",
          "title": "Chuyển động đều",
          "summary": "Chuyển động đều có vận tốc không đổi. Quãng đường bằng vận tốc nhân thời gian. Vận tốc bằng quãng đường chia thời gian.",
          "examples": [
            {
              "prompt": "Một xe đi đều $60$ kilômét trong $2$ giờ. Hỏi trong $3$ giờ xe đi bao nhiêu kilômét?",
              "steps": [
                {
                  "claim": "Vận tốc bằng $60:2=30$ kilômét mỗi giờ.",
                  "why": "Chia quãng đường cho thời gian khi xe đi đều."
                },
                {
                  "claim": "Trong $3$ giờ xe đi $30\\times 3=90$ kilômét.",
                  "why": "Nhân vận tốc với thời gian mới."
                }
              ],
              "ket": "Xe đi $90$ kilômét.",
              "checks": [
                {
                  "expr": "60/2*3",
                  "expect": "90"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Xe đi đều $40$ kilômét mỗi giờ trong $3$ giờ. Quãng đường bằng bao nhiêu?",
              "answer": "Quãng đường bằng $120$ kilômét.",
              "checks": [
                {
                  "expr": "40*3",
                  "expect": "120"
                }
              ],
              "why": "Nhân vận tốc với thời gian."
            },
            {
              "prompt": "Đi $45$ kilômét trong $3$ giờ, đều. Vận tốc bằng bao nhiêu?",
              "answer": "Vận tốc bằng $15$ kilômét mỗi giờ.",
              "checks": [
                {
                  "expr": "45/3",
                  "expect": "15"
                }
              ],
              "why": "Chia quãng đường cho thời gian."
            },
            {
              "prompt": "Vận tốc $20$ kilômét mỗi giờ, quãng đường $80$ kilômét. Thời gian bằng bao nhiêu giờ?",
              "answer": "Thời gian bằng $4$ giờ.",
              "checks": [
                {
                  "expr": "80/20",
                  "expect": "4"
                }
              ],
              "why": "Thời gian bằng quãng đường chia vận tốc, khi vận tốc khác $0$."
            },
            {
              "prompt": "Một xe đi đều $100$ km trong $2$ giờ $30$ phút. Vận tốc của xe bằng bao nhiêu kilômét mỗi giờ?",
              "answer": "Vận tốc bằng $40$ kilômét mỗi giờ.",
              "checks": [
                {
                  "expr": "100/Rational(5,2)",
                  "expect": "40"
                }
              ],
              "why": "Đổi $2$ giờ $30$ phút là $2{,}5$ giờ, nên vận tốc là $100:2{,}5=40$ km/giờ."
            },
            {
              "prompt": "Bạn Dũng tính thời gian xe đi $90$ kilômét với vận tốc $45$ kilômét mỗi giờ bằng $90\\times 45=4050$ giờ. Thời gian đúng là bao nhiêu?",
              "answer": "Thời gian đúng là $2$ giờ.",
              "checks": [
                {
                  "expr": "90/45",
                  "expect": "2"
                }
              ],
              "why": "Thời gian bằng quãng đường chia vận tốc: $90:45=2$ giờ. Bạn Dũng nhân hai số với nhau. Nếu chia ngược, lấy $45:90$, thì ra $0{,}5$ giờ, đó là phần quãng đường đi được trong một giờ chứ không phải thời gian.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$2$ giờ.",
                  "$0{,}5$ giờ.",
                  "$4050$ giờ."
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Uniform motion",
          "figure": "motion-graph",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Ratios, map scales and uniform motion"
    },
    {
      "id": "thoi-gian",
      "title": "Số đo thời gian",
      "lessons": [
        {
          "id": "doi-gio",
          "title": "Đổi số đo thời gian",
          "summary": "Một giờ bằng $60$ phút. Một phút bằng $60$ giây. Đổi giờ ra phút thì nhân với $60$, rồi cộng số phút lẻ.",
          "examples": [
            {
              "prompt": "Đổi $2$ giờ $15$ phút ra phút.",
              "steps": [
                {
                  "claim": "Hai giờ bằng $2\\times 60=120$ phút.",
                  "why": "Mỗi giờ có sáu mươi phút."
                },
                {
                  "claim": "Cộng $15$ phút được $135$ phút.",
                  "why": "Phút lẻ được cộng sau khi đã đổi phần giờ."
                }
              ],
              "ket": "Hai giờ mười lăm phút bằng $135$ phút.",
              "checks": [
                {
                  "expr": "2*60+15",
                  "expect": "135"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đổi $3$ giờ ra phút.",
              "answer": "Bằng $180$ phút.",
              "checks": [
                {
                  "expr": "3*60",
                  "expect": "180"
                }
              ],
              "why": "Nhân số giờ với $60$ vì mỗi giờ có sáu mươi phút."
            },
            {
              "prompt": "Đổi $90$ phút ra giờ và phút.",
              "answer": "Bằng $1$ giờ $30$ phút.",
              "checks": [
                {
                  "expr": "90-60",
                  "expect": "30"
                }
              ],
              "why": "Một giờ lấy $60$ phút. Phần còn lại là số phút lẻ."
            },
            {
              "prompt": "Đổi $2$ phút ra giây.",
              "answer": "Bằng $120$ giây.",
              "checks": [
                {
                  "expr": "2*60",
                  "expect": "120"
                }
              ],
              "why": "Mỗi phút có $60$ giây. Hai phút là hai lần sáu mươi giây."
            },
            {
              "prompt": "Đổi $5400$ giây ra giờ.",
              "answer": "Bằng $1{,}5$ giờ.",
              "checks": [
                {
                  "expr": "Rational(5400,3600)",
                  "expect": "3/2"
                }
              ],
              "why": "Một giờ có $3600$ giây, nên $5400:3600=1{,}5$ giờ."
            },
            {
              "prompt": "Bạn Lan đổi $2{,}5$ giờ ra phút như sau: $2$ giờ là $120$ phút, cộng $5$ phút được $125$ phút. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $150$ phút.",
              "checks": [
                {
                  "expr": "Rational(5,2)*60",
                  "expect": "150"
                }
              ],
              "why": "Phần $0{,}5$ giờ là nửa giờ, tức $30$ phút chứ không phải $5$ phút. Vậy $2{,}5$ giờ là $120+30=150$ phút, hay $2{,}5\\times 60=150$. Bạn Lan đọc $0{,}5$ thành $5$ phút. Nhân $2{,}5$ với $100$ thì ra $250$ là nhầm một giờ với $100$ phút.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$125$ phút.",
                  "$150$ phút.",
                  "$250$ phút."
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Converting units of time",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "khoang-gio",
          "title": "Tính khoảng thời gian",
          "summary": "Khoảng thời gian từ lúc bắt đầu đến lúc kết thúc bằng hiệu hai mốc, sau khi đã đổi về cùng một đơn vị.",
          "examples": [
            {
              "prompt": "Bắt đầu lúc $8$ giờ và kết thúc lúc $10$ giờ $30$ phút. Khoảng thời gian là bao nhiêu phút?",
              "steps": [
                {
                  "claim": "Đổi $8$ giờ thành $480$ phút và $10$ giờ $30$ phút thành $630$ phút.",
                  "why": "Cùng đơn vị phút thì mới trừ được."
                },
                {
                  "claim": "Hiệu bằng $630-480=150$ phút.",
                  "why": "Một trăm năm mươi phút là $2$ giờ $30$ phút."
                }
              ],
              "ket": "Khoảng thời gian là $150$ phút.",
              "checks": [
                {
                  "expr": "(10*60+30)-8*60",
                  "expect": "150"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Từ $7$ giờ đến $9$ giờ là bao nhiêu giờ?",
              "answer": "Là $2$ giờ.",
              "checks": [
                {
                  "expr": "9-7",
                  "expect": "2"
                }
              ],
              "why": "Trừ hai mốc giờ khi cả hai đều là giờ đúng."
            },
            {
              "prompt": "Đổi $150$ phút ra giờ và phút.",
              "answer": "Bằng $2$ giờ $30$ phút.",
              "checks": [
                {
                  "expr": "150//60",
                  "expect": "2"
                }
              ],
              "why": "Chia cho $60$ được số giờ. Phần dư $30$ là số phút."
            },
            {
              "prompt": "Một việc làm từ $14$ giờ đến $14$ giờ $20$ phút. Khoảng thời gian là bao nhiêu phút?",
              "answer": "Là $20$ phút.",
              "checks": [
                {
                  "expr": "(14*60+20)-(14*60)",
                  "expect": "20"
                }
              ],
              "why": "Đổi cả hai mốc ra phút rồi trừ. Phần giờ giống nhau nên chỉ còn $20$ phút."
            },
            {
              "prompt": "Một chuyến tàu khởi hành lúc $22$ giờ $15$ phút và đến nơi lúc $5$ giờ $40$ phút sáng hôm sau. Hành trình dài bao nhiêu phút?",
              "answer": "Hành trình dài $445$ phút.",
              "checks": [
                {
                  "expr": "(24*60-(22*60+15))+(5*60+40)",
                  "expect": "445"
                }
              ],
              "why": "Từ $22$ giờ $15$ phút đến nửa đêm là $105$ phút, từ nửa đêm đến $5$ giờ $40$ phút là $340$ phút. Cộng lại được $445$ phút."
            },
            {
              "prompt": "Bạn Minh tính khoảng thời gian từ $8$ giờ $45$ phút đến $10$ giờ $15$ phút như sau: $10-8=2$ giờ, $45-15=30$ phút, nên là $2$ giờ $30$ phút. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $1$ giờ $30$ phút.",
              "checks": [
                {
                  "expr": "(10*60+15)-(8*60+45)",
                  "expect": "90"
                }
              ],
              "why": "Đổi cả hai mốc ra phút: $10\\times 60+15=615$ và $8\\times 60+45=525$, hiệu là $90$ phút, tức $1$ giờ $30$ phút. Bạn Minh lấy $45-15$, tức trừ số phút của mốc đầu cho số phút của mốc sau, mà không mượn $1$ giờ. Khi mượn $1$ giờ phải đổi thành $60$ phút, nếu đổi thành $100$ phút sẽ ra $1$ giờ $70$ phút.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$2$ giờ $30$ phút.",
                  "$1$ giờ $70$ phút.",
                  "$1$ giờ $30$ phút."
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Working out time intervals",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Measuring time"
    },
    {
      "id": "bieu-do-5",
      "title": "Biểu đồ hình quạt",
      "lessons": [
        {
          "id": "quat-5",
          "title": "Biểu đồ hình quạt",
          "summary": "Cả hình tròn là $360^\\circ$ và là cả nhóm số liệu. Góc quạt của một phần bằng phần đó nhân với $360^\\circ$.",
          "examples": [
            {
              "prompt": "Một phần bằng $25\\%$ cả nhóm. Quạt đó bao nhiêu độ?",
              "steps": [
                {
                  "claim": "Phần $25\\%$ là $\\frac{25}{100}=\\frac{1}{4}$.",
                  "why": "Đổi phần trăm thành phân số của cả nhóm."
                },
                {
                  "claim": "Số đo quạt bằng $\\frac{1}{4}\\times 360=90$ độ.",
                  "why": "Nhân phần đó với một vòng."
                }
              ],
              "ket": "Quạt là $90$ độ.",
              "checks": [
                {
                  "expr": "Rational(25,100)*360",
                  "expect": "90"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một nửa nhóm ứng với quạt bao nhiêu độ?",
              "answer": "Quạt là $180$ độ.",
              "checks": [
                {
                  "expr": "Rational(1,2)*360",
                  "expect": "180"
                }
              ],
              "why": "Một nửa của $360$ độ là $180$ độ."
            },
            {
              "prompt": "Quạt $72$ độ ứng với phần nào của cả nhóm?",
              "answer": "Ứng với $\\frac{1}{5}$ cả nhóm.",
              "checks": [
                {
                  "expr": "Rational(72,360)",
                  "expect": "Rational(1,5)"
                }
              ],
              "why": "Chia số đo quạt cho $360$ độ."
            },
            {
              "prompt": "Hai quạt $90$ độ và $120$ độ. Phần còn lại của hình tròn là bao nhiêu độ?",
              "answer": "Phần còn lại là $150$ độ.",
              "checks": [
                {
                  "expr": "360-90-120",
                  "expect": "150"
                }
              ],
              "why": "Tổng các quạt của một biểu đồ đủ nhóm bằng $360$ độ."
            },
            {
              "prompt": "Một quạt trên biểu đồ hình quạt có góc $108^\\circ$. Quạt đó chiếm bao nhiêu phần trăm cả hình tròn?",
              "answer": "Quạt chiếm $30\\%$.",
              "checks": [
                {
                  "expr": "Rational(108,360)*100",
                  "expect": "30"
                }
              ],
              "why": "Phần của quạt là $108:360=0{,}3$, tức là $30\\%$."
            },
            {
              "prompt": "Bạn Phúc nói quạt chiếm $25\\%$ cả hình tròn thì có góc $25^\\circ$ vì $25\\%$ là $25$. Góc quạt đúng là bao nhiêu?",
              "answer": "Góc quạt đúng là $90^\\circ$.",
              "checks": [
                {
                  "expr": "360*25/100",
                  "expect": "90"
                }
              ],
              "why": "Cả hình tròn là $360^\\circ$ nên $25\\%$ của nó là $360^\\circ\\times\\frac{25}{100}=90^\\circ$. Bạn Phúc lẫn phần trăm với độ. Nếu lấy $25\\%$ của nửa hình tròn, tức $180^\\circ$, thì ra $45^\\circ$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$25^\\circ$",
                  "$90^\\circ$",
                  "$45^\\circ$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Pie charts",
          "figure": "pie",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "doc-quat",
          "title": "Đọc số liệu trên biểu đồ quạt",
          "summary": "Biết cả nhóm và số đo quạt thì số phần tử của quạt bằng cả nhóm nhân với quạt chia cho $360$.",
          "examples": [
            {
              "prompt": "Lớp $40$ bạn, quạt một môn là $90$ độ. Có bao nhiêu bạn chọn môn đó?",
              "steps": [
                {
                  "claim": "Phần của quạt là $90:360=\\frac{1}{4}$.",
                  "why": "Chia số đo quạt cho cả vòng."
                },
                {
                  "claim": "Số bạn bằng $\\frac{1}{4}\\times 40=10$.",
                  "why": "Nhân phần đó với số bạn của cả lớp."
                }
              ],
              "ket": "Có $10$ bạn chọn môn đó.",
              "checks": [
                {
                  "expr": "Rational(90,360)*40",
                  "expect": "10"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Nhóm $20$ bạn, quạt $180$ độ. Quạt đó có bao nhiêu bạn?",
              "answer": "Có $10$ bạn.",
              "checks": [
                {
                  "expr": "Rational(180,360)*20",
                  "expect": "10"
                }
              ],
              "why": "Một nửa vòng là một nửa nhóm."
            },
            {
              "prompt": "Nhóm $30$ bạn, quạt $120$ độ. Quạt đó có bao nhiêu bạn?",
              "answer": "Có $10$ bạn.",
              "checks": [
                {
                  "expr": "Rational(120,360)*30",
                  "expect": "10"
                }
              ],
              "why": "Phần $\\frac{120}{360}$ bằng $\\frac{1}{3}$. Một phần ba của $30$ là $10$."
            },
            {
              "prompt": "Quạt $360$ độ của nhóm $15$ bạn có bao nhiêu bạn?",
              "answer": "Có $15$ bạn.",
              "checks": [
                {
                  "expr": "Rational(360,360)*15",
                  "expect": "15"
                }
              ],
              "why": "Cả hình tròn là cả nhóm."
            },
            {
              "prompt": "Một quạt $90$ độ ứng với $18$ bạn. Cả nhóm có bao nhiêu bạn?",
              "answer": "Cả nhóm có $72$ bạn.",
              "checks": [
                {
                  "expr": "18*360/90",
                  "expect": "72"
                }
              ],
              "why": "Quạt $90$ độ là $\\frac{1}{4}$ hình tròn, nên cả nhóm gấp $4$ lần $18$ bạn, tức $72$ bạn."
            },
            {
              "prompt": "Nhóm có $60$ bạn. Bạn Chi tính số bạn ở quạt $90^\\circ$ bằng $60\\times 90:180=30$ bạn. Số bạn đúng là bao nhiêu?",
              "answer": "Số bạn đúng là $15$ bạn.",
              "checks": [
                {
                  "expr": "60*90/360",
                  "expect": "15"
                }
              ],
              "why": "Cả hình tròn là $360^\\circ$ ứng với cả nhóm, nên quạt $90^\\circ$ có $60\\times 90:360=15$ bạn. Bạn Chi chia cho $180$ là góc của nửa hình tròn. Còn $360:90=4$ chỉ cho biết quạt đó là một phần tư cả hình tròn chứ không phải số bạn.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$30$ bạn.",
                  "$15$ bạn.",
                  "$4$ bạn."
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Reading data from pie charts",
          "figure": "pie",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Pie charts"
    },
    {
      "id": "kinh-te-5",
      "title": "Toán và kinh tế trong đời sống",
      "titleEn": "Everyday maths and economics",
      "lessons": [
        {
          "id": "giam-gia",
          "title": "Giá sau khi giảm",
          "titleEn": "Sale prices",
          "summary": "Giảm 20% nghĩa là bớt 20 trên mỗi 100 đồng giá gốc. Người mua trả 80% giá gốc.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Ba lô giá 150 nghìn đồng, giảm 20%. Phải trả bao nhiêu nghìn đồng?",
              "steps": [
                {
                  "claim": "Phải trả 100% − 20% = 80% giá gốc.",
                  "why": "Giá gốc gồm phần được giảm và phần phải trả. Hai phần cộng lại bằng 100% giá gốc."
                },
                {
                  "claim": "Ta tính được $150\\times (100-20)\\div 100=120$.",
                  "why": "Tìm phần trăm còn phải trả rồi nhân với giá gốc."
                }
              ],
              "ket": "Kết quả là 120 nghìn đồng.",
              "checks": [
                {
                  "expr": "150*(100-20)/100",
                  "expect": "120"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Ba lô giá 80 nghìn đồng, giảm 10%. Phải trả bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 72 nghìn đồng.",
              "why": "Tìm phần trăm còn phải trả rồi nhân với giá gốc. Ta tính được $80\\times (100-10)\\div 100=72$.",
              "checks": [
                {
                  "expr": "80*(100-10)/100",
                  "expect": "72"
                }
              ],
              "stars": 1,
              "hints": [
                "Tìm phần trăm còn phải trả rồi nhân với giá gốc."
              ],
              "ask": {
                "kind": "number",
                "value": 72
              }
            },
            {
              "prompt": "Ba lô giá 120 nghìn đồng, giảm 25%. Phải trả bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 90 nghìn đồng.",
              "why": "Tìm phần trăm còn phải trả rồi nhân với giá gốc. Ta tính được $120\\times (100-25)\\div 100=90$.",
              "checks": [
                {
                  "expr": "120*(100-25)/100",
                  "expect": "90"
                }
              ],
              "stars": 2,
              "hints": [
                "Tìm phần trăm còn phải trả rồi nhân với giá gốc."
              ],
              "ask": {
                "kind": "number",
                "value": 90
              }
            },
            {
              "prompt": "Ba lô giá 350 nghìn đồng, giảm 16%. Phải trả bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 294 nghìn đồng.",
              "why": "Tìm phần trăm còn phải trả rồi nhân với giá gốc. Ta tính được $350\\times (100-16)\\div 100=294$.",
              "checks": [
                {
                  "expr": "350*(100-16)/100",
                  "expect": "294"
                }
              ],
              "stars": 3,
              "hints": [
                "Tìm phần trăm còn phải trả rồi nhân với giá gốc."
              ],
              "ask": {
                "kind": "number",
                "value": 294
              }
            },
            {
              "prompt": "Áo giá 250 nghìn đồng, giảm 20%, rồi giảm tiếp 10% trên giá đã giảm. Phải trả bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 180 nghìn đồng.",
              "checks": [
                {
                  "expr": "250*Rational(80,100)*Rational(90,100)",
                  "expect": "180"
                }
              ],
              "why": "Sau lần giảm đầu còn 250 nhân 80% bằng 200. Lần hai còn 90% của 200, tức 180 nghìn đồng."
            },
            {
              "prompt": "Áo giá 200 nghìn đồng, giảm 15%. Bạn Minh tính số tiền phải trả bằng $200-15=185$ nghìn đồng. Số tiền phải trả đúng là bao nhiêu?",
              "answer": "Số tiền phải trả đúng là 170 nghìn đồng.",
              "checks": [
                {
                  "expr": "200-200*15/100",
                  "expect": "170"
                }
              ],
              "why": "Số tiền được giảm là $200\\times\\frac{15}{100}=30$ nghìn đồng, nên phải trả $200-30=170$ nghìn đồng. Bạn Minh trừ thẳng $15$ như thể giảm $15$ nghìn đồng. Còn $30$ nghìn đồng chỉ là số tiền được giảm.",
              "ask": {
                "kind": "choice",
                "options": [
                  "185 nghìn đồng.",
                  "30 nghìn đồng.",
                  "170 nghìn đồng."
                ],
                "correct": 2
              }
            }
          ]
        },
        {
          "id": "ti-le-chi",
          "title": "Tỉ lệ chi tiêu",
          "titleEn": "Spending shares",
          "summary": "Tỉ lệ chi cho một mục cho biết mục đó chiếm bao nhiêu phần trăm tổng quỹ ban đầu.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Chi 30 nghìn đồng mua giấy từ quỹ 120 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?",
              "steps": [
                {
                  "claim": "Tiền giấy bằng một phần tư quỹ.",
                  "why": "Chia khoản chi cho tổng quỹ dương rồi nhân với 100 để biểu diễn theo phần trăm."
                },
                {
                  "claim": "Ta tính được $30\\div 120\\times 100=25$.",
                  "why": "Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100."
                }
              ],
              "ket": "Kết quả là 25 phần trăm.",
              "checks": [
                {
                  "expr": "30/120*100",
                  "expect": "25"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Chi 20 nghìn đồng mua giấy từ quỹ 100 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?",
              "answer": "Kết quả là 20 phần trăm.",
              "why": "Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100. Ta tính được $20\\div 100\\times 100=20$.",
              "checks": [
                {
                  "expr": "20/100*100",
                  "expect": "20"
                }
              ],
              "stars": 1,
              "hints": [
                "Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100."
              ],
              "ask": {
                "kind": "number",
                "value": 20
              }
            },
            {
              "prompt": "Chi 45 nghìn đồng mua giấy từ quỹ 150 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?",
              "answer": "Kết quả là 30 phần trăm.",
              "why": "Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100. Ta tính được $45\\div 150\\times 100=30$.",
              "checks": [
                {
                  "expr": "45/150*100",
                  "expect": "30"
                }
              ],
              "stars": 2,
              "hints": [
                "Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100."
              ],
              "ask": {
                "kind": "number",
                "value": 30
              }
            },
            {
              "prompt": "Chi 72 nghìn đồng mua giấy từ quỹ 160 nghìn đồng. Tiền giấy chiếm bao nhiêu phần trăm quỹ ban đầu?",
              "answer": "Kết quả là 45 phần trăm.",
              "why": "Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100. Ta tính được $72\\div 160\\times 100=45$.",
              "checks": [
                {
                  "expr": "72/160*100",
                  "expect": "45"
                }
              ],
              "stars": 3,
              "hints": [
                "Lấy tiền giấy chia cho quỹ ban đầu rồi nhân với 100."
              ],
              "ask": {
                "kind": "number",
                "value": 45
              }
            },
            {
              "prompt": "Quỹ 200 nghìn đồng: chi 25% mua giấy, rồi chi 30 nghìn đồng mua bút. Số tiền còn lại chiếm bao nhiêu phần trăm quỹ ban đầu?",
              "answer": "Kết quả là 60 phần trăm.",
              "checks": [
                {
                  "expr": "(200-200*Rational(25,100)-30)/200*100",
                  "expect": "60"
                }
              ],
              "why": "Tiền giấy là 25% của 200, tức 50 nghìn đồng. Còn lại 200 trừ 50 trừ 30 bằng 120 nghìn đồng, chiếm 60 phần trăm quỹ."
            },
            {
              "prompt": "Quỹ có 250 nghìn đồng, chi 50 nghìn đồng mua giấy. Bạn Chi tính $250:50=5$ nên nói tiền giấy chiếm 5% quỹ. Tỉ lệ phần trăm đúng là bao nhiêu?",
              "answer": "Tỉ lệ đúng là 20% quỹ.",
              "checks": [
                {
                  "expr": "Rational(50,250)*100",
                  "expect": "20"
                }
              ],
              "why": "Tiền giấy chiếm $50:250=0{,}2=20\\%$ quỹ. Bạn Chi chia quỹ cho tiền giấy, tức chia ngược số bị chia và số chia, nên ra $5$. Rồi nhân $5$ với $100$ lại ra $500\\%$ là lớn hơn cả quỹ, không thể đúng.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$20\\%$",
                  "$5\\%$",
                  "$500\\%$"
                ],
                "correct": 0
              }
            }
          ]
        }
      ]
    }
  ]
};
