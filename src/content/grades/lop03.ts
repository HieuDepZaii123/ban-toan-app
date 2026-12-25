// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeBook } from "./types.ts";

export const lop03: GradeBook = {
  "grade": 3,
  "band": "tieu-hoc",
  "title": "Số đến 100 000, nhân, một phần mấy, đo lường và hình tròn.",
  "titleEn": "Numbers to 100 000, multiplication, unit fractions, measurement and circles.",
  "chapters": [
    {
      "id": "so-100000",
      "title": "Các số đến 100 000",
      "lessons": [
        {
          "id": "doc-100000",
          "title": "Đọc và viết số đến 100 000",
          "summary": "Số $100\\,000$ là mười chục nghìn. Số có nhiều chữ số gồm hàng chục nghìn, nghìn, trăm, chục và đơn vị.",
          "examples": [
            {
              "prompt": "Viết số gồm $4$ chục nghìn, $5$ nghìn, $3$ chục và $2$ đơn vị.",
              "steps": [
                {
                  "claim": "Bốn chục nghìn là $40\\,000$, năm nghìn là $5\\,000$.",
                  "why": "Mỗi hàng có giá trị riêng. Hàng trăm không có chữ số thì viết $0$."
                },
                {
                  "claim": "Cộng $40\\,000+5\\,000+30+2=45\\,032$.",
                  "why": "Ghép các hàng được số nằm trong phạm vi $100\\,000$."
                }
              ],
              "ket": "Số cần viết là $45\\,032$.",
              "checks": [
                {
                  "expr": "4*10000+5*1000+30+2",
                  "expect": "45032"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Ba chục nghìn bằng bao nhiêu?",
              "answer": "Ba chục nghìn bằng $30\\,000$.",
              "checks": [
                {
                  "expr": "3*10000",
                  "expect": "30000"
                }
              ],
              "why": "Mỗi chục nghìn là $10\\,000$. Ba lần số đó là $30\\,000$."
            },
            {
              "prompt": "Tính $60\\,000+4\\,000$.",
              "answer": "Tổng bằng $64\\,000$.",
              "checks": [
                {
                  "expr": "60000+4000",
                  "expect": "64000"
                }
              ],
              "why": "Sáu chục nghìn thêm bốn nghìn. Các hàng còn lại là $0$."
            },
            {
              "prompt": "Số $100\\,000$ hơn $99\\,999$ bao nhiêu đơn vị?",
              "answer": "Hơn $1$ đơn vị.",
              "checks": [
                {
                  "expr": "100000-99999",
                  "expect": "1"
                }
              ],
              "why": "Số đứng ngay sau $99\\,999$ trong phạm vi đã học là $100\\,000$."
            }
          ],
          "titleEn": "Reading and writing numbers to 100 000",
          "figure": "segment",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "lam-tron-3",
          "title": "Làm tròn số",
          "summary": "Làm tròn đến một hàng: nhìn chữ số ngay bên phải hàng đó. Từ $5$ trở lên thì tăng chữ số của hàng làm tròn. Nhỏ hơn $5$ thì giữ nguyên.",
          "examples": [
            {
              "prompt": "Làm tròn $46$ và $23$ đến hàng chục.",
              "steps": [
                {
                  "claim": "Số $46$ có chữ số đơn vị $6$, nên làm tròn thành $50$.",
                  "why": "Chữ số bên phải hàng chục từ $5$ trở lên thì tăng hàng chục."
                },
                {
                  "claim": "Số $23$ có chữ số đơn vị $3$, nên làm tròn thành $20$.",
                  "why": "Chữ số nhỏ hơn $5$ thì giữ nguyên hàng chục và các hàng bên phải thành $0$."
                }
              ],
              "ket": "Hai số làm tròn thành $50$ và $20$.",
              "checks": [
                {
                  "expr": "round(46,-1)",
                  "expect": "50"
                },
                {
                  "expr": "round(23,-1)",
                  "expect": "20"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Làm tròn $860$ đến hàng trăm.",
              "answer": "Kết quả là $900$.",
              "checks": [
                {
                  "expr": "round(860,-2)",
                  "expect": "900"
                }
              ],
              "why": "Chữ số hàng chục là $6$, nên tăng hàng trăm từ $8$ lên $9$."
            },
            {
              "prompt": "Làm tròn $820$ đến hàng trăm.",
              "answer": "Kết quả là $800$.",
              "checks": [
                {
                  "expr": "round(820,-2)",
                  "expect": "800"
                }
              ],
              "why": "Chữ số hàng chục là $2$, nhỏ hơn $5$, nên giữ hàng trăm."
            },
            {
              "prompt": "Làm tròn $74$ đến hàng chục.",
              "answer": "Kết quả là $70$.",
              "checks": [
                {
                  "expr": "round(74,-1)",
                  "expect": "70"
                }
              ],
              "why": "Chữ số đơn vị là $4$, nên số tròn chục gần nhất theo quy tắc này là $70$."
            }
          ],
          "titleEn": "Rounding numbers",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "so-la-ma",
          "title": "Số La Mã",
          "summary": "Một số La Mã dùng $I$ cho $1$, $V$ cho $5$ và $X$ cho $10$. Chữ đứng sau thì cộng. Chữ nhỏ đứng trước chữ lớn thì trừ.",
          "examples": [
            {
              "prompt": "Số La Mã $XII$ và $IV$ bằng những số nào?",
              "steps": [
                {
                  "claim": "Số $XII$ là $10+1+1=12$.",
                  "why": "Chữ $X$ đứng trước hai chữ $I$. Các chữ sau được cộng thêm."
                },
                {
                  "claim": "Số $IV$ là $5-1=4$.",
                  "why": "Chữ $I$ đứng trước chữ $V$ lớn hơn, nên lấy $5$ trừ $1$."
                }
              ],
              "ket": "Số $XII$ bằng $12$ và số $IV$ bằng $4$.",
              "checks": [
                {
                  "expr": "10+1+1",
                  "expect": "12"
                },
                {
                  "expr": "5-1",
                  "expect": "4"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số La Mã $VI$ bằng bao nhiêu?",
              "answer": "Bằng $6$.",
              "checks": [
                {
                  "expr": "5+1",
                  "expect": "6"
                }
              ],
              "why": "Chữ $I$ đứng sau $V$ nên được cộng. Năm thêm một là sáu."
            },
            {
              "prompt": "Số La Mã $IX$ bằng bao nhiêu?",
              "answer": "Bằng $9$.",
              "checks": [
                {
                  "expr": "10-1",
                  "expect": "9"
                }
              ],
              "why": "Chữ $I$ đứng trước $X$ nên lấy mười trừ một."
            },
            {
              "prompt": "Số La Mã $XV$ bằng bao nhiêu?",
              "answer": "Bằng $15$.",
              "checks": [
                {
                  "expr": "10+5",
                  "expect": "15"
                }
              ],
              "why": "Chữ $V$ đứng sau $X$ nên cộng $10$ với $5$."
            }
          ],
          "titleEn": "Roman numerals",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Numbers to 100 000"
    },
    {
      "id": "so-sanh",
      "title": "So sánh hai số",
      "lessons": [
        {
          "id": "so-lon-hon",
          "title": "So sánh hai số có hai chữ số",
          "summary": "So sánh hàng chục trước. Nếu hàng chục bằng nhau, so sánh hàng đơn vị.",
          "examples": [
            {
              "prompt": "So sánh $25$ và $30$.",
              "steps": [
                {
                  "claim": "Số $25$ có hai chục, số $30$ có ba chục.",
                  "why": "Chữ số bên trái cho biết số chục của mỗi số."
                },
                {
                  "claim": "Vì hai chục ít hơn ba chục nên $25<30$.",
                  "why": "Mọi số có hai chục đều nhỏ hơn số có ba chục."
                }
              ],
              "ket": "Kết quả là $25<30$.",
              "checks": [
                {
                  "expr": "25-30",
                  "expect": "-5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "So sánh $45$ và $38$.",
              "answer": "Kết quả là $45>38$.",
              "checks": [
                {
                  "expr": "45-38",
                  "expect": "7"
                }
              ],
              "why": "Hai số có hàng chục khác nhau nên chỉ cần so sánh hàng chục."
            },
            {
              "prompt": "So sánh $67$ và $67$.",
              "answer": "Kết quả là $67=67$.",
              "checks": [
                {
                  "expr": "67-67",
                  "expect": "0"
                }
              ],
              "why": "Cả hàng chục và hàng đơn vị đều giống nhau."
            },
            {
              "prompt": "So sánh $43$ và $48$.",
              "answer": "Kết quả là $43<48$.",
              "checks": [
                {
                  "expr": "43-48",
                  "expect": "-5"
                }
              ],
              "why": "Hai số cùng hàng chục nên so sánh tiếp hàng đơn vị."
            },
            {
              "prompt": "So sánh $59$ và $62$.",
              "answer": "Kết quả là $59<62$.",
              "why": "Hàng chục $5$ nhỏ hơn hàng chục $6$ nên $59$ nhỏ hơn $62$.",
              "checks": [
                {
                  "expr": "59-62",
                  "expect": "-3"
                }
              ]
            }
          ],
          "titleEn": "Comparing two-digit numbers",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "kien-tra-dang-nhap",
          "title": "Điền dấu so sánh",
          "summary": "Dùng dấu $>$, $<$ hoặc $=$ để viết kết quả so sánh.",
          "examples": [
            {
              "prompt": "Điền dấu thích hợp giữa $5$ và $3$.",
              "steps": [
                {
                  "claim": "Lấy $5-3=2$.",
                  "why": "Hiệu cho biết số đứng trước nhiều hơn bao nhiêu đơn vị."
                },
                {
                  "claim": "Chọn dấu lớn hơn.",
                  "why": "Số đứng trước nhiều hơn số đứng sau hai đơn vị."
                }
              ],
              "ket": "Kết quả là $5>3$.",
              "checks": [
                {
                  "expr": "5-3",
                  "expect": "2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Điền dấu giữa $8$ và $2$.",
              "answer": "Kết quả là $8>2$.",
              "checks": [
                {
                  "expr": "8-2",
                  "expect": "6"
                }
              ],
              "why": "Số đứng trước lớn hơn nên dùng dấu lớn hơn."
            },
            {
              "prompt": "Điền dấu giữa $4$ và $4$.",
              "answer": "Kết quả là $4=4$.",
              "checks": [
                {
                  "expr": "4-4",
                  "expect": "0"
                }
              ],
              "why": "Hai số bằng nhau nên dùng dấu bằng."
            },
            {
              "prompt": "Điền dấu giữa $3$ và $7$.",
              "answer": "Kết quả là $3<7$.",
              "checks": [
                {
                  "expr": "3-7",
                  "expect": "-4"
                }
              ],
              "why": "Số đứng trước nhỏ hơn nên dùng dấu nhỏ hơn."
            },
            {
              "prompt": "Điền dấu giữa $15$ và $9$.",
              "answer": "Kết quả là $15>9$.",
              "why": "Số có hàng chục lớn hơn là số lớn hơn, nên $15$ lớn hơn $9$.",
              "checks": [
                {
                  "expr": "15-9",
                  "expect": "6"
                }
              ]
            }
          ],
          "titleEn": "Choosing a comparison sign",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-3",
          "title": "Láng giềng nào gần hơn?",
          "titleEn": "Which neighbour is closer?",
          "summary": "Trên con đường thẳng, hai nhà gần nhau khi số đo khoảng cách nhỏ. Máy có thể mượn nhãn của nhà gần nhất.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Chọn một láng giềng rồi tăng lên ba. Màu dự đoán có đổi không?",
          "examples": [
            {
              "prompt": "Hai nhà ở mét thứ 2 và 20. Từ mét thứ 8, nhà gần nhất cách bao nhiêu mét?",
              "steps": [
                {
                  "claim": "Hai khoảng cách là 6 m và 12 m.",
                  "why": "Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà."
                },
                {
                  "claim": "Ta tính được (8-2) = 6.",
                  "why": "So sánh hai khoảng cách rồi chọn số nhỏ hơn."
                }
              ],
              "ket": "Kết quả là 6 mét.",
              "checks": [
                {
                  "expr": "(8-2+20-8-Abs((8-2)-(20-8)))/2",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai nhà ở mét thứ 2 và 20. Từ mét thứ 5, nhà gần nhất cách bao nhiêu mét?",
              "answer": "Kết quả là 3 mét.",
              "why": "So sánh hai khoảng cách rồi chọn số nhỏ hơn. Ta tính được (5-2) = 3.",
              "checks": [
                {
                  "expr": "(5-2+20-5-Abs((5-2)-(20-5)))/2",
                  "expect": "3"
                }
              ],
              "stars": 1,
              "hints": [
                "Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà."
              ],
              "ask": {
                "kind": "number",
                "value": 3
              }
            },
            {
              "prompt": "Hai nhà ở mét thứ 2 và 20. Từ mét thứ 14, nhà gần nhất cách bao nhiêu mét?",
              "answer": "Kết quả là 6 mét.",
              "why": "So sánh hai khoảng cách rồi chọn số nhỏ hơn. Ta tính được (20-14) = 6.",
              "checks": [
                {
                  "expr": "(14-2+20-14-Abs((14-2)-(20-14)))/2",
                  "expect": "6"
                }
              ],
              "stars": 2,
              "hints": [
                "Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà."
              ],
              "ask": {
                "kind": "number",
                "value": 6
              }
            },
            {
              "prompt": "Hai nhà ở mét thứ 2 và 20. Từ mét thứ 19, nhà gần nhất cách bao nhiêu mét?",
              "answer": "Kết quả là 1 mét.",
              "why": "So sánh hai khoảng cách rồi chọn số nhỏ hơn. Ta tính được (20-19) = 1.",
              "checks": [
                {
                  "expr": "(19-2+20-19-Abs((19-2)-(20-19)))/2",
                  "expect": "1"
                }
              ],
              "stars": 3,
              "hints": [
                "Trừ vị trí nhỏ khỏi vị trí lớn cho từng nhà."
              ],
              "ask": {
                "kind": "number",
                "value": 1
              }
            }
          ]
        },
        {
          "id": "hoc-may-tiep-3",
          "title": "Bao nhiêu bạn cùng chọn mèo?",
          "titleEn": "How many neighbours vote for cats?",
          "summary": "KNN nhìn vào những hình gần nhất. Trong bài này mỗi hình bỏ một phiếu cho mèo hoặc chó.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Tăng k từ 1 lên 3 rồi xem nhãn dự đoán có đổi không.",
          "examples": [
            {
              "prompt": "Trong 7 hình gần nhất có 2 hình chó. Có bao nhiêu phiếu cho mèo?",
              "steps": [
                {
                  "claim": "Trong bảy hình, bỏ ra hai hình chó.",
                  "why": "Từ số hình đã chọn, bớt đi số hình chó."
                },
                {
                  "claim": "Ta tính được 7-2 = 5.",
                  "why": "Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn."
                }
              ],
              "ket": "Kết quả là 5 phiếu.",
              "checks": [
                {
                  "expr": "7-2",
                  "expect": "5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Trong 3 hình gần nhất có 1 hình chó. Có bao nhiêu phiếu cho mèo?",
              "answer": "Kết quả là 2 phiếu.",
              "why": "Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn. Ta tính được 3-1 = 2.",
              "checks": [
                {
                  "expr": "3-1",
                  "expect": "2"
                }
              ],
              "stars": 1,
              "hints": [
                "Từ số hình đã chọn, bớt đi số hình chó."
              ],
              "ask": {
                "kind": "number",
                "value": 2
              }
            },
            {
              "prompt": "Trong 7 hình gần nhất có 4 hình chó. Có bao nhiêu phiếu cho mèo?",
              "answer": "Kết quả là 3 phiếu.",
              "why": "Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn. Ta tính được 7-4 = 3.",
              "checks": [
                {
                  "expr": "7-4",
                  "expect": "3"
                }
              ],
              "stars": 2,
              "hints": [
                "Từ số hình đã chọn, bớt đi số hình chó."
              ],
              "ask": {
                "kind": "number",
                "value": 3
              }
            },
            {
              "prompt": "Trong 9 hình gần nhất có 3 hình chó. Có bao nhiêu phiếu cho mèo?",
              "answer": "Kết quả là 6 phiếu.",
              "why": "Hai nhóm không trùng nhau và gộp lại vừa đủ số hình đã chọn. Ta tính được 9-3 = 6.",
              "checks": [
                {
                  "expr": "9-3",
                  "expect": "6"
                }
              ],
              "stars": 3,
              "hints": [
                "Từ số hình đã chọn, bớt đi số hình chó."
              ],
              "ask": {
                "kind": "number",
                "value": 6
              }
            }
          ]
        }
      ],
      "titleEn": "Comparing numbers"
    },
    {
      "id": "nhan-chia",
      "title": "Nhân và chia",
      "lessons": [
        {
          "id": "nhan-hai-chu",
          "title": "Nhân số có hai chữ số",
          "summary": "Nhân số có hai chữ số với số có một chữ số: nhân hàng đơn vị trước, có nhớ thì cộng vào hàng chục. Dấu nhân là $\\times$.",
          "examples": [
            {
              "prompt": "Tính $23\\times 4$.",
              "steps": [
                {
                  "claim": "Hàng đơn vị: $3\\times 4=12$, viết $2$ nhớ $1$.",
                  "why": "Tích hàng đơn vị lớn hơn $9$ thì tách thành một chục nhớ và chữ số đơn vị."
                },
                {
                  "claim": "Hàng chục: $2\\times 4+1=9$. Tích bằng $92$.",
                  "why": "Nhớ được cộng vào tích của hàng chục. Kết quả là $92$."
                }
              ],
              "ket": "Tích bằng $92$.",
              "checks": [
                {
                  "expr": "23*4",
                  "expect": "92"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $12\\times 3$.",
              "answer": "Tích bằng $36$.",
              "checks": [
                {
                  "expr": "12*3",
                  "expect": "36"
                }
              ],
              "why": "Ba lần $12$ là $36$. Hàng đơn vị $2\\times 3$ chưa cần nhớ."
            },
            {
              "prompt": "Tính $15\\times 4$.",
              "answer": "Tích bằng $60$.",
              "checks": [
                {
                  "expr": "15*4",
                  "expect": "60"
                }
              ],
              "why": "Bốn lần $15$ bằng $60$. Có thể tính $10\\times 4$ rồi cộng $5\\times 4$."
            },
            {
              "prompt": "Tính $25\\times 4$.",
              "answer": "Tích bằng $100$.",
              "checks": [
                {
                  "expr": "25*4",
                  "expect": "100"
                }
              ],
              "why": "Bốn lần $25$ bằng một trăm."
            }
          ],
          "titleEn": "Multiplying two-digit numbers",
          "figure": "multiplication-model",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "chia-du",
          "title": "Chia hết và phép chia có dư",
          "summary": "Phép chia viết bằng dấu hai chấm. Khi chia không hết, số bị chia bằng thương nhân số chia, rồi cộng số dư. Số dư nhỏ hơn số chia.",
          "examples": [
            {
              "prompt": "Tính $17:5$. Tìm thương và số dư.",
              "steps": [
                {
                  "claim": "Ta có $5\\times 3=15$ và $5\\times 4=20$ lớn hơn $17$.",
                  "why": "Thương là số nguyên lớn nhất sao cho tích chưa vượt số bị chia."
                },
                {
                  "claim": "Vậy thương bằng $3$ và số dư bằng $17-15=2$.",
                  "why": "Số dư phải nhỏ hơn số chia $5$. Kiểm tra lại: $5\\times 3+2=17$."
                }
              ],
              "ket": "Thương bằng $3$ và số dư bằng $2$.",
              "checks": [
                {
                  "expr": "5*3+2",
                  "expect": "17"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $20:6$. Thương và số dư bằng bao nhiêu?",
              "answer": "Thương bằng $3$ và dư $2$.",
              "checks": [
                {
                  "expr": "6*3+2",
                  "expect": "20"
                }
              ],
              "why": "Sáu nhân $3$ bằng $18$, còn dư $2$. Số dư nhỏ hơn số chia."
            },
            {
              "prompt": "Tính $25:4$. Số dư bằng bao nhiêu?",
              "answer": "Thương bằng $6$ và số dư bằng $1$.",
              "checks": [
                {
                  "expr": "25-4*6",
                  "expect": "1"
                }
              ],
              "why": "Bốn nhân $6$ bằng $24$. Hiệu $25-24$ là số dư."
            },
            {
              "prompt": "Tính $18:5$.",
              "answer": "Thương bằng $3$ và dư $3$, vì $5\\times 3+3=18$.",
              "checks": [
                {
                  "expr": "5*3+3",
                  "expect": "18"
                }
              ],
              "why": "Số bị chia bằng thương nhân số chia, rồi cộng số dư."
            }
          ],
          "titleEn": "Exact division and division with remainders",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Multiplication and division"
    },
    {
      "id": "mot-phan",
      "title": "Một phần mấy",
      "lessons": [
        {
          "id": "phan-nho",
          "title": "Một phần hai, một phần ba và một phần tư",
          "summary": "Một phần hai của một số là số đó chia cho $2$. Một phần ba là chia cho $3$. Một phần tư là chia cho $4$.",
          "examples": [
            {
              "prompt": "Một phần hai của $8$ quả táo là bao nhiêu quả?",
              "steps": [
                {
                  "claim": "Một phần hai nghĩa là chia thành $2$ phần bằng nhau.",
                  "why": "Chia đều nhóm táo thành hai phần."
                },
                {
                  "claim": "Mỗi phần có $8:2=4$ quả.",
                  "why": "Hai phần bằng nhau cộng lại đủ $8$ quả."
                }
              ],
              "ket": "Một phần hai của $8$ quả là $4$ quả.",
              "checks": [
                {
                  "expr": "8/2",
                  "expect": "4"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một phần ba của $12$ bằng bao nhiêu?",
              "answer": "Kết quả bằng $4$.",
              "checks": [
                {
                  "expr": "12/3",
                  "expect": "4"
                }
              ],
              "why": "Chia $12$ thành ba phần bằng nhau. Mỗi phần là $4$."
            },
            {
              "prompt": "Một phần tư của $20$ bằng bao nhiêu?",
              "answer": "Kết quả bằng $5$.",
              "checks": [
                {
                  "expr": "20/4",
                  "expect": "5"
                }
              ],
              "why": "Chia $20$ cho $4$. Mỗi phần là $5$."
            },
            {
              "prompt": "Một phần hai của $10$ bằng bao nhiêu?",
              "answer": "Kết quả bằng $5$.",
              "checks": [
                {
                  "expr": "10/2",
                  "expect": "5"
                }
              ],
              "why": "Chia $10$ thành hai phần bằng nhau. Mỗi phần là $5$."
            },
            {
              "prompt": "Một phần năm của $30$ bằng bao nhiêu?",
              "answer": "Kết quả bằng $6$.",
              "checks": [
                {
                  "expr": "30/5",
                  "expect": "6"
                }
              ],
              "why": "Chia $30$ cho $5$. Mỗi phần là $6$."
            }
          ],
          "titleEn": "One half, one third and one quarter",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "phan-lon",
          "title": "Từ một phần năm đến một phần chín",
          "summary": "Một phần năm của một số là số đó chia cho $5$. Cứ tiếp tục như vậy đến một phần chín, là chia cho $9$.",
          "examples": [
            {
              "prompt": "Một phần năm của $20$ và một phần chín của $18$ bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Một phần năm của $20$ là $20:5=4$.",
                  "why": "Chia $20$ thành năm phần bằng nhau."
                },
                {
                  "claim": "Một phần chín của $18$ là $18:9=2$.",
                  "why": "Chia $18$ thành chín phần bằng nhau. Mỗi phần là $2$."
                }
              ],
              "ket": "Hai kết quả lần lượt bằng $4$ và $2$.",
              "checks": [
                {
                  "expr": "20/5",
                  "expect": "4"
                },
                {
                  "expr": "18/9",
                  "expect": "2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một phần sáu của $24$ bằng bao nhiêu?",
              "answer": "Kết quả bằng $4$.",
              "checks": [
                {
                  "expr": "24/6",
                  "expect": "4"
                }
              ],
              "why": "Chia $24$ cho $6$. Mỗi phần là $4$."
            },
            {
              "prompt": "Một phần tám của $16$ bằng bao nhiêu?",
              "answer": "Kết quả bằng $2$.",
              "checks": [
                {
                  "expr": "16/8",
                  "expect": "2"
                }
              ],
              "why": "Chia $16$ cho $8$. Mỗi phần là $2$."
            },
            {
              "prompt": "Một phần bảy của $21$ bằng bao nhiêu?",
              "answer": "Kết quả bằng $3$.",
              "checks": [
                {
                  "expr": "21/7",
                  "expect": "3"
                }
              ],
              "why": "Chia $21$ cho $7$. Mỗi phần là $3$."
            }
          ],
          "titleEn": "From one fifth to one ninth",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Unit fractions"
    },
    {
      "id": "do",
      "title": "Đơn vị đo và chu vi",
      "lessons": [
        {
          "id": "don-vi-do",
          "title": "Đơn vị đo độ dài",
          "summary": "Một đềximét bằng $10$ xentimét. Một mét bằng $10$ đềximét, tức $100$ xentimét. Đổi đơn vị lớn ra đơn vị nhỏ thì nhân.",
          "examples": [
            {
              "prompt": "Đổi $3$ mét ra xentimét và đổi $4$ đềximét ra xentimét.",
              "steps": [
                {
                  "claim": "Ba mét bằng $3\\times 100=300$ xentimét.",
                  "why": "Mỗi mét có một trăm xentimét."
                },
                {
                  "claim": "Bốn đềximét bằng $4\\times 10=40$ xentimét.",
                  "why": "Mỗi đềximét có mười xentimét."
                }
              ],
              "ket": "Ba mét bằng $300$ xentimét và bốn đềximét bằng $40$ xentimét.",
              "checks": [
                {
                  "expr": "3*100",
                  "expect": "300"
                },
                {
                  "expr": "4*10",
                  "expect": "40"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đổi $2$ mét ra xentimét.",
              "answer": "Bằng $200$ xentimét.",
              "checks": [
                {
                  "expr": "2*100",
                  "expect": "200"
                }
              ],
              "why": "Nhân số mét với $100$ vì mỗi mét có một trăm xentimét."
            },
            {
              "prompt": "Đổi $500$ xentimét ra mét bằng $500:100$.",
              "answer": "Bằng $5$ mét.",
              "checks": [
                {
                  "expr": "500/100",
                  "expect": "5"
                }
              ],
              "why": "Một mét có $100$ xentimét. Chia số xentimét cho $100$."
            },
            {
              "prompt": "Đoạn $1$ mét nối với đoạn $20$ xentimét. Cả đoạn dài bao nhiêu xentimét?",
              "answer": "Dài $120$ xentimét.",
              "checks": [
                {
                  "expr": "100+20",
                  "expect": "120"
                }
              ],
              "why": "Đổi mét ra xentimét trước khi cộng."
            }
          ],
          "titleEn": "Units of length",
          "figure": "segment",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "chu-vi-3",
          "title": "Chu vi hình chữ nhật",
          "summary": "Hình chữ nhật dài $a$ và rộng $b$ có chu vi $(a+b)\\times 2$. Chu vi là độ dài đi hết một vòng quanh hình.",
          "examples": [
            {
              "prompt": "Hình chữ nhật dài $5$ xentimét và rộng $3$ xentimét. Chu vi bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Một chiều dài và một chiều rộng cộng được $5+3=8$.",
                  "why": "Đi nửa vòng qua một cạnh dài và một cạnh ngắn."
                },
                {
                  "claim": "Chu vi bằng $8\\times 2=16$ xentimét.",
                  "why": "Hình có hai cặp cạnh như vậy, nên nhân đôi."
                }
              ],
              "ket": "Chu vi bằng $16$ xentimét.",
              "checks": [
                {
                  "expr": "(5+3)*2",
                  "expect": "16"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hình vuông cạnh $4$ xentimét có chu vi bằng bao nhiêu?",
              "answer": "Chu vi bằng $16$ xentimét.",
              "checks": [
                {
                  "expr": "4*4",
                  "expect": "16"
                }
              ],
              "why": "Hình vuông có bốn cạnh bằng nhau. Chu vi bằng bốn lần một cạnh."
            },
            {
              "prompt": "Hình chữ nhật dài $9$ và rộng $2$ có diện tích bằng bao nhiêu?",
              "answer": "Diện tích bằng $18$.",
              "checks": [
                {
                  "expr": "9*2",
                  "expect": "18"
                }
              ],
              "why": "Diện tích là số ô vuông phủ kín hình, tính bằng dài nhân rộng."
            },
            {
              "prompt": "Hình chữ nhật dài $6$ và rộng $1$ có chu vi bằng bao nhiêu?",
              "answer": "Chu vi bằng $14$.",
              "checks": [
                {
                  "expr": "(6+1)*2",
                  "expect": "14"
                }
              ],
              "why": "Cộng dài với rộng được $7$, rồi nhân $2$."
            }
          ],
          "titleEn": "Perimeter of a rectangle",
          "figure": "rect",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Units of measurement and perimeter"
    },
    {
      "id": "hinh-3",
      "title": "Trung điểm, hình tròn và bảng số liệu",
      "lessons": [
        {
          "id": "trung-diem",
          "title": "Trung điểm của đoạn thẳng",
          "summary": "Trung điểm chia đoạn thẳng thành hai đoạn bằng nhau. Nếu cả đoạn dài $d$ thì mỗi đoạn nhỏ dài $d:2$.",
          "examples": [
            {
              "prompt": "Đoạn $AB$ dài $8$ xentimét. Trung điểm $M$ cách $A$ bao nhiêu xentimét?",
              "steps": [
                {
                  "claim": "Trung điểm nằm chính giữa $A$ và $B$.",
                  "why": "Hai đoạn $AM$ và $MB$ bằng nhau."
                },
                {
                  "claim": "Độ dài $AM$ bằng $8:2=4$ xentimét.",
                  "why": "Chia độ dài cả đoạn cho $2$."
                }
              ],
              "ket": "Điểm $M$ cách $A$ đúng $4$ xentimét.",
              "checks": [
                {
                  "expr": "8/2",
                  "expect": "4"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đoạn dài $12$ xentimét. Trung điểm chia mỗi phần dài bao nhiêu?",
              "answer": "Mỗi phần dài $6$ xentimét.",
              "checks": [
                {
                  "expr": "12/2",
                  "expect": "6"
                }
              ],
              "why": "Hai phần bằng nhau. Chia độ dài cả đoạn cho $2$."
            },
            {
              "prompt": "Mỗi đoạn từ đầu mút đến trung điểm dài $5$ xentimét. Cả đoạn dài bao nhiêu?",
              "answer": "Cả đoạn dài $10$ xentimét.",
              "checks": [
                {
                  "expr": "5*2",
                  "expect": "10"
                }
              ],
              "why": "Hai phần bằng nhau cộng lại thành cả đoạn."
            },
            {
              "prompt": "Đoạn $10$ xentimét, trung điểm $M$. Đoạn còn lại sau $AM$ dài bao nhiêu?",
              "answer": "Dài $5$ xentimét.",
              "checks": [
                {
                  "expr": "10-5",
                  "expect": "5"
                }
              ],
              "why": "Đoạn còn lại bằng nửa kia, cũng là cả đoạn trừ một nửa."
            }
          ],
          "titleEn": "The midpoint of a line segment",
          "figure": "segment",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hinh-tron-3",
          "title": "Hình tròn: tâm và bán kính",
          "summary": "Hình tròn có một tâm. Bán kính là đoạn từ tâm đến một điểm trên đường cong. Đường kính đi qua tâm và dài gấp đôi bán kính.",
          "examples": [
            {
              "prompt": "Hình tròn có bán kính $5$ xentimét. Đường kính dài bao nhiêu?",
              "steps": [
                {
                  "claim": "Đường kính gồm hai bán kính nối tiếp.",
                  "why": "Đường kính đi qua tâm và chạm đường cong ở hai đầu."
                },
                {
                  "claim": "Đường kính bằng $5\\times 2=10$ xentimét.",
                  "why": "Gấp đôi bán kính. Không dùng số $3{,}14$ ở bài nhận biết này."
                }
              ],
              "ket": "Đường kính dài $10$ xentimét.",
              "checks": [
                {
                  "expr": "5*2",
                  "expect": "10"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đường kính $14$ xentimét. Bán kính bằng bao nhiêu?",
              "answer": "Bán kính bằng $7$ xentimét.",
              "checks": [
                {
                  "expr": "14/2",
                  "expect": "7"
                }
              ],
              "why": "Bán kính là một nửa đường kính."
            },
            {
              "prompt": "Bán kính $6$ xentimét. Đường kính bằng bao nhiêu?",
              "answer": "Đường kính bằng $12$ xentimét.",
              "checks": [
                {
                  "expr": "6*2",
                  "expect": "12"
                }
              ],
              "why": "Đường kính gấp đôi bán kính."
            },
            {
              "prompt": "Đường kính dài $8$ xentimét. Bán kính của hình tròn đó bằng bao nhiêu?",
              "answer": "Bán kính bằng $4$ xentimét.",
              "checks": [
                {
                  "expr": "8/2",
                  "expect": "4"
                }
              ],
              "why": "Bán kính là nửa đường kính. Phép $8:2$ cho độ dài bán kính."
            }
          ],
          "titleEn": "Circles: centre and radius",
          "figure": "circle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "bang-so-lieu",
          "title": "Bảng số liệu",
          "summary": "Bảng số liệu xếp số theo hàng và cột. Muốn biết cả bảng thì cộng các số. Ô lớn nhất là số lớn nhất trong bảng.",
          "examples": [
            {
              "prompt": "Ba lớp có $20$, $25$ và $30$ bạn. Cả ba lớp có bao nhiêu bạn, và lớp nào đông nhất?",
              "steps": [
                {
                  "claim": "Tổng bằng $20+25+30=75$ bạn.",
                  "why": "Cộng đủ ba ô của bảng. Không bỏ một lớp nào."
                },
                {
                  "claim": "Số lớn nhất là $30$, nên lớp thứ ba đông nhất.",
                  "why": "So sánh ba số trong cùng một cột số bạn."
                }
              ],
              "ket": "Cả ba lớp có $75$ bạn và lớp đông nhất có $30$ bạn.",
              "checks": [
                {
                  "expr": "20+25+30",
                  "expect": "75"
                },
                {
                  "expr": "Max(20,25,30)",
                  "expect": "30"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Bảng ghi $4$, $7$ và $9$. Tổng bằng bao nhiêu?",
              "answer": "Tổng bằng $20$.",
              "checks": [
                {
                  "expr": "4+7+9",
                  "expect": "20"
                }
              ],
              "why": "Cộng lần lượt các ô của bảng."
            },
            {
              "prompt": "Trong các số $12$, $8$ và $15$, số lớn nhất là số nào?",
              "answer": "Số lớn nhất là $15$.",
              "checks": [
                {
                  "expr": "Max(12,8,15)",
                  "expect": "15"
                }
              ],
              "why": "Ô có số lớn nhất là ô nổi bật của bảng khi hỏi giá trị cao nhất."
            },
            {
              "prompt": "Ô $14$ hơn ô $9$ bao nhiêu?",
              "answer": "Hơn $5$.",
              "checks": [
                {
                  "expr": "14-9",
                  "expect": "5"
                }
              ],
              "why": "Hiệu hai ô trong cùng bảng cho phần chênh lệch."
            }
          ],
          "titleEn": "Data tables",
          "figure": "bar",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Midpoints, circles and data tables"
    },
    {
      "id": "kha-nang",
      "title": "Khả năng xảy ra",
      "lessons": [
        {
          "id": "chan-chan",
          "title": "Chắc chắn, có thể và không thể",
          "summary": "Số liệu giả định. Một việc chắc chắn xảy ra khi mọi kết quả đều thuận. Một việc không thể xảy ra khi không có kết quả thuận nào. Còn lại là việc có thể xảy ra.",
          "examples": [
            {
              "prompt": "Túi chỉ có $5$ viên bi đỏ. Rút một viên. Việc được bi đỏ thuộc loại nào? Việc được bi xanh thuộc loại nào?",
              "steps": [
                {
                  "claim": "Cả $5$ viên đều đỏ, nên được bi đỏ là việc chắc chắn.",
                  "why": "Mọi kết quả đều là bi đỏ. Không còn kết quả khác."
                },
                {
                  "claim": "Không có bi xanh, nên được bi xanh là việc không thể.",
                  "why": "Không có kết quả thuận nào thì việc không xảy ra."
                }
              ],
              "ket": "Được bi đỏ là chắc chắn. Được bi xanh là không thể.",
              "checks": [
                {
                  "expr": "5/5",
                  "expect": "1"
                },
                {
                  "expr": "0/5",
                  "expect": "0"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số liệu giả định. Túi có $3$ bi đỏ và $2$ bi xanh. Rút một bi đỏ là việc gì?",
              "answer": "Đó là việc có thể xảy ra.",
              "checks": [
                {
                  "expr": "Rational(3,5)",
                  "expect": "3/5"
                }
              ],
              "why": "Có bi đỏ nên việc xảy ra được, nhưng không phải viên nào cũng đỏ nên chưa chắc chắn."
            },
            {
              "prompt": "Gieo một xúc xắc cân đối. Ra một số từ $1$ đến $6$ là việc gì?",
              "answer": "Đó là việc chắc chắn.",
              "checks": [
                {
                  "expr": "6/6",
                  "expect": "1"
                }
              ],
              "why": "Cả sáu mặt đều là một số từ $1$ đến $6$. Mọi kết quả đều thuận."
            },
            {
              "prompt": "Túi chỉ có bi đỏ. Rút được bi xanh là việc gì?",
              "answer": "Đó là việc không thể xảy ra.",
              "checks": [
                {
                  "expr": "0/4",
                  "expect": "0"
                }
              ],
              "why": "Không có bi xanh nên không có kết quả thuận."
            }
          ],
          "titleEn": "Certain, possible and impossible",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "so-kha-nang",
          "title": "So sánh hai khả năng",
          "summary": "Số liệu giả định. Khi rút ngẫu nhiên một viên, việc nào có nhiều viên thuận hơn thì dễ xảy ra hơn.",
          "examples": [
            {
              "prompt": "Túi có $4$ bi đỏ và $1$ bi xanh. Việc nào dễ xảy ra hơn khi rút một viên?",
              "steps": [
                {
                  "claim": "Bi đỏ nhiều hơn bi xanh: $4>1$.",
                  "why": "So sánh số viên của mỗi màu trong cùng một túi."
                },
                {
                  "claim": "Vậy rút được bi đỏ dễ hơn rút được bi xanh.",
                  "why": "Nhiều kết quả thuận hơn thì khả năng xảy ra lớn hơn."
                }
              ],
              "ket": "Rút được bi đỏ dễ xảy ra hơn.",
              "checks": [
                {
                  "expr": "4-1",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số liệu giả định. Túi có $2$ bi đỏ và $6$ bi xanh. Màu nào dễ được rút hơn?",
              "answer": "Bi xanh dễ được rút hơn.",
              "checks": [
                {
                  "expr": "6-2",
                  "expect": "4"
                }
              ],
              "why": "Sáu lớn hơn hai, nên bi xanh có nhiều kết quả thuận hơn."
            },
            {
              "prompt": "Túi có $3$ bi đỏ và $3$ bi xanh. Hai việc rút đỏ và rút xanh có cùng khả năng không?",
              "answer": "Có, hai việc cùng khả năng.",
              "checks": [
                {
                  "expr": "3-3",
                  "expect": "0"
                }
              ],
              "why": "Hai màu có cùng số viên thì không màu nào dễ hơn."
            },
            {
              "prompt": "Túi có $1$ bi đỏ và $8$ bi xanh. Hiệu số bi xanh trừ bi đỏ bằng bao nhiêu?",
              "answer": "Hiệu bằng $7$, nên bi xanh dễ được rút hơn.",
              "checks": [
                {
                  "expr": "8-1",
                  "expect": "7"
                }
              ],
              "why": "Hiệu dương cho biết số bi của màu đứng trước dấu trừ nhiều hơn số bi của màu đứng sau."
            }
          ],
          "titleEn": "Comparing two likelihoods",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Likelihood"
    },
    {
      "id": "da-dang",
      "title": "Đa dạng toán học",
      "lessons": [
        {
          "id": "buoc-dao-ham",
          "title": "Thay số đối vào hàm số",
          "summary": "Với số thực $x$, thay từng chỗ có $x$ bằng $(-x)$ rồi rút gọn.",
          "examples": [
            {
              "prompt": "Cho $f(x)=x^2$. Chứng minh $f(-x)=f(x)$.",
              "steps": [
                {
                  "claim": "Thay vào công thức được $f(-x)=(-x)^2$.",
                  "why": "Dấu ngoặc cho biết ta bình phương toàn bộ số đối."
                },
                {
                  "claim": "Tích $(-x)(-x)$ bằng $x^2$.",
                  "why": "Hai thừa số cùng đổi dấu nên tích giữ nguyên."
                }
              ],
              "ket": "Vậy $f(-x)=f(x)$ với mọi số thực $x$.",
              "checks": [
                {
                  "expr": "(-x)**2",
                  "expect": "x**2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cho $g(x)=x^2+3$. Tính $g(-x)$.",
              "answer": "Kết quả là $x^2+3$.",
              "checks": [
                {
                  "expr": "(-x)**2+3",
                  "expect": "x**2+3"
                }
              ],
              "why": "Bình phương của hai số đối nhau bằng nhau."
            },
            {
              "prompt": "Cho $h(x)=x^2+x$. Tính $h(-x)$.",
              "answer": "Kết quả là $x^2-x$.",
              "checks": [
                {
                  "expr": "(-x)**2+(-x)",
                  "expect": "x**2-x"
                }
              ],
              "why": "Phần bình phương giữ nguyên, còn số hạng bậc nhất đổi dấu."
            },
            {
              "prompt": "Cho $k(x)=2x$. Tính $k(-x)$.",
              "answer": "Kết quả là $-2x$.",
              "checks": [
                {
                  "expr": "2*(-x)",
                  "expect": "-2*x"
                }
              ],
              "why": "Nhân hai với số đối cho số đối của tích ban đầu."
            },
            {
              "prompt": "Cho $m(x)=x^3-x$. Tính $m(-x)$.",
              "answer": "Kết quả là $-x^3+x$.",
              "why": "Thay $x$ bằng $-x$ rồi khai triển. Ta tính được $(-x)^3-(-x)=-x^3+x$.",
              "checks": [
                {
                  "expr": "(-2)**3-(-2)",
                  "expect": "-6"
                }
              ]
            }
          ],
          "titleEn": "Substituting the opposite input",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "trung-vi-phat-so",
          "title": "Trung bình và phương sai",
          "summary": "Phương sai của cả bộ số là trung bình cộng các bình phương độ lệch so với trung bình.",
          "examples": [
            {
              "prompt": "Tính trung bình và phương sai của $2,4,6$.",
              "steps": [
                {
                  "claim": "Trung bình bằng $(2+4+6)/3=4$.",
                  "why": "Cộng ba giá trị rồi chia cho số giá trị."
                },
                {
                  "claim": "Các độ lệch là $-2,0,2$ nên tổng bình phương độ lệch bằng $8$.",
                  "why": "Bình phương từng độ lệch trước khi cộng để các dấu không triệt tiêu nhau."
                }
              ],
              "ket": "Trung bình bằng $4$ và phương sai bằng $8/3$.",
              "checks": [
                {
                  "expr": "(2+4+6)/3",
                  "expect": "4"
                },
                {
                  "expr": "(4+0+4)/3",
                  "expect": "8/3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính trung bình và phương sai của $1,2,3$.",
              "answer": "Trung bình bằng $2$ và phương sai bằng $2/3$.",
              "checks": [
                {
                  "expr": "(1+2+3)/3",
                  "expect": "2"
                },
                {
                  "expr": "(1+0+1)/3",
                  "expect": "2/3"
                }
              ],
              "why": "Hai giá trị ngoài cùng cách trung bình một đơn vị."
            },
            {
              "prompt": "Tính trung bình và phương sai của $5,5,5$.",
              "answer": "Trung bình bằng $5$ và phương sai bằng $0$.",
              "checks": [
                {
                  "expr": "(5+5+5)/3",
                  "expect": "5"
                },
                {
                  "expr": "(5-5)**2",
                  "expect": "0"
                }
              ],
              "why": "Mọi giá trị đều bằng trung bình nên mọi độ lệch đều bằng không."
            },
            {
              "prompt": "Tính trung bình và phương sai của $2,6$.",
              "answer": "Trung bình bằng $4$ và phương sai bằng $4$.",
              "checks": [
                {
                  "expr": "(2+6)/2",
                  "expect": "4"
                },
                {
                  "expr": "(4+4)/2",
                  "expect": "4"
                }
              ],
              "why": "Hai giá trị đều cách trung bình hai đơn vị."
            },
            {
              "prompt": "Tính trung bình và phương sai của $1;3;5$.",
              "answer": "Trung bình bằng $3$ và phương sai bằng $\\frac{8}{3}$.",
              "why": "Độ lệch so với trung bình là $-2;0;2$, nên phương sai là $\\frac{4+0+4}{3}=\\frac{8}{3}$.",
              "checks": [
                {
                  "expr": "((1-3)**2+(3-3)**2+(5-3)**2)/3",
                  "expect": "8/3"
                }
              ]
            }
          ],
          "titleEn": "Mean and variance",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Further mathematics"
    },
    {
      "id": "kinh-te-3",
      "title": "Toán và kinh tế trong đời sống",
      "titleEn": "Everyday maths and economics",
      "lessons": [
        {
          "id": "tien-thua",
          "title": "Tính tiền trả lại",
          "titleEn": "Checking change",
          "summary": "Khi mua nhiều món cùng giá, tính tiền cả nhóm trước rồi tìm tiền thừa.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Đưa 50 nghìn đồng mua 3 quyển vở, mỗi quyển 8 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?",
              "steps": [
                {
                  "claim": "Tiền vở là 3 × 8 = 24 nghìn đồng.",
                  "why": "Tiền mua hàng và tiền thừa cộng lại bằng số tiền đã đưa."
                },
                {
                  "claim": "Ta tính được $50-3\\times 8=26$.",
                  "why": "Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa."
                }
              ],
              "ket": "Kết quả là 26 nghìn đồng.",
              "checks": [
                {
                  "expr": "50-3*8",
                  "expect": "26"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đưa 20 nghìn đồng mua 2 quyển vở, mỗi quyển 6 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 8 nghìn đồng.",
              "why": "Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa. Ta tính được $20-2\\times 6=8$.",
              "checks": [
                {
                  "expr": "20-2*6",
                  "expect": "8"
                }
              ],
              "stars": 1,
              "hints": [
                "Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa."
              ],
              "ask": {
                "kind": "number",
                "value": 8
              }
            },
            {
              "prompt": "Đưa 50 nghìn đồng mua 4 quyển vở, mỗi quyển 9 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 14 nghìn đồng.",
              "why": "Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa. Ta tính được $50-4\\times 9=14$.",
              "checks": [
                {
                  "expr": "50-4*9",
                  "expect": "14"
                }
              ],
              "stars": 2,
              "hints": [
                "Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa."
              ],
              "ask": {
                "kind": "number",
                "value": 14
              }
            },
            {
              "prompt": "Đưa 100 nghìn đồng mua 7 quyển vở, mỗi quyển 8 nghìn đồng. Được trả lại bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 44 nghìn đồng.",
              "why": "Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa. Ta tính được $100-7\\times 8=44$.",
              "checks": [
                {
                  "expr": "100-7*8",
                  "expect": "44"
                }
              ],
              "stars": 3,
              "hints": [
                "Nhân số vở với đơn giá rồi trừ tổng đó khỏi số tiền đã đưa."
              ],
              "ask": {
                "kind": "number",
                "value": 44
              }
            },
            {
              "prompt": "Đưa 100 nghìn đồng mua 3 quyển vở giá 12 nghìn đồng mỗi quyển và 2 cái bút giá 7 nghìn đồng mỗi cái. Được trả lại bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 50 nghìn đồng.",
              "why": "Tính tiền vở và tiền bút rồi trừ khỏi số tiền đưa. Ta tính được $100-3\\times 12-2\\times 7=50$.",
              "checks": [
                {
                  "expr": "100-3*12-2*7",
                  "expect": "50"
                }
              ]
            }
          ]
        },
        {
          "id": "chia-deu",
          "title": "Chia đều tiền vật liệu",
          "titleEn": "Sharing material costs",
          "summary": "Khi góp đều, mỗi bạn trả một phần bằng nhau của tổng chi phí.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Vật liệu hết 36 nghìn đồng. Có 4 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?",
              "steps": [
                {
                  "claim": "Có 4 phần góp bằng nhau.",
                  "why": "Cộng các phần bằng nhau sẽ thu lại toàn bộ tiền vật liệu."
                },
                {
                  "claim": "Ta tính được $36\\div 4=9$.",
                  "why": "Chia tổng số tiền cho số bạn cùng góp."
                }
              ],
              "ket": "Kết quả là 9 nghìn đồng.",
              "checks": [
                {
                  "expr": "36/4",
                  "expect": "9"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Vật liệu hết 20 nghìn đồng. Có 5 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 4 nghìn đồng.",
              "why": "Chia tổng số tiền cho số bạn cùng góp. Ta tính được $20\\div 5=4$.",
              "checks": [
                {
                  "expr": "20/5",
                  "expect": "4"
                }
              ],
              "stars": 1,
              "hints": [
                "Chia tổng số tiền cho số bạn cùng góp."
              ],
              "ask": {
                "kind": "number",
                "value": 4
              }
            },
            {
              "prompt": "Vật liệu hết 42 nghìn đồng. Có 7 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 6 nghìn đồng.",
              "why": "Chia tổng số tiền cho số bạn cùng góp. Ta tính được $42\\div 7=6$.",
              "checks": [
                {
                  "expr": "42/7",
                  "expect": "6"
                }
              ],
              "stars": 2,
              "hints": [
                "Chia tổng số tiền cho số bạn cùng góp."
              ],
              "ask": {
                "kind": "number",
                "value": 6
              }
            },
            {
              "prompt": "Vật liệu hết 72 nghìn đồng. Có 8 bạn góp đều. Mỗi bạn góp bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 9 nghìn đồng.",
              "why": "Chia tổng số tiền cho số bạn cùng góp. Ta tính được $72\\div 8=9$.",
              "checks": [
                {
                  "expr": "72/8",
                  "expect": "9"
                }
              ],
              "stars": 3,
              "hints": [
                "Chia tổng số tiền cho số bạn cùng góp."
              ],
              "ask": {
                "kind": "number",
                "value": 9
              }
            },
            {
              "prompt": "Vật liệu hết 84 nghìn đồng, nhà trường hỗ trợ 24 nghìn đồng. Có 6 bạn góp đều phần còn lại. Mỗi bạn góp bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 10 nghìn đồng.",
              "why": "Trừ phần nhà trường hỗ trợ rồi chia đều cho số bạn. Ta tính được $(84-24): 6=10$.",
              "checks": [
                {
                  "expr": "(84-24)/6",
                  "expect": "10"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
