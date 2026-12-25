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
          "summary": "Muốn làm tròn đến một hàng, nhìn chữ số ngay bên phải hàng đó. Từ $5$ trở lên thì tăng chữ số của hàng làm tròn. Nhỏ hơn $5$ thì giữ nguyên. Thay các chữ số bên phải hàng làm tròn bằng $0$.",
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
            },
            {
              "prompt": "Làm tròn $46\\,720$ đến hàng nghìn.",
              "answer": "Kết quả là $47\\,000$.",
              "checks": [
                {
                  "expr": "round(46720,-3)",
                  "expect": "47000"
                }
              ],
              "why": "Hàng trăm là $7$ nên tăng hàng nghìn từ $6$ lên $7$ và thay ba chữ số bên phải bằng $0$."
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
        },
        {
          "id": "cong-tru-100000",
          "title": "Cộng và trừ trong phạm vi 100 000",
          "summary": "Đặt các chữ số cùng hàng thẳng cột. Tính từ hàng đơn vị sang trái, nhớ khi cộng và đổi một đơn vị hàng cao hơn khi trừ cần mượn.",
          "examples": [
            {
              "prompt": "Tính $26845+15736$.",
              "steps": [
                {
                  "claim": "Cộng hàng đơn vị: $5+6=11$, viết một nhớ một.",
                  "why": "Mười đơn vị đổi thành một chục."
                },
                {
                  "claim": "Cộng hàng chục: $4+3+1=8$. Cộng hàng trăm: $8+7=15$, viết năm nhớ một.",
                  "why": "Mười trăm đổi thành một nghìn."
                },
                {
                  "claim": "Cộng hàng nghìn: $6+5+1=12$, viết hai nhớ một. Cộng hàng chục nghìn: $2+1+1=4$.",
                  "why": "Ghép các chữ số kết quả theo đúng thứ tự hàng."
                }
              ],
              "ket": "Tổng bằng $42581$.",
              "checks": [
                {
                  "expr": "26845+15736",
                  "expect": "42581"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $23500+12400$.",
              "answer": "Tổng bằng $35900$.",
              "checks": [
                {
                  "expr": "23500+12400",
                  "expect": "35900"
                }
              ],
              "why": "Cộng từng hàng từ phải sang trái.",
              "stars": 1
            },
            {
              "prompt": "Tính $42000-17500$.",
              "answer": "Hiệu bằng $24500$.",
              "checks": [
                {
                  "expr": "42000-17500",
                  "expect": "24500"
                }
              ],
              "why": "Đổi đơn vị ở hàng cao hơn khi chữ số hàng đang trừ không đủ.",
              "stars": 2
            },
            {
              "prompt": "Kho có $25000$ quyển vở, nhận thêm $12000$ quyển rồi xuất $8500$ quyển. Kho còn bao nhiêu quyển?",
              "answer": "Kho còn $28500$ quyển.",
              "checks": [
                {
                  "expr": "25000+12000-8500",
                  "expect": "28500"
                }
              ],
              "why": "Tính số vở sau khi nhận thêm rồi trừ số vở đã xuất.",
              "stars": 3,
              "hints": [
                "Số vở đã xuất phải bớt khỏi số vở có sau khi nhận thêm."
              ]
            }
          ],
          "titleEn": "Addition and subtraction to 100 000",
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
        },
        {
          "id": "bieu-thuc-3",
          "title": "Tính giá trị biểu thức",
          "summary": "Thực hiện phép nhân và chia trước phép cộng và trừ. Nếu có dấu ngoặc thì tính trong ngoặc trước. Các phép tính cùng mức ưu tiên được thực hiện từ trái sang phải.",
          "examples": [
            {
              "prompt": "Tính $24+6\\times 3$.",
              "steps": [
                {
                  "claim": "Tính tích $6\\times 3=18$.",
                  "why": "Biểu thức không có dấu ngoặc nên ta nhân trước khi cộng."
                },
                {
                  "claim": "Cộng $24+18=42$.",
                  "why": "Thay tích vừa tính bằng $18$ thì chỉ còn phép cộng."
                }
              ],
              "ket": "Kết quả bằng $42$.",
              "checks": [
                {
                  "expr": "24+6*3",
                  "expect": "42"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $12+4\\times 5$.",
              "answer": "Kết quả bằng $32$.",
              "checks": [
                {
                  "expr": "12+4*5",
                  "expect": "32"
                }
              ],
              "why": "Nhân bốn với năm trước rồi cộng thêm mười hai.",
              "stars": 1
            },
            {
              "prompt": "Tính $(12+4)\\times 5$.",
              "answer": "Kết quả bằng $80$.",
              "checks": [
                {
                  "expr": "(12+4)*5",
                  "expect": "80"
                }
              ],
              "why": "Tính tổng trong ngoặc trước rồi nhân với năm.",
              "stars": 2
            },
            {
              "prompt": "Có ba hộp, mỗi hộp tám bút và thêm năm bút rời. Có tất cả bao nhiêu bút?",
              "answer": "Có tất cả $29$ bút.",
              "checks": [
                {
                  "expr": "3*8+5",
                  "expect": "29"
                }
              ],
              "why": "Nhân số hộp với số bút mỗi hộp rồi cộng số bút rời.",
              "stars": 3,
              "hints": [
                "Tính số bút trong ba hộp trước, chưa tính bút rời."
              ]
            }
          ],
          "titleEn": "Evaluating expressions",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "nhan-chia-100000",
          "title": "Nhân và chia số có nhiều chữ số cho số có một chữ số",
          "summary": "Khi nhân, tính từ hàng đơn vị sang trái và nhớ nếu cần. Khi chia, tính từ hàng cao nhất sang phải, hạ lần lượt từng chữ số.",
          "examples": [
            {
              "prompt": "Tính $12345\\times 3$.",
              "steps": [
                {
                  "claim": "Nhân hàng đơn vị: $5\\times3=15$, viết năm nhớ một. Nhân hàng chục: $4\\times3+1=13$, viết ba nhớ một.",
                  "why": "Mỗi mười đơn vị đổi thành một đơn vị ở hàng bên trái."
                },
                {
                  "claim": "Nhân hàng trăm: $3\\times3+1=10$, viết không nhớ một. Nhân hàng nghìn: $2\\times3+1=7$, hàng chục nghìn: $1\\times3=3$.",
                  "why": "Ghép các chữ số từ trái sang phải để đọc kết quả."
                }
              ],
              "ket": "Tích bằng $37035$.",
              "checks": [
                {
                  "expr": "12345*3",
                  "expect": "37035"
                }
              ]
            },
            {
              "prompt": "Tính $86424:4$.",
              "steps": [
                {
                  "claim": "Lấy tám chia bốn được hai. Hạ sáu, chia bốn được một, dư hai.",
                  "why": "Bắt đầu chia từ hàng chục nghìn."
                },
                {
                  "claim": "Hạ bốn được hai mươi tư, chia bốn được sáu. Hạ hai, chia bốn được không, dư hai. Hạ bốn được hai mươi tư, chia bốn được sáu.",
                  "why": "Viết cả chữ số không ở thương để giữ đúng giá trị hàng."
                }
              ],
              "ket": "Thương bằng $21606$.",
              "checks": [
                {
                  "expr": "86424/4",
                  "expect": "21606"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $12034\\times2$.",
              "answer": "Tích bằng $24068$.",
              "checks": [
                {
                  "expr": "12034*2",
                  "expect": "24068"
                }
              ],
              "why": "Nhân lần lượt từng chữ số với hai, bắt đầu từ hàng đơn vị.",
              "stars": 1
            },
            {
              "prompt": "Tính $72515:5$.",
              "answer": "Thương bằng $14503$.",
              "checks": [
                {
                  "expr": "72515/5",
                  "expect": "14503"
                }
              ],
              "why": "Chia từ trái sang phải và giữ chữ số không ở hàng chục của thương.",
              "stars": 2
            },
            {
              "prompt": "Ba kho mỗi kho có $12450$ kilôgam gạo. Chia đều toàn bộ gạo cho năm điểm nhận. Mỗi điểm nhận bao nhiêu kilôgam?",
              "answer": "Mỗi điểm nhận $7470$ kilôgam.",
              "checks": [
                {
                  "expr": "3*12450/5",
                  "expect": "7470"
                }
              ],
              "why": "Tính tổng khối lượng ba kho rồi chia đều cho năm điểm nhận.",
              "stars": 3,
              "hints": [
                "Gộp gạo của cả ba kho rồi mới chia thành năm phần bằng nhau."
              ]
            }
          ],
          "titleEn": "Multiplication and division to 100 000",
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
      "title": "Đo độ dài, chu vi, diện tích và thời gian",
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
              "prompt": "Hình chữ nhật dài $9$ xentimét và rộng $2$ xentimét có diện tích bằng bao nhiêu?",
              "answer": "Diện tích bằng $18$ xentimét vuông.",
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
        },
        {
          "id": "dien-tich-3",
          "title": "Diện tích hình chữ nhật và hình vuông",
          "summary": "Mỗi ô vuông cạnh một xentimét có diện tích một xentimét vuông. Đo hai cạnh của hình chữ nhật cùng đơn vị rồi nhân chiều dài với chiều rộng. Với hình vuông, nhân độ dài một cạnh với chính nó.",
          "examples": [
            {
              "prompt": "Hình chữ nhật dài sáu xentimét, rộng bốn xentimét. Tính diện tích.",
              "steps": [
                {
                  "claim": "Mỗi hàng có sáu ô vuông cạnh một xentimét.",
                  "why": "Mỗi ô chiếm một xentimét dọc theo cạnh dài sáu xentimét."
                },
                {
                  "claim": "Có bốn hàng nên tính $6\\times4=24$.",
                  "why": "Chiều rộng bốn xentimét vừa đủ cho bốn hàng ô vuông giống nhau."
                }
              ],
              "ket": "Diện tích bằng $24$ xentimét vuông.",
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
              "prompt": "Hình vuông cạnh năm xentimét có diện tích bao nhiêu xentimét vuông?",
              "answer": "Diện tích bằng $25$ xentimét vuông.",
              "checks": [
                {
                  "expr": "5*5",
                  "expect": "25"
                }
              ],
              "why": "Hình vuông có chiều dài và chiều rộng đều bằng năm xentimét.",
              "stars": 1
            },
            {
              "prompt": "Hình chữ nhật dài tám xentimét, rộng ba xentimét có diện tích bao nhiêu xentimét vuông?",
              "answer": "Diện tích bằng $24$ xentimét vuông.",
              "checks": [
                {
                  "expr": "8*3",
                  "expect": "24"
                }
              ],
              "why": "Nhân chiều dài với chiều rộng để đếm số ô vuông.",
              "stars": 2
            },
            {
              "prompt": "Hai hình vuông cạnh ba xentimét không chồng lên nhau. Tổng diện tích bằng bao nhiêu xentimét vuông?",
              "answer": "Tổng diện tích bằng $18$ xentimét vuông.",
              "checks": [
                {
                  "expr": "2*3*3",
                  "expect": "18"
                }
              ],
              "why": "Tính diện tích một hình vuông rồi nhân đôi kết quả.",
              "stars": 3,
              "hints": [
                "Đếm số ô vuông trong một hình rồi tính cho cả hai hình."
              ]
            }
          ],
          "titleEn": "Area of rectangles and squares",
          "figure": "rect",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "thoi-gian-3",
          "title": "Đọc giờ và tính thời gian",
          "summary": "Một giờ có sáu mươi phút. Có thể đếm số phút từ thời điểm bắt đầu đến thời điểm kết thúc.",
          "examples": [
            {
              "prompt": "Buổi đọc sách bắt đầu lúc tám giờ mười phút và kết thúc lúc tám giờ bốn mươi phút. Buổi đọc kéo dài bao nhiêu phút?",
              "steps": [
                {
                  "claim": "Cả hai mốc đều tính từ tám giờ.",
                  "why": "Cả hai mốc đều sau tám giờ và trước chín giờ."
                },
                {
                  "claim": "Thời gian đọc sách là $40-10=30$ phút.",
                  "why": "Bỏ mười phút trước lúc bắt đầu ra khỏi bốn mươi phút kể từ tám giờ."
                }
              ],
              "ket": "Buổi đọc kéo dài $30$ phút.",
              "checks": [
                {
                  "expr": "40-10",
                  "expect": "30"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai giờ bằng bao nhiêu phút?",
              "answer": "Hai giờ bằng $120$ phút.",
              "checks": [
                {
                  "expr": "2*60",
                  "expect": "120"
                }
              ],
              "why": "Mỗi giờ có sáu mươi phút nên nhân hai với sáu mươi.",
              "stars": 1
            },
            {
              "prompt": "Từ chín giờ bốn mươi lăm đến mười giờ mười lăm là bao nhiêu phút?",
              "answer": "Khoảng thời gian này dài $30$ phút.",
              "checks": [
                {
                  "expr": "60-45+15",
                  "expect": "30"
                }
              ],
              "why": "Từ chín giờ bốn mươi lăm đến mười giờ là $15$ phút. Cộng thêm $15$ phút nữa được $30$ phút.",
              "stars": 2
            },
            {
              "prompt": "Một tiết học kéo dài ba mươi lăm phút và nghỉ mười phút. Tổng thời gian bằng bao nhiêu phút?",
              "answer": "Tổng thời gian bằng $45$ phút.",
              "checks": [
                {
                  "expr": "35+10",
                  "expect": "45"
                }
              ],
              "why": "Cộng thời gian học với thời gian nghỉ để tìm tổng số phút.",
              "stars": 3,
              "hints": [
                "Hai khoảng thời gian nối tiếp nhau và đều tính bằng phút."
              ]
            }
          ],
          "titleEn": "Reading clocks and elapsed time",
          "figure": "clock",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Length, perimeter, area and time"
    },
    {
      "id": "dai-luong-3",
      "title": "Khối lượng và dung tích",
      "lessons": [
        {
          "id": "khoi-luong-3",
          "title": "Gam và kilôgam",
          "summary": "Một kilôgam bằng một nghìn gam. Đổi về cùng đơn vị trước khi cộng hoặc trừ.",
          "examples": [
            {
              "prompt": "Một túi gạo nặng hai kilôgam và một túi nặng năm trăm gam. Cả hai nặng bao nhiêu gam?",
              "steps": [
                {
                  "claim": "Đổi hai kilôgam thành $2000$ gam.",
                  "why": "Mỗi kilôgam có một nghìn gam, nên hai kilôgam có hai nghìn gam."
                },
                {
                  "claim": "Cộng $2000+500=2500$ gam.",
                  "why": "Cả hai túi đã được tính bằng gam nên có thể cộng trực tiếp."
                }
              ],
              "ket": "Hai túi nặng tất cả $2500$ gam.",
              "checks": [
                {
                  "expr": "2000+500",
                  "expect": "2500"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Ba kilôgam bằng bao nhiêu gam?",
              "answer": "Ba kilôgam bằng $3000$ gam.",
              "checks": [
                {
                  "expr": "3*1000",
                  "expect": "3000"
                }
              ],
              "why": "Mỗi kilôgam bằng một nghìn gam.",
              "stars": 1
            },
            {
              "prompt": "Một túi nặng tám trăm gam, lấy ra hai trăm gam. Còn bao nhiêu gam?",
              "answer": "Trong túi còn $600$ gam.",
              "checks": [
                {
                  "expr": "800-200",
                  "expect": "600"
                }
              ],
              "why": "Lấy khối lượng ban đầu trừ khối lượng đã lấy.",
              "stars": 2
            },
            {
              "prompt": "Hai túi mỗi túi nặng năm trăm gam. Tổng khối lượng bằng bao nhiêu kilôgam?",
              "answer": "Hai túi nặng $1$ kilôgam.",
              "checks": [
                {
                  "expr": "2*500/1000",
                  "expect": "1"
                }
              ],
              "why": "Hai túi nặng một nghìn gam, bằng một kilôgam.",
              "stars": 3,
              "hints": [
                "Gộp hai túi rồi đổi từ gam sang kilôgam."
              ]
            }
          ],
          "titleEn": "Grams and kilograms",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "dung-tich-3",
          "title": "Lít và mililít",
          "summary": "Một lít bằng một nghìn mililít. Đổi về cùng đơn vị trước khi tính.",
          "examples": [
            {
              "prompt": "Một bình có một lít nước, rót ra hai trăm mililít. Còn bao nhiêu mililít?",
              "steps": [
                {
                  "claim": "Đổi một lít thành $1000$ mililít.",
                  "why": "Một lít gồm một nghìn mililít."
                },
                {
                  "claim": "Tính $1000-200=800$ mililít.",
                  "why": "Lấy lượng nước ban đầu trừ lượng đã rót."
                }
              ],
              "ket": "Còn $800$ mililít.",
              "checks": [
                {
                  "expr": "1000-200",
                  "expect": "800"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai lít bằng bao nhiêu mililít?",
              "answer": "Bằng $2000$ mililít.",
              "checks": [
                {
                  "expr": "2*1000",
                  "expect": "2000"
                }
              ],
              "why": "Mỗi lít bằng một nghìn mililít."
            },
            {
              "prompt": "Hai cốc chứa lần lượt hai trăm và ba trăm mililít. Tổng là bao nhiêu mililít?",
              "answer": "Bằng $500$ mililít.",
              "checks": [
                {
                  "expr": "200+300",
                  "expect": "500"
                }
              ],
              "why": "Cộng hai lượng nước cùng đơn vị."
            },
            {
              "prompt": "Có một lít nước chia đều vào bốn cốc. Mỗi cốc có bao nhiêu mililít?",
              "answer": "Mỗi cốc có $250$ mililít.",
              "checks": [
                {
                  "expr": "1000/4",
                  "expect": "250"
                }
              ],
              "why": "Đổi một lít thành một nghìn mililít rồi chia đều cho bốn.",
              "hints": [
                "Một lít có bao nhiêu mililít? Chia lượng đó làm bốn phần bằng nhau."
              ]
            }
          ],
          "titleEn": "Litres and millilitres",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Mass and capacity"
    },
    {
      "id": "hinh-3",
      "title": "Trung điểm, hình tròn, góc và bảng số liệu",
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
          "summary": "Bảng số liệu xếp số theo hàng và cột. Muốn tìm tổng số lượng của các nhóm không trùng nhau và cùng đơn vị thì cộng các số tương ứng. Khi so sánh, chỉ xét các ô cùng loại và cùng đơn vị.",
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
        },
        {
          "id": "goc-vuong-3",
          "title": "Góc vuông và góc không vuông",
          "summary": "Dùng ê ke để nhận biết góc vuông: đặt đỉnh góc vuông của ê ke trùng đỉnh góc cần kiểm tra, rồi so hai cạnh.",
          "examples": [
            {
              "prompt": "Một hình chữ nhật có bao nhiêu góc vuông?",
              "steps": [
                {
                  "claim": "Dùng ê ke kiểm tra từng góc của hình chữ nhật.",
                  "why": "Hai cạnh của ê ke phải lần lượt nằm dọc theo hai cạnh của góc cần kiểm tra."
                },
                {
                  "claim": "Đếm được bốn góc vuông.",
                  "why": "Ở cả bốn đỉnh, hai cạnh của hình đều khớp với hai cạnh góc vuông của ê ke."
                }
              ],
              "ket": "Hình chữ nhật có $4$ góc vuông.",
              "checks": [
                {
                  "expr": "4*1",
                  "expect": "4"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một hình vuông có bao nhiêu góc vuông?",
              "answer": "Hình vuông có $4$ góc vuông.",
              "checks": [
                {
                  "expr": "4*1",
                  "expect": "4"
                }
              ],
              "why": "Mỗi góc của hình vuông đều khớp với góc vuông của ê ke.",
              "stars": 1
            },
            {
              "prompt": "Hai hình chữ nhật rời nhau có tất cả bao nhiêu góc vuông?",
              "answer": "Hai hình có $8$ góc vuông.",
              "checks": [
                {
                  "expr": "2*4",
                  "expect": "8"
                }
              ],
              "why": "Mỗi hình có bốn góc vuông.",
              "stars": 2
            },
            {
              "prompt": "Một hình có ba góc, trong đó chỉ một góc vuông. Có bao nhiêu góc không vuông?",
              "answer": "Có $2$ góc không vuông.",
              "checks": [
                {
                  "expr": "3-1",
                  "expect": "2"
                }
              ],
              "why": "Lấy tổng số góc trừ số góc vuông.",
              "stars": 3,
              "hints": [
                "Bớt góc vuông khỏi tổng số góc của hình."
              ]
            }
          ],
          "titleEn": "Right and non-right angles",
          "figure": "angle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Midpoints, circles, angles and data tables"
    },
    {
      "id": "kha-nang",
      "title": "Khả năng xảy ra",
      "lessons": [
        {
          "id": "chan-chan",
          "title": "Chắc chắn, có thể và không thể",
          "summary": "Khi rút một viên từ túi chỉ có bi đỏ, ta chắc chắn lấy được bi đỏ và không thể lấy được bi xanh. Nếu có cả hai màu, ta có thể lấy được bi xanh.",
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
          "summary": "Khi các viên bi cùng kích thước được trộn đều trong túi, màu có nhiều viên hơn sẽ dễ được rút hơn.",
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
      "title": "Ôn tập phép tính",
      "lessons": [
        {
          "id": "on-cong-ba-chu",
          "title": "Cộng các số có ba chữ số",
          "summary": "Đặt các chữ số cùng hàng thẳng cột. Cộng từ phải sang trái và nhớ sang hàng kế bên khi tổng ở một hàng từ mười trở lên.",
          "examples": [
            {
              "prompt": "Tính $125+234$ bằng cách cộng theo từng hàng.",
              "steps": [
                {
                  "claim": "Cộng hàng đơn vị được $5+4=9$.",
                  "why": "Cả hai chữ số ở cột ngoài cùng bên phải đều đếm số đơn vị."
                },
                {
                  "claim": "Cộng hàng chục được $2+3=5$, hàng trăm được $1+2=3$.",
                  "why": "Ghép ba trăm, năm chục và chín đơn vị lại được $359$."
                }
              ],
              "ket": "Kết quả bằng $359$.",
              "checks": [
                {
                  "expr": "125+234",
                  "expect": "359"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $213+145$.",
              "answer": "Kết quả bằng $358$.",
              "checks": [
                {
                  "expr": "213+145",
                  "expect": "358"
                }
              ],
              "why": "Cộng lần lượt được tám đơn vị, năm chục và ba trăm."
            },
            {
              "prompt": "Tính $320+150$.",
              "answer": "Kết quả bằng $470$.",
              "checks": [
                {
                  "expr": "320+150",
                  "expect": "470"
                }
              ],
              "why": "Hai số cùng có hàng đơn vị là $0$. Cộng $32$ chục với $15$ chục được $47$ chục."
            },
            {
              "prompt": "Tính $405+218$.",
              "answer": "Kết quả bằng $623$.",
              "checks": [
                {
                  "expr": "405+218",
                  "expect": "623"
                }
              ],
              "why": "Ở hàng đơn vị, $5+8=13$ nên viết $3$ và nhớ $1$ chục. Hàng chục được $0+1+1=2$.",
              "hints": [
                "Ở hàng đơn vị, cộng năm với tám rồi nhớ sang hàng chục."
              ]
            }
          ],
          "titleEn": "Adding three-digit numbers",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "on-tru-ba-chu",
          "title": "Trừ các số có ba chữ số",
          "summary": "Đặt thẳng cột rồi trừ từng hàng từ phải sang trái. Nếu một hàng chưa đủ để trừ, đổi một đơn vị ở hàng kế bên trái lấy mười đơn vị ở hàng đó.",
          "examples": [
            {
              "prompt": "Tính $456-123$.",
              "steps": [
                {
                  "claim": "Trừ hàng đơn vị được $6-3=3$, hàng chục được $5-2=3$.",
                  "why": "Trong mỗi cột, chỉ trừ các chữ số cùng hàng."
                },
                {
                  "claim": "Trừ hàng trăm được $4-1=3$.",
                  "why": "Ba trăm, ba chục và ba đơn vị hợp thành $333$. Cộng lại $333+123=456$."
                }
              ],
              "ket": "Kết quả bằng $333$.",
              "checks": [
                {
                  "expr": "456-123",
                  "expect": "333"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $678-245$.",
              "answer": "Kết quả bằng $433$.",
              "checks": [
                {
                  "expr": "678-245",
                  "expect": "433"
                }
              ],
              "why": "Trừ từ phải sang trái được ba đơn vị, ba chục và bốn trăm."
            },
            {
              "prompt": "Tính $900-350$.",
              "answer": "Kết quả bằng $550$.",
              "checks": [
                {
                  "expr": "900-350",
                  "expect": "550"
                }
              ],
              "why": "Đổi một trăm lấy mười chục. Trừ năm chục còn năm chục, trừ ba trăm còn năm trăm."
            },
            {
              "prompt": "Tính $712-208$.",
              "answer": "Kết quả bằng $504$.",
              "checks": [
                {
                  "expr": "712-208",
                  "expect": "504"
                }
              ],
              "why": "Đổi một chục lấy mười đơn vị. Lấy $12-8=4$ ở hàng đơn vị, hàng chục còn $0$.",
              "hints": [
                "Hàng đơn vị chưa đủ để trừ. Hãy đổi một chục thành mười đơn vị."
              ]
            }
          ],
          "titleEn": "Subtracting three-digit numbers",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Arithmetic review"
    },
    {
      "id": "logic",
      "title": "Giải toán thực hành",
      "lessons": [
        {
          "id": "so-sanh-hieu",
          "title": "Tìm phần chênh lệch",
          "summary": "Muốn biết một nhóm nhiều hơn nhóm kia bao nhiêu, lấy số lớn trừ số bé.",
          "examples": [
            {
              "prompt": "Lan có $80$ tem, Mai có $35$ tem. Lan nhiều hơn Mai bao nhiêu tem?",
              "steps": [
                {
                  "claim": "Đổi một chục của $80$ thành mười đơn vị, còn bảy chục.",
                  "why": "Để trừ năm đơn vị, ta đổi một chục thành mười đơn vị."
                },
                {
                  "claim": "Trừ hàng đơn vị được $10-5=5$, hàng chục được $7-3=4$.",
                  "why": "Phần nhiều hơn cộng lại với số tem của Mai phải bằng số tem của Lan. Ta có $45+35=80$."
                }
              ],
              "ket": "Lan nhiều hơn Mai $45$ tem.",
              "checks": [
                {
                  "expr": "80-35",
                  "expect": "45"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hộp có $92$ viên bi đỏ và $41$ viên bi xanh. Số bi đỏ nhiều hơn số bi xanh bao nhiêu viên?",
              "answer": "Bi đỏ nhiều hơn $51$ viên.",
              "checks": [
                {
                  "expr": "92-41",
                  "expect": "51"
                }
              ],
              "why": "Ghép mỗi viên bi xanh với một viên bi đỏ, còn lại $92-41=51$ viên bi đỏ."
            },
            {
              "prompt": "Có $125$ ghế cho $100$ khán giả, mỗi người ngồi một ghế. Thừa bao nhiêu ghế?",
              "answer": "Thừa $25$ ghế.",
              "checks": [
                {
                  "expr": "125-100",
                  "expect": "25"
                }
              ],
              "why": "Một trăm ghế đã có người ngồi, còn $125-100=25$ ghế trống."
            },
            {
              "prompt": "Đội A được $300$ điểm, đội B được $120$ điểm. Đội B cần thêm bao nhiêu điểm để bằng đội A?",
              "answer": "Đội B cần thêm $180$ điểm.",
              "checks": [
                {
                  "expr": "300-120",
                  "expect": "180"
                }
              ],
              "why": "Muốn biết đội thua cần thêm bao nhiêu điểm để hòa, tính $300-120=180$.",
              "hints": [
                "Đặt hai số điểm cạnh nhau rồi tìm phần còn thiếu của đội B."
              ]
            }
          ],
          "titleEn": "Finding differences",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "tim-phan-con-lai",
          "title": "Tìm số lượng còn lại",
          "summary": "Muốn tìm số còn lại, lấy số ban đầu trừ đi số đã dùng hoặc đã bán.",
          "examples": [
            {
              "prompt": "Một giỏ có $48$ quả cam, đã bán $16$ quả. Hỏi còn bao nhiêu quả cam?",
              "steps": [
                {
                  "claim": "Ta cần bớt đi $16$ quả đã bán.",
                  "why": "Giỏ có $48$ quả lúc đầu. Mỗi quả bán đi làm số cam trong giỏ giảm một quả."
                },
                {
                  "claim": "Số cam còn lại là $48-16=32$ quả.",
                  "why": "Gộp $32$ quả còn lại với $16$ quả đã bán thì vừa đủ $48$ quả ban đầu."
                }
              ],
              "ket": "Giỏ còn $32$ quả cam.",
              "checks": [
                {
                  "expr": "48-16",
                  "expect": "32"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Lớp có $75$ chiếc bút và đã phát $23$ chiếc. Còn mấy chiếc bút?",
              "answer": "Còn $52$ chiếc bút.",
              "checks": [
                {
                  "expr": "75-23",
                  "expect": "52"
                }
              ],
              "why": "Số bút đã phát và số bút còn lại gộp thành $75$ chiếc nên còn $75-23=52$ chiếc."
            },
            {
              "prompt": "Quầy có $86$ vé và đã bán $39$ vé. Còn lại bao nhiêu vé?",
              "answer": "Còn $47$ vé.",
              "checks": [
                {
                  "expr": "86-39",
                  "expect": "47"
                }
              ],
              "why": "Lấy số vé ban đầu trừ số đã bán, được $86-39=47$ vé."
            },
            {
              "prompt": "Lan đọc được $45$ trang của cuốn sách dày $100$ trang. Lan còn bao nhiêu trang chưa đọc?",
              "answer": "Lan còn $55$ trang chưa đọc.",
              "checks": [
                {
                  "expr": "100-45",
                  "expect": "55"
                }
              ],
              "why": "Số trang chưa đọc là $100-45=55$ trang. Cộng lại $55+45=100$.",
              "hints": [
                "Số trang đã đọc và số trang chưa đọc cộng lại bằng số trang của sách."
              ]
            }
          ],
          "titleEn": "Finding the remaining quantity",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "tien-viet-3",
          "title": "Tiền Việt Nam",
          "summary": "Khi mua hàng, cộng giá các món để tìm số tiền phải trả. Lấy số tiền đưa trừ số tiền phải trả để tìm tiền thừa.",
          "examples": [
            {
              "prompt": "Một quyển vở giá sáu nghìn đồng, một bút giá bốn nghìn đồng. Đưa hai mươi nghìn đồng thì nhận lại bao nhiêu đồng?",
              "steps": [
                {
                  "claim": "Tổng tiền mua là $6000+4000=10000$ đồng.",
                  "why": "Cần trả tiền cho cả quyển vở và chiếc bút nên cộng hai giá tiền."
                },
                {
                  "claim": "Tiền thừa bằng $20000-10000=10000$ đồng.",
                  "why": "Tiền mua hàng cộng với tiền trả lại phải bằng số tiền đã đưa."
                }
              ],
              "ket": "Nhận lại $10000$ đồng.",
              "checks": [
                {
                  "expr": "20000-(6000+4000)",
                  "expect": "10000"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai bút giá ba nghìn đồng mỗi chiếc. Phải trả bao nhiêu đồng?",
              "answer": "Hai chiếc bút giá $6000$ đồng.",
              "checks": [
                {
                  "expr": "2*3000",
                  "expect": "6000"
                }
              ],
              "why": "Nhân giá một chiếc bút với số chiếc cần mua.",
              "stars": 1
            },
            {
              "prompt": "Mua vở giá bảy nghìn đồng và đưa mười nghìn đồng. Nhận lại bao nhiêu đồng?",
              "answer": "Nhận lại $3000$ đồng.",
              "checks": [
                {
                  "expr": "10000-7000",
                  "expect": "3000"
                }
              ],
              "why": "Lấy số tiền đưa trừ giá quyển vở để tìm tiền thừa.",
              "stars": 2
            },
            {
              "prompt": "Mua ba vở giá năm nghìn đồng mỗi quyển và một bút giá hai nghìn đồng. Phải trả bao nhiêu đồng?",
              "answer": "Phải trả $17000$ đồng.",
              "checks": [
                {
                  "expr": "3*5000+2000",
                  "expect": "17000"
                }
              ],
              "why": "Tính tiền ba quyển vở trước rồi cộng giá chiếc bút.",
              "stars": 3,
              "hints": [
                "Tính giá ba quyển vở trước khi cộng tiền mua bút."
              ]
            }
          ],
          "titleEn": "Vietnamese money",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hai-buoc-3",
          "title": "Bài toán giải bằng hai bước tính",
          "summary": "Đọc đề, tìm đại lượng trung gian cần biết trước, sau đó dùng kết quả ấy để trả lời câu hỏi.",
          "examples": [
            {
              "prompt": "Thư viện có một trăm hai mươi quyển sách, nhận thêm ba mươi quyển rồi cho mượn bốn mươi quyển. Còn bao nhiêu quyển?",
              "steps": [
                {
                  "claim": "Sau khi nhận thêm có $120+30=150$ quyển.",
                  "why": "Nhận sách làm số sách trong thư viện tăng lên."
                },
                {
                  "claim": "Sau khi cho mượn còn $150-40=110$ quyển.",
                  "why": "Bốn mươi quyển được mượn từ số sách đã có sau khi nhận thêm."
                }
              ],
              "ket": "Thư viện còn $110$ quyển sách.",
              "checks": [
                {
                  "expr": "120+30-40",
                  "expect": "110"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Ba hộp có tám bút mỗi hộp, thêm hai bút rời. Có bao nhiêu bút?",
              "answer": "Có $26$ bút.",
              "checks": [
                {
                  "expr": "3*8+2",
                  "expect": "26"
                }
              ],
              "why": "Tìm số bút trong các hộp rồi cộng số bút rời.",
              "stars": 1
            },
            {
              "prompt": "Có bốn mươi quả cam, bán mười sáu quả rồi chia đều số còn lại vào bốn túi. Mỗi túi có bao nhiêu quả?",
              "answer": "Mỗi túi có $6$ quả.",
              "checks": [
                {
                  "expr": "(40-16)/4",
                  "expect": "6"
                }
              ],
              "why": "Tìm số cam còn lại rồi chia đều vào bốn túi.",
              "stars": 2
            },
            {
              "prompt": "Hai lớp mỗi lớp có ba mươi hai bạn. Có sáu bạn nghỉ. Bao nhiêu bạn đi học?",
              "answer": "Có $58$ bạn đi học.",
              "checks": [
                {
                  "expr": "2*32-6",
                  "expect": "58"
                }
              ],
              "why": "Tìm tổng số bạn hai lớp rồi trừ số bạn nghỉ.",
              "stars": 3,
              "hints": [
                "Tính số bạn của cả hai lớp nếu không có ai nghỉ."
              ]
            }
          ],
          "titleEn": "Two-step word problems",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Practical arithmetic"
    },
    {
      "id": "thong-ke",
      "title": "Đọc và tính với số liệu",
      "lessons": [
        {
          "id": "tong-hai-o-3",
          "title": "Tính tổng hai ô số liệu",
          "summary": "Đọc tên hàng và cột để chọn hai ô cần cộng. Kiểm tra hai nhóm có cùng đơn vị và không đếm trùng vật nào.",
          "examples": [
            {
              "prompt": "Bảng ghi tên tổ ở hàng trên và số cây đã trồng ở hàng dưới $\\begin{array}{c|c}1&2\\\\\\hline 12&16\\end{array}$. Hai tổ trồng được tất cả bao nhiêu cây?",
              "steps": [
                {
                  "claim": "Đọc dưới tên tổ Một được $12$ cây và dưới tên tổ Hai được $16$ cây.",
                  "why": "Hàng đầu ghi tên tổ, hàng dưới ghi số cây mỗi tổ trồng được."
                },
                {
                  "claim": "Cộng số cây hai tổ trồng được $12+16=28$.",
                  "why": "Mỗi cây chỉ được tính cho một tổ, nên cộng hai số đếm đủ cây của hai tổ."
                }
              ],
              "ket": "Hai tổ trồng tất cả $28$ cây.",
              "checks": [
                {
                  "expr": "12+16",
                  "expect": "28"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Sổ mượn sách ghi thứ hai $21$ quyển, thứ ba $14$ quyển. Cả hai ngày cho mượn bao nhiêu quyển?",
              "answer": "Cả hai ngày cho mượn $35$ quyển.",
              "checks": [
                {
                  "expr": "21+14",
                  "expect": "35"
                }
              ],
              "why": "Chọn hai ô của thứ hai và thứ ba rồi cộng $21+14=35$ quyển."
            },
            {
              "prompt": "Bảng thu gom ghi tổ Một $35$ chai, tổ Hai $18$ chai, tổ Ba $25$ chai. Tổ Một và tổ Ba góp tất cả bao nhiêu chai?",
              "answer": "Hai tổ góp $60$ chai.",
              "checks": [
                {
                  "expr": "35+25",
                  "expect": "60"
                }
              ],
              "why": "Chỉ số chai của tổ Một và tổ Ba được hỏi nên cộng $35+25=60$ chai."
            },
            {
              "prompt": "Bảng ghi bút xanh $42$ chiếc, bút đỏ $18$ chiếc, tổng $60$ chiếc. Cộng riêng hai ô ghi số bút theo màu được mấy chiếc?",
              "answer": "Hai màu có tất cả $60$ chiếc bút.",
              "checks": [
                {
                  "expr": "42+18",
                  "expect": "60"
                }
              ],
              "why": "Hai ô đầu cho $42+18=60$ chiếc. Cột tổng đã gộp cả hai ô nên chỉ dùng để kiểm tra.",
              "hints": [
                "Trong bảng đã có cột tổng. Hãy chọn hai ô chỉ ghi từng màu."
              ]
            }
          ],
          "titleEn": "Adding two data values",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "chenh-lech-so-lieu",
          "title": "Tìm chênh lệch số liệu",
          "summary": "Đọc tên hàng và cột để chọn đúng hai ô cần so sánh. Lấy số lớn trừ số bé để tìm phần chênh lệch.",
          "examples": [
            {
              "prompt": "Bảng ghi tên lớp ở hàng trên và số sách đã đọc ở hàng dưới $\\begin{array}{c|c}A&B\\\\\\hline 36&24\\end{array}$. Lớp A đọc nhiều hơn lớp B bao nhiêu quyển?",
              "steps": [
                {
                  "claim": "Đọc hàng số sách, lớp A có $36$ quyển, lớp B có $24$ quyển.",
                  "why": "Hai số cùng đếm quyển sách nên có thể so sánh trực tiếp."
                },
                {
                  "claim": "Lấy số sách lớp A trừ số sách lớp B được $36-24=12$.",
                  "why": "Bỏ phần bằng nhau ở cả hai lớp, số sách còn lại là phần lớp A đọc nhiều hơn."
                }
              ],
              "ket": "Lớp A đọc nhiều hơn lớp B $12$ quyển sách.",
              "checks": [
                {
                  "expr": "36-24",
                  "expect": "12"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Bảng trồng cây ghi tuần trước $30$ cây, tuần sau $45$ cây. Tuần sau trồng nhiều hơn mấy cây?",
              "answer": "Tuần sau trồng nhiều hơn $15$ cây.",
              "checks": [
                {
                  "expr": "45-30",
                  "expect": "15"
                }
              ],
              "why": "Số cây trồng thêm ở tuần sau so với tuần trước là $45-30=15$ cây."
            },
            {
              "prompt": "Bảng bán vé ghi buổi sáng $58$ vé, buổi chiều $32$ vé. Buổi chiều bán ít hơn mấy vé?",
              "answer": "Buổi chiều bán ít hơn $26$ vé.",
              "checks": [
                {
                  "expr": "58-32",
                  "expect": "26"
                }
              ],
              "why": "Chỉ so sánh hai ô sáng và chiều, ta có $58-32=26$ vé."
            },
            {
              "prompt": "Sổ ghi số bánh bán được thứ hai $70$ chiếc, thứ ba $55$ chiếc và thứ tư $42$ chiếc. Thứ hai bán nhiều hơn thứ tư bao nhiêu chiếc?",
              "answer": "Thứ hai bán nhiều hơn $28$ chiếc bánh.",
              "checks": [
                {
                  "expr": "70-42",
                  "expect": "28"
                }
              ],
              "why": "Chọn hai ngày thứ hai và thứ tư. Lấy số lớn trừ số bé được $70-42=28$ chiếc.",
              "hints": [
                "Đề chỉ hỏi thứ hai và thứ tư. Bỏ qua ô ghi thứ ba."
              ]
            }
          ],
          "titleEn": "Comparing data values",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Reading and calculating with data"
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
            }
          ]
        }
      ]
    }
  ]
};
