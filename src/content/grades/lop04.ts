// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeBook } from "./types.ts";

export const lop04: GradeBook = {
  "grade": 4,
  "band": "tieu-hoc",
  "title": "Số đến lớp triệu, phân số, góc, đường thẳng và biểu đồ cột.",
  "titleEn": "Numbers into the millions, fractions, angles, lines and bar charts.",
  "chapters": [
    {
      "id": "lop-trieu",
      "title": "Số đến lớp triệu",
      "lessons": [
        {
          "id": "doc-trieu",
          "title": "Đọc số có lớp triệu",
          "summary": "Lớp triệu gồm hàng trăm triệu, chục triệu và triệu. Số $2\\,345\\,678$ có $2$ ở lớp triệu.",
          "examples": [
            {
              "prompt": "Viết số gồm $2$ triệu, $345$ nghìn và $678$ đơn vị.",
              "steps": [
                {
                  "claim": "Hai triệu là $2\\,000\\,000$, ba trăm bốn mươi lăm nghìn là $345\\,000$.",
                  "why": "Lớp triệu đứng trước lớp nghìn. Mỗi lớp có ba hàng."
                },
                {
                  "claim": "Cộng $2\\,000\\,000+345\\,000+678=2\\,345\\,678$.",
                  "why": "Ghép lớp triệu, lớp nghìn và lớp đơn vị."
                }
              ],
              "ket": "Số cần viết là $2\\,345\\,678$.",
              "checks": [
                {
                  "expr": "2*1000000+345*1000+678",
                  "expect": "2345678"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Bốn triệu bằng bao nhiêu?",
              "answer": "Bốn triệu bằng $4\\,000\\,000$.",
              "checks": [
                {
                  "expr": "4*1000000",
                  "expect": "4000000"
                }
              ],
              "why": "Mỗi triệu là $1\\,000\\,000$. Bốn lần số đó nằm trong lớp triệu."
            },
            {
              "prompt": "Số nào lớn hơn, $3\\,000\\,000$ hay $999\\,999$?",
              "answer": "Số $3\\,000\\,000$ lớn hơn.",
              "checks": [
                {
                  "expr": "3000000-999999",
                  "expect": "2000001"
                }
              ],
              "why": "Số có lớp triệu lớn hơn số chỉ tới lớp nghìn."
            },
            {
              "prompt": "Tính $1\\,000\\,000+20\\,000$.",
              "answer": "Tổng bằng $1\\,020\\,000$.",
              "checks": [
                {
                  "expr": "1000000+20000",
                  "expect": "1020000"
                }
              ],
              "why": "Một triệu thêm hai mươi nghìn. Hàng triệu vẫn là $1$."
            },
            {
              "prompt": "Cộng thêm $1$ vào số lớn nhất có sáu chữ số thì được số nào?",
              "answer": "Được số $1\\,000\\,000$, tức một triệu.",
              "checks": [
                {
                  "expr": "999999+1",
                  "expect": "1000000"
                }
              ],
              "why": "Số lớn nhất có sáu chữ số là $999\\,999$. Thêm $1$ thì nhảy sang hàng đầu tiên của lớp triệu."
            },
            {
              "prompt": "Cho các số có lớp triệu. Xét tính đúng sai của từng ý.",
              "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
              "checks": [
                {
                  "expr": "3*1000000+40*1000+5",
                  "expect": "3040005"
                },
                {
                  "expr": "8*1000000+300*1000",
                  "expect": "8300000"
                },
                {
                  "expr": "9999999+1",
                  "expect": "10000000"
                }
              ],
              "why": "Số $3\\,040\\,005$ đọc đúng như ý a. Số $5\\,200\\,000$ có chữ số $5$ ở hàng triệu chứ không phải hàng chục triệu. Tám triệu ba trăm nghìn là $8\\,300\\,000$, còn $8\\,030\\,000$ là tám triệu không trăm ba mươi nghìn. Cộng $1$ vào $9\\,999\\,999$ thì được $10\\,000\\,000$.",
              "ask": {
                "kind": "truefalse",
                "statements": [
                  "Số $3\\,040\\,005$ đọc là ba triệu không trăm bốn mươi nghìn không trăm linh năm.",
                  "Chữ số $5$ trong số $5\\,200\\,000$ thuộc hàng chục triệu.",
                  "Số tám triệu ba trăm nghìn viết là $8\\,030\\,000$.",
                  "Cộng $1$ vào $9\\,999\\,999$ được $10\\,000\\,000$, tức mười triệu."
                ],
                "truth": [
                  true,
                  false,
                  false,
                  true
                ]
              }
            }
          ],
          "titleEn": "Reading numbers in the millions",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "so-sanh-trieu",
          "title": "So sánh số trong phạm vi lớp triệu",
          "summary": "So sánh từ lớp triệu sang lớp nghìn, rồi đến lớp đơn vị. Lớp đầu tiên khác nhau quyết định số nào lớn hơn.",
          "examples": [
            {
              "prompt": "So sánh $2\\,450\\,000$ và $2\\,399\\,000$.",
              "steps": [
                {
                  "claim": "Cả hai số có $2$ triệu.",
                  "why": "Lớp triệu bằng nhau thì xét tiếp lớp nghìn."
                },
                {
                  "claim": "Lớp nghìn của số thứ nhất là $450$, của số thứ hai là $399$, nên số thứ nhất lớn hơn.",
                  "why": "Hàng trăm nghìn $4$ lớn hơn hàng trăm nghìn $3$."
                }
              ],
              "ket": "Số $2\\,450\\,000$ lớn hơn số $2\\,399\\,000$.",
              "checks": [
                {
                  "expr": "2450000-2399000",
                  "expect": "51000"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số nào lớn hơn, $5\\,000\\,000$ hay $4\\,999\\,999$?",
              "answer": "Số $5\\,000\\,000$ lớn hơn.",
              "checks": [
                {
                  "expr": "5000000-4999999",
                  "expect": "1"
                }
              ],
              "why": "Năm triệu đứng ngay sau $4\\,999\\,999$, nên lớn hơn đúng $1$."
            },
            {
              "prompt": "So sánh $1\\,200\\,000$ và $1\\,200\\,500$.",
              "answer": "Số $1\\,200\\,500$ lớn hơn.",
              "checks": [
                {
                  "expr": "1200500-1200000",
                  "expect": "500"
                }
              ],
              "why": "Hai lớp triệu và lớp nghìn giống nhau. Lớp đơn vị $500$ lớn hơn $0$."
            },
            {
              "prompt": "Sắp $30\\,000$ và $3\\,000\\,000$. Số nhỏ hơn là số nào?",
              "answer": "Số nhỏ hơn là $30\\,000$.",
              "checks": [
                {
                  "expr": "3000000/30000",
                  "expect": "100"
                }
              ],
              "why": "Ba mươi nghìn thuộc lớp nghìn. Ba triệu thuộc lớp triệu và lớn hơn đúng một trăm lần."
            },
            {
              "prompt": "Ba số $2\\,100\\,000$, $2\\,010\\,000$ và $2\\,001\\,000$. Số nào đứng ở giữa khi xếp từ bé đến lớn?",
              "answer": "Số đứng giữa là $2\\,010\\,000$.",
              "checks": [
                {
                  "expr": "Max(Min(2100000,2010000),Min(Max(2100000,2010000),2001000))",
                  "expect": "2010000"
                }
              ],
              "why": "Cả ba số đều có $2$ triệu. Ở lớp nghìn, $001<010<100$ nên thứ tự từ bé đến lớn là $2\\,001\\,000$, $2\\,010\\,000$, $2\\,100\\,000$."
            },
            {
              "prompt": "So sánh các số trong phạm vi lớp triệu. Xét tính đúng sai của từng ý.",
              "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
              "checks": [
                {
                  "expr": "5000000-4999999",
                  "expect": "1"
                },
                {
                  "expr": "2300000-2030000",
                  "expect": "270000"
                },
                {
                  "expr": "1200500-1200050",
                  "expect": "450"
                },
                {
                  "expr": "1000000-999999",
                  "expect": "1"
                }
              ],
              "why": "Số $4\\,999\\,999$ kém $5\\,000\\,000$ đúng $1$ đơn vị. Hai số $2\\,300\\,000$ và $2\\,030\\,000$ cùng có $2$ triệu nhưng $300$ nghìn lớn hơn $30$ nghìn, nên số thứ nhất lớn hơn. Số $1\\,200\\,500$ có $500$ ở lớp đơn vị, lớn hơn $50$. Số $999\\,999$ chưa tới lớp triệu nên bé hơn $1\\,000\\,000$, dù có nhiều chữ số $9$.",
              "ask": {
                "kind": "truefalse",
                "statements": [
                  "Số $4\\,999\\,999$ bé hơn số $5\\,000\\,000$.",
                  "Trong hai số $2\\,300\\,000$ và $2\\,030\\,000$, số $2\\,030\\,000$ lớn hơn.",
                  "Số $1\\,200\\,500$ lớn hơn số $1\\,200\\,050$.",
                  "Số $999\\,999$ lớn hơn số $1\\,000\\,000$ vì có nhiều chữ số $9$ hơn."
                ],
                "truth": [
                  true,
                  false,
                  true,
                  false
                ]
              }
            }
          ],
          "titleEn": "Comparing numbers in the millions",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Numbers into the millions"
    },
    {
      "id": "phan-so",
      "title": "Phân số",
      "lessons": [
        {
          "id": "phan-bang",
          "title": "Phân số bằng nhau",
          "summary": "Hai phân số bằng nhau khi nhân tử và mẫu của phân số này với cùng một số khác $0$ thì được phân số kia.",
          "examples": [
            {
              "prompt": "Chứng tỏ $\\frac{1}{2}=\\frac{2}{4}$.",
              "steps": [
                {
                  "claim": "Nhân tử và mẫu của $\\frac{1}{2}$ với $2$.",
                  "why": "Nhân tử và mẫu với cùng một số khác $0$ thì giá trị phân số không đổi."
                },
                {
                  "claim": "Được $\\frac{2}{4}$, nên hai phân số bằng nhau.",
                  "why": "Hiệu hai phân số bằng $0$ khi chúng biểu diễn cùng một số."
                }
              ],
              "ket": "Hai phân số bằng nhau.",
              "checks": [
                {
                  "expr": "Rational(1,2)-Rational(2,4)",
                  "expect": "0"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Phân số $\\frac{1}{3}$ có bằng $\\frac{2}{6}$ không?",
              "answer": "Có, hai phân số bằng nhau.",
              "checks": [
                {
                  "expr": "Rational(1,3)-Rational(2,6)",
                  "expect": "0"
                }
              ],
              "why": "Nhân tử và mẫu của phân số thứ nhất với $2$ được phân số thứ hai."
            },
            {
              "prompt": "Rút gọn $\\frac{4}{10}$.",
              "answer": "Phân số tối giản là $\\frac{2}{5}$.",
              "checks": [
                {
                  "expr": "Rational(4,10)",
                  "expect": "Rational(2,5)"
                }
              ],
              "why": "Chia tử và mẫu cho ước chung $2$. Giá trị phân số không đổi.",
              "ask": {
                "kind": "reducedFraction",
                "numerator": 2,
                "denominator": 5
              }
            },
            {
              "prompt": "Hai phân số $\\frac{3}{5}$ và $\\frac{6}{10}$ có bằng nhau không?",
              "answer": "Có.",
              "checks": [
                {
                  "expr": "Rational(3,5)-Rational(6,10)",
                  "expect": "0"
                }
              ],
              "why": "Nhân tử và mẫu của $\\frac{3}{5}$ với $2$ được $\\frac{6}{10}$."
            },
            {
              "prompt": "Tìm số $x$ để $\\frac{5}{9}=\\frac{x}{36}$.",
              "answer": "Giá trị $x$ bằng $20$.",
              "checks": [
                {
                  "expr": "Rational(5,9)*36",
                  "expect": "20"
                }
              ],
              "why": "Mẫu $9$ nhân $4$ được $36$, nên tử $5$ cũng nhân $4$: $5\\times 4=20$."
            },
            {
              "prompt": "Cho các cặp phân số. Xét tính đúng sai của từng ý.",
              "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
              "checks": [
                {
                  "expr": "Rational(2,3)*12",
                  "expect": "8"
                },
                {
                  "expr": "Rational(3,5)*15",
                  "expect": "9"
                },
                {
                  "expr": "Rational(12,18)",
                  "expect": "Rational(2,3)"
                },
                {
                  "expr": "Rational(5,7)*21",
                  "expect": "15"
                }
              ],
              "why": "Nhân tử và mẫu của $\\frac{2}{3}$ với $4$ thì được $\\frac{8}{12}$. Với $\\frac{3}{5}$, mẫu nhân $3$ để được $15$ thì tử cũng phải nhân $3$ thành $9$, không phải $6$. Chia cả tử và mẫu của $\\frac{12}{18}$ cho $6$ được $\\frac{2}{3}$. Mẫu $7$ nhân $3$ thành $21$ nên $x=5\\times 3=15$.",
              "ask": {
                "kind": "truefalse",
                "statements": [
                  "$\\frac{2}{3}=\\frac{8}{12}$.",
                  "$\\frac{3}{5}=\\frac{6}{15}$.",
                  "Rút gọn $\\frac{12}{18}$ được $\\frac{3}{4}$.",
                  "Nếu $\\frac{5}{7}=\\frac{x}{21}$ thì $x=15$."
                ],
                "truth": [
                  true,
                  false,
                  false,
                  true
                ]
              }
            }
          ],
          "titleEn": "Equivalent fractions",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "so-sanh-phan-4",
          "title": "So sánh và chia phân số",
          "summary": "Hai phân số dương cùng mẫu thì phân số có tử lớn hơn là phân số lớn hơn. Chia cho một phân số khác $0$ là nhân với phân số đảo.",
          "examples": [
            {
              "prompt": "So sánh $\\frac{3}{7}$ với $\\frac{5}{7}$, rồi tính $\\frac{3}{4}:\\frac{1}{2}$.",
              "steps": [
                {
                  "claim": "Cùng mẫu $7$ và $3<5$, nên $\\frac{3}{7}<\\frac{5}{7}$.",
                  "why": "Mẫu dương và bằng nhau thì chỉ so sánh tử."
                },
                {
                  "claim": "Phép chia bằng $\\frac{3}{4}\\times\\frac{2}{1}=\\frac{3}{2}$.",
                  "why": "Phân số đảo của $\\frac{1}{2}$ là $\\frac{2}{1}$. Nhân tử với tử và mẫu với mẫu."
                }
              ],
              "ket": "Phân số $\\frac{3}{7}$ bé hơn $\\frac{5}{7}$, và thương bằng $\\frac{3}{2}$.",
              "checks": [
                {
                  "expr": "Rational(5,7)-Rational(3,7)",
                  "expect": "Rational(2,7)"
                },
                {
                  "expr": "Rational(3,4)/Rational(1,2)",
                  "expect": "Rational(3,2)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "So sánh $\\frac{1}{2}$ và $\\frac{1}{3}$.",
              "answer": "Phân số $\\frac{1}{2}$ lớn hơn.",
              "checks": [
                {
                  "expr": "Rational(1,2)-Rational(1,3)",
                  "expect": "Rational(1,6)"
                }
              ],
              "why": "Quy đồng mẫu $6$ được $\\frac{3}{6}$ và $\\frac{2}{6}$. Tử lớn hơn thì phân số lớn hơn."
            },
            {
              "prompt": "Tính $\\frac{2}{3}:\\frac{4}{5}$.",
              "answer": "Thương bằng $\\frac{5}{6}$.",
              "checks": [
                {
                  "expr": "Rational(2,3)/Rational(4,5)",
                  "expect": "Rational(5,6)"
                }
              ],
              "why": "Nhân $\\frac{2}{3}$ với phân số đảo $\\frac{5}{4}$, rồi rút gọn."
            },
            {
              "prompt": "Tính $\\frac{2}{8}+\\frac{1}{8}$.",
              "answer": "Tổng bằng $\\frac{3}{8}$.",
              "checks": [
                {
                  "expr": "Rational(2,8)+Rational(1,8)",
                  "expect": "Rational(3,8)"
                }
              ],
              "why": "Cùng mẫu thì cộng tử và giữ mẫu. Đây là phép cộng, không phải phép nhân."
            },
            {
              "prompt": "Có $\\frac{3}{4}$ lít nước chia đều vào các cốc, mỗi cốc đựng $\\frac{1}{8}$ lít. Được bao nhiêu cốc?",
              "answer": "Được $6$ cốc.",
              "checks": [
                {
                  "expr": "Rational(3,4)/Rational(1,8)",
                  "expect": "6"
                }
              ],
              "why": "Số cốc là $\\frac{3}{4}:\\frac{1}{8}=\\frac{3}{4}\\times 8=6$."
            },
            {
              "prompt": "So sánh và chia các phân số. Xét tính đúng sai của từng ý.",
              "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
              "checks": [
                {
                  "expr": "Rational(5,7)-Rational(3,7)",
                  "expect": "Rational(2,7)"
                },
                {
                  "expr": "Rational(1,3)-Rational(1,4)",
                  "expect": "Rational(1,12)"
                },
                {
                  "expr": "Rational(3,4)/Rational(1,2)",
                  "expect": "Rational(3,2)"
                },
                {
                  "expr": "Rational(2,3)/Rational(1,6)",
                  "expect": "4"
                }
              ],
              "why": "Hai phân số cùng mẫu $7$ thì tử bé hơn là phân số bé hơn, nên $\\frac{3}{7}<\\frac{5}{7}$. Cùng tử $1$ thì mẫu càng lớn phân số càng bé, nên $\\frac{1}{4}<\\frac{1}{3}$. Chia cho $\\frac{1}{2}$ là nhân với $2$ nên $\\frac{3}{4}:\\frac{1}{2}=\\frac{3}{2}$. Số chai là $\\frac{2}{3}:\\frac{1}{6}=4$ chứ không phải $3$.",
              "ask": {
                "kind": "truefalse",
                "statements": [
                  "$\\frac{3}{7}>\\frac{5}{7}$.",
                  "$\\frac{1}{4}<\\frac{1}{3}$.",
                  "$\\frac{3}{4}:\\frac{1}{2}=\\frac{3}{2}$.",
                  "Có $\\frac{2}{3}$ lít nước rót vào các chai, mỗi chai $\\frac{1}{6}$ lít, thì được $3$ chai."
                ],
                "truth": [
                  false,
                  true,
                  true,
                  false
                ]
              }
            }
          ],
          "titleEn": "Comparing and dividing fractions",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Fractions"
    },
    {
      "id": "goc-duong",
      "title": "Góc và hai đường thẳng",
      "lessons": [
        {
          "id": "goc-4",
          "title": "Góc nhọn, góc tù, góc bẹt và đo góc",
          "summary": "Góc nhọn nhỏ hơn $90^\\circ$. Góc vuông bằng $90^\\circ$. Góc tù lớn hơn $90^\\circ$ và nhỏ hơn $180^\\circ$. Góc bẹt bằng $180^\\circ$. Đơn vị đo góc là độ.",
          "examples": [
            {
              "prompt": "Góc $40^\\circ$ và góc $120^\\circ$ là góc gì?",
              "steps": [
                {
                  "claim": "Góc $40^\\circ$ nhỏ hơn $90^\\circ$, nên là góc nhọn.",
                  "why": "So sánh số đo với góc vuông."
                },
                {
                  "claim": "Góc $120^\\circ$ lớn hơn $90^\\circ$ và nhỏ hơn $180^\\circ$, nên là góc tù.",
                  "why": "Góc chưa tới góc bẹt thì chưa thành một góc bẹt."
                }
              ],
              "ket": "Góc $40^\\circ$ là góc nhọn và góc $120^\\circ$ là góc tù.",
              "checks": [
                {
                  "expr": "90-40",
                  "expect": "50"
                },
                {
                  "expr": "120-90",
                  "expect": "30"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Góc bẹt bằng bao nhiêu độ?",
              "answer": "Góc bẹt bằng $180^\\circ$.",
              "checks": [
                {
                  "expr": "90+90",
                  "expect": "180"
                }
              ],
              "why": "Hai góc vuông kề nhau trên một đường thẳng tạo thành góc bẹt."
            },
            {
              "prompt": "Góc $180^\\circ$ là góc gì?",
              "answer": "Đó là góc bẹt.",
              "checks": [
                {
                  "expr": "180-90",
                  "expect": "90"
                }
              ],
              "why": "Số đo $180$ lớn hơn góc vuông đúng $90$ độ và đúng bằng góc bẹt."
            },
            {
              "prompt": "Dùng thước đo góc, một góc vuông là bao nhiêu độ?",
              "answer": "Góc vuông là $90^\\circ$.",
              "checks": [
                {
                  "expr": "180/2",
                  "expect": "90"
                }
              ],
              "why": "Góc vuông là nửa góc bẹt. Thước đo góc ghi vạch $90$ tại góc này."
            },
            {
              "prompt": "Một góc bẹt được chia thành hai góc, trong đó một góc bằng $110^\\circ$. Góc còn lại bằng bao nhiêu độ?",
              "answer": "Góc còn lại bằng $70^\\circ$.",
              "checks": [
                {
                  "expr": "180-110",
                  "expect": "70"
                }
              ],
              "why": "Góc bẹt bằng $180^\\circ$, nên góc còn lại là $180^\\circ-110^\\circ=70^\\circ$, và đó là góc nhọn."
            },
            {
              "prompt": "Về các loại góc. Xét tính đúng sai của từng ý.",
              "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
              "checks": [
                {
                  "expr": "100-90",
                  "expect": "10"
                },
                {
                  "expr": "180-65",
                  "expect": "115"
                },
                {
                  "expr": "150-90",
                  "expect": "60"
                }
              ],
              "why": "Góc nhọn nhỏ hơn $90^\\circ$ nên góc $100^\\circ$ là góc tù. Góc tù nằm giữa $90^\\circ$ và $180^\\circ$. Hai góc ghép thành góc bẹt có tổng $180^\\circ$, nên góc còn lại là $180^\\circ-65^\\circ=115^\\circ$ chứ không phải $90^\\circ-65^\\circ=25^\\circ$. Góc $150^\\circ$ nằm giữa $90^\\circ$ và $180^\\circ$ nên là góc tù.",
              "ask": {
                "kind": "truefalse",
                "statements": [
                  "Góc $100^\\circ$ là góc nhọn.",
                  "Góc lớn hơn $90^\\circ$ và nhỏ hơn $180^\\circ$ là góc tù.",
                  "Một góc bẹt được chia thành hai góc, một góc là $65^\\circ$ thì góc còn lại là $25^\\circ$.",
                  "Góc $150^\\circ$ là góc tù."
                ],
                "truth": [
                  false,
                  true,
                  false,
                  true
                ]
              }
            }
          ],
          "titleEn": "Acute, obtuse and straight angles; measuring angles",
          "figure": "angle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "vuong-song",
          "title": "Hai đường thẳng vuông góc và song song",
          "summary": "Hai đường thẳng vuông góc cắt nhau tạo góc $90^\\circ$. Hai đường thẳng song song không cắt nhau. Hình bình hành có hai cặp cạnh đối song song và bằng nhau. Bài này tính chu vi từ các cạnh đối, không tính diện tích.",
          "examples": [
            {
              "prompt": "Hình bình hành có hai cạnh kề dài $6$ xentimét và $4$ xentimét. Chu vi bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Cạnh đối của cạnh $6$ cũng dài $6$, cạnh đối của cạnh $4$ cũng dài $4$.",
                  "why": "Hình bình hành có các cặp cạnh đối bằng nhau và song song."
                },
                {
                  "claim": "Chu vi bằng $(6+4)\\times 2=20$ xentimét.",
                  "why": "Đi một vòng qua hai cặp cạnh. Không dùng công thức diện tích."
                }
              ],
              "ket": "Chu vi bằng $20$ xentimét.",
              "checks": [
                {
                  "expr": "(6+4)*2",
                  "expect": "20"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai đường thẳng vuông góc tạo góc bao nhiêu độ?",
              "answer": "Góc đó bằng $90^\\circ$.",
              "checks": [
                {
                  "expr": "180/2",
                  "expect": "90"
                }
              ],
              "why": "Góc vuông là nửa góc bẹt. Êke dùng để vẽ góc này."
            },
            {
              "prompt": "Hình bình hành cạnh $5$ và $3$ có chu vi bằng bao nhiêu?",
              "answer": "Chu vi bằng $16$.",
              "checks": [
                {
                  "expr": "(5+3)*2",
                  "expect": "16"
                }
              ],
              "why": "Hai cặp cạnh đối bằng nhau. Chu vi là hai lần tổng hai cạnh kề."
            },
            {
              "prompt": "Một đường thẳng vuông góc với cả hai đường song song. Tổng hai góc vuông đó bằng bao nhiêu độ?",
              "answer": "Tổng bằng $180^\\circ$, vì mỗi góc là $90^\\circ$.",
              "checks": [
                {
                  "expr": "90+90",
                  "expect": "180"
                }
              ],
              "why": "Đường vuông góc với một trong hai đường song song thì vuông góc với đường còn lại. Hai góc vuông cộng thành góc bẹt."
            },
            {
              "prompt": "Hình bình hành có chu vi $30$ cm và một cạnh dài $9$ cm. Cạnh liền kề với nó dài bao nhiêu xăng-ti-mét?",
              "answer": "Cạnh liền kề dài $6$ xăng-ti-mét.",
              "checks": [
                {
                  "expr": "30/2-9",
                  "expect": "6"
                }
              ],
              "why": "Nửa chu vi là $30:2=15$ cm, nên cạnh liền kề dài $15-9=6$ cm."
            },
            {
              "prompt": "Về đường thẳng và hình bình hành. Xét tính đúng sai của từng ý.",
              "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
              "checks": [
                {
                  "expr": "2*(7+4)",
                  "expect": "22"
                },
                {
                  "expr": "40/2-12",
                  "expect": "8"
                }
              ],
              "why": "Hai đường thẳng vuông góc tạo bốn góc vuông. Hai đường thẳng song song không có điểm chung. Chu vi hình bình hành là $2\\times(7+4)=22$ cm. Nửa chu vi là $20$ cm nên cạnh liền kề dài $20-12=8$ cm, không phải $28$ cm.",
              "ask": {
                "kind": "truefalse",
                "statements": [
                  "Hai đường thẳng vuông góc cắt nhau tạo thành bốn góc vuông.",
                  "Hai đường thẳng song song thì cắt nhau tại một điểm.",
                  "Hình bình hành có hai cạnh liền kề dài $7$ cm và $4$ cm thì chu vi bằng $22$ cm.",
                  "Hình bình hành có chu vi $40$ cm và một cạnh dài $12$ cm thì cạnh liền kề dài $28$ cm."
                ],
                "truth": [
                  true,
                  false,
                  true,
                  false
                ]
              }
            }
          ],
          "titleEn": "Perpendicular and parallel lines",
          "figure": "parallel-lines",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Angles and pairs of lines"
    },
    {
      "id": "thong-ke-4",
      "title": "Trung bình cộng và biểu đồ cột",
      "lessons": [
        {
          "id": "trung-binh-4",
          "title": "Trung bình cộng",
          "summary": "Trung bình cộng của vài số là tổng các số đó chia cho số các số. Mỗi số được cộng một lần.",
          "examples": [
            {
              "prompt": "Điểm bốn bài là $6, 7, 7, 8$. Trung bình cộng bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Tổng bằng $6+7+7+8=28$.",
                  "why": "Hai bài điểm $7$ đều được cộng."
                },
                {
                  "claim": "Trung bình bằng $28:4=7$.",
                  "why": "Chia tổng cho bốn bài, không chia cho số điểm khác nhau."
                }
              ],
              "ket": "Trung bình cộng bằng $7$.",
              "checks": [
                {
                  "expr": "Rational(6+7+7+8,4)",
                  "expect": "7"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Trung bình cộng của $4, 6, 8$ bằng bao nhiêu?",
              "answer": "Trung bình bằng $6$.",
              "checks": [
                {
                  "expr": "Rational(4+6+8,3)",
                  "expect": "6"
                }
              ],
              "why": "Tổng ba số là $18$. Chia cho ba số được $6$."
            },
            {
              "prompt": "Ba số có tổng $15$. Trung bình cộng bằng bao nhiêu?",
              "answer": "Trung bình bằng $5$.",
              "checks": [
                {
                  "expr": "Rational(15,3)",
                  "expect": "5"
                }
              ],
              "why": "Chia tổng cho số các số. Ở đây có đúng ba số."
            },
            {
              "prompt": "Trung bình cộng của $2$ và $8$ bằng bao nhiêu?",
              "answer": "Trung bình bằng $5$.",
              "checks": [
                {
                  "expr": "Rational(2+8,2)",
                  "expect": "5"
                }
              ],
              "why": "Tổng hai số là $10$. Chia cho $2$ được $5$."
            },
            {
              "prompt": "Trung bình cộng của ba số bằng $12$. Hai trong ba số đó là $10$ và $15$. Số còn lại bằng bao nhiêu?",
              "answer": "Số còn lại bằng $11$.",
              "checks": [
                {
                  "expr": "3*12-(10+15)",
                  "expect": "11"
                }
              ],
              "why": "Tổng ba số là $12\\times 3=36$. Số còn lại là $36-10-15=11$."
            },
            {
              "prompt": "Về trung bình cộng. Xét tính đúng sai của từng ý.",
              "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
              "checks": [
                {
                  "expr": "(3+5+7)/3",
                  "expect": "5"
                },
                {
                  "expr": "(2+10)/2",
                  "expect": "6"
                },
                {
                  "expr": "8*3",
                  "expect": "24"
                },
                {
                  "expr": "9*2-5",
                  "expect": "13"
                }
              ],
              "why": "Tổng $3+5+7=15$, chia cho $3$ số thì trung bình cộng là $5$, không phải $15$. Trung bình cộng của $2$ và $10$ là $(2+10):2=6$. Tổng ba số bằng $8\\times 3=24$. Hai số có tổng $9\\times 2=18$ nên số kia là $18-5=13$, không phải $4$.",
              "ask": {
                "kind": "truefalse",
                "statements": [
                  "Trung bình cộng của $3;\\ 5;\\ 7$ bằng $15$.",
                  "Trung bình cộng của $2$ và $10$ bằng $6$.",
                  "Ba số có trung bình cộng bằng $8$ thì tổng ba số đó bằng $24$.",
                  "Hai số có trung bình cộng bằng $9$, một số là $5$ thì số kia là $4$."
                ],
                "truth": [
                  false,
                  true,
                  true,
                  false
                ]
              }
            }
          ],
          "titleEn": "Finding the average",
          "figure": "bar",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "bieu-do-cot-4",
          "title": "Biểu đồ cột",
          "summary": "Trên biểu đồ cột, chiều cao mỗi cột là số liệu của nhóm đó. Cột cao nhất là nhóm có số liệu lớn nhất.",
          "examples": [
            {
              "prompt": "Ba cột cao $2$, $5$ và $3$. Cột nào cao nhất, và tổng ba cột bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Cột cao nhất có độ cao $5$.",
                  "why": "So sánh ba số liệu đọc trên biểu đồ."
                },
                {
                  "claim": "Tổng bằng $2+5+3=10$.",
                  "why": "Cộng đủ ba cột khi cần cả nhóm số liệu."
                }
              ],
              "ket": "Cột cao nhất là cột $5$ và tổng bằng $10$.",
              "checks": [
                {
                  "expr": "Max(2,5,3)",
                  "expect": "5"
                },
                {
                  "expr": "2+5+3",
                  "expect": "10"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Biểu đồ có các cột $4, 4, 1$. Có một cột cao nhất duy nhất không?",
              "answer": "Không. Hai cột cùng cao $4$.",
              "checks": [
                {
                  "expr": "Max(4,4,1)",
                  "expect": "4"
                }
              ],
              "why": "Giá trị lớn nhất xuất hiện hai lần, nên không có một cột cao nhất duy nhất."
            },
            {
              "prompt": "Cột $8$ cao hơn cột $3$ bao nhiêu đơn vị?",
              "answer": "Cao hơn $5$ đơn vị.",
              "checks": [
                {
                  "expr": "8-3",
                  "expect": "5"
                }
              ],
              "why": "Hiệu hai độ cao là phần cột này nhô hơn cột kia."
            },
            {
              "prompt": "Ba cột $1, 2, 3$ có tổng bằng bao nhiêu?",
              "answer": "Tổng bằng $6$.",
              "checks": [
                {
                  "expr": "1+2+3",
                  "expect": "6"
                }
              ],
              "why": "Cộng các số đọc được trên biểu đồ cột."
            },
            {
              "prompt": "Biểu đồ có bốn cột cao $12$, $7$, $9$ và $4$ đơn vị. Cột cao nhất cao hơn cột thấp nhất bao nhiêu đơn vị?",
              "answer": "Cao hơn $8$ đơn vị.",
              "checks": [
                {
                  "expr": "Max(12,7,9,4)-Min(12,7,9,4)",
                  "expect": "8"
                }
              ],
              "why": "Cột cao nhất là $12$, cột thấp nhất là $4$. Hiệu hai cột là $12-4=8$."
            },
            {
              "prompt": "Đọc số liệu từ biểu đồ cột. Xét tính đúng sai của từng ý.",
              "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
              "checks": [
                {
                  "expr": "9-5",
                  "expect": "4"
                },
                {
                  "expr": "3+7+2",
                  "expect": "12"
                },
                {
                  "expr": "15-9",
                  "expect": "6"
                },
                {
                  "expr": "Max(8,8,3)",
                  "expect": "8"
                }
              ],
              "why": "Cột cao nhất $9$ trừ cột thấp nhất $5$ bằng $4$. Tổng $3+7+2=12$ chứ không phải $11$. Hiệu $15-9=6$. Hai cột cùng cao $8$ nên có hai cột cao nhất, không phải một.",
              "ask": {
                "kind": "truefalse",
                "statements": [
                  "Biểu đồ có ba cột cao $5;\\ 9;\\ 6$ đơn vị thì cột cao nhất cao hơn cột thấp nhất $4$ đơn vị.",
                  "Ba cột cao $3;\\ 7;\\ 2$ đơn vị có tổng chiều cao bằng $11$ đơn vị.",
                  "Cột cao $15$ đơn vị cao hơn cột cao $9$ đơn vị là $6$ đơn vị.",
                  "Biểu đồ có ba cột cao $8;\\ 8;\\ 3$ đơn vị thì chỉ có đúng một cột cao nhất."
                ],
                "truth": [
                  true,
                  false,
                  true,
                  false
                ]
              }
            }
          ],
          "titleEn": "Bar charts",
          "figure": "bar",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-4",
          "title": "Tìm tâm của một nhóm",
          "titleEn": "Finding a cluster centre",
          "summary": "Trong K-means, mỗi nhóm có một tâm. Trên trục số, tâm mới là trung bình cộng các vị trí trong nhóm.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Tiến một vòng và theo dõi tâm nào di chuyển.",
          "examples": [
            {
              "prompt": "Một nhóm có ba điểm ở 2, 4, 9. Tâm mới ở số nào?",
              "steps": [
                {
                  "claim": "Tổng vị trí là 2 + 4 + 9 = 15.",
                  "why": "Cộng cả ba vị trí trong cùng nhóm."
                },
                {
                  "claim": "Ta tính được (2+4+9) ÷ 3 = 5.",
                  "why": "Chia tổng cho đúng số điểm đã cộng."
                }
              ],
              "ket": "Kết quả là 5.",
              "checks": [
                {
                  "expr": "(2+4+9)/3",
                  "expect": "5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một nhóm có ba điểm ở 1, 3, 5. Tâm mới ở số nào?",
              "answer": "Kết quả là 3.",
              "why": "Chia tổng cho đúng số điểm đã cộng. Ta tính được (1+3+5) ÷ 3 = 3.",
              "checks": [
                {
                  "expr": "(1+3+5)/3",
                  "expect": "3"
                }
              ],
              "stars": 1,
              "hints": [
                "Cộng cả ba vị trí trong cùng nhóm."
              ],
              "ask": {
                "kind": "number",
                "value": 3
              }
            },
            {
              "prompt": "Một nhóm có ba điểm ở 4, 7, 13. Tâm mới ở số nào?",
              "answer": "Kết quả là 8.",
              "why": "Chia tổng cho đúng số điểm đã cộng. Ta tính được (4+7+13) ÷ 3 = 8.",
              "checks": [
                {
                  "expr": "(4+7+13)/3",
                  "expect": "8"
                }
              ],
              "stars": 2,
              "hints": [
                "Cộng cả ba vị trí trong cùng nhóm."
              ],
              "ask": {
                "kind": "number",
                "value": 8
              }
            },
            {
              "prompt": "Một nhóm có ba điểm ở 6, 6, 15. Tâm mới ở số nào?",
              "answer": "Kết quả là 9.",
              "why": "Chia tổng cho đúng số điểm đã cộng. Ta tính được (6+6+15) ÷ 3 = 9.",
              "checks": [
                {
                  "expr": "(6+6+15)/3",
                  "expect": "9"
                }
              ],
              "stars": 3,
              "hints": [
                "Cộng cả ba vị trí trong cùng nhóm."
              ],
              "ask": {
                "kind": "number",
                "value": 9
              }
            }
          ]
        },
        {
          "id": "hoc-may-tiep-4",
          "title": "Tâm cụm dịch đi đâu?",
          "titleEn": "Updating a cluster centre",
          "summary": "Biết trung bình và số điểm, ta tìm lại tổng cũ. Khi thêm một điểm vào cụm, cả tổng và số điểm đều thay đổi.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. So sánh hai vòng đầu và tìm tâm dịch chuyển nhiều hơn.",
          "examples": [
            {
              "prompt": "Ba điểm trên trục số có trung bình 4. Thêm điểm 12 vào nhóm. Tâm mới ở số nào?",
              "steps": [
                {
                  "claim": "Tổng cũ bằng 3 × 4 = 12. Tổng mới bằng 24.",
                  "why": "Nhân trung bình cũ với 3 để lấy tổng cũ."
                },
                {
                  "claim": "Ta tính được (3 × 4+12) ÷ 4 = 6.",
                  "why": "Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau."
                }
              ],
              "ket": "Kết quả là 6.",
              "checks": [
                {
                  "expr": "(3*4+12)/4",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Ba điểm trên trục số có trung bình 6. Thêm điểm 6 vào nhóm. Tâm mới ở số nào?",
              "answer": "Kết quả là 6.",
              "why": "Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau. Ta tính được (3 × 6+6) ÷ 4 = 6.",
              "checks": [
                {
                  "expr": "(3*6+6)/4",
                  "expect": "6"
                }
              ],
              "stars": 1,
              "hints": [
                "Nhân trung bình cũ với 3 để lấy tổng cũ."
              ],
              "ask": {
                "kind": "number",
                "value": 6
              }
            },
            {
              "prompt": "Ba điểm trên trục số có trung bình 8. Thêm điểm 4 vào nhóm. Tâm mới ở số nào?",
              "answer": "Kết quả là 7.",
              "why": "Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau. Ta tính được (3 × 8+4) ÷ 4 = 7.",
              "checks": [
                {
                  "expr": "(3*8+4)/4",
                  "expect": "7"
                }
              ],
              "stars": 2,
              "hints": [
                "Nhân trung bình cũ với 3 để lấy tổng cũ."
              ],
              "ask": {
                "kind": "number",
                "value": 7
              }
            },
            {
              "prompt": "Ba điểm trên trục số có trung bình 13. Thêm điểm 1 vào nhóm. Tâm mới ở số nào?",
              "answer": "Kết quả là 10.",
              "why": "Chia tổng mới cho 4 vì bốn điểm có vai trò ngang nhau. Ta tính được (3 × 13+1) ÷ 4 = 10.",
              "checks": [
                {
                  "expr": "(3*13+1)/4",
                  "expect": "10"
                }
              ],
              "stars": 3,
              "hints": [
                "Nhân trung bình cũ với 3 để lấy tổng cũ."
              ],
              "ask": {
                "kind": "number",
                "value": 10
              }
            }
          ]
        }
      ],
      "titleEn": "Averages and bar charts"
    },
    {
      "id": "kinh-te-4",
      "title": "Toán và kinh tế trong đời sống",
      "titleEn": "Everyday maths and economics",
      "lessons": [
        {
          "id": "chia-quy",
          "title": "Chia quỹ lớp theo phân số",
          "titleEn": "Dividing a class fund",
          "summary": "Muốn dành một phần quỹ cho sách, chia quỹ thành các phần bằng nhau theo mẫu số rồi lấy số phần bằng tử số.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Quỹ có 120 nghìn đồng. Chia đều thành 4 phần và dành 3 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?",
              "steps": [
                {
                  "claim": "Mỗi phần có 30 nghìn đồng.",
                  "why": "Mẫu số cho biết số phần bằng nhau của cả quỹ. Tử số đếm số phần được chọn."
                },
                {
                  "claim": "Ta tính được $120\\div 4\\times 3=90$.",
                  "why": "Tìm giá trị một phần rồi nhân với số phần dành cho sách."
                }
              ],
              "ket": "Kết quả là 90 nghìn đồng.",
              "checks": [
                {
                  "expr": "120/4*3",
                  "expect": "90"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Quỹ có 60 nghìn đồng. Chia đều thành 3 phần và dành 1 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 20 nghìn đồng.",
              "why": "Tìm giá trị một phần rồi nhân với số phần dành cho sách. Ta tính được $60\\div 3\\times 1=20$.",
              "checks": [
                {
                  "expr": "60/3*1",
                  "expect": "20"
                }
              ],
              "stars": 1,
              "hints": [
                "Tìm giá trị một phần rồi nhân với số phần dành cho sách."
              ],
              "ask": {
                "kind": "number",
                "value": 20
              }
            },
            {
              "prompt": "Quỹ có 150 nghìn đồng. Chia đều thành 5 phần và dành 2 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 60 nghìn đồng.",
              "why": "Tìm giá trị một phần rồi nhân với số phần dành cho sách. Ta tính được $150\\div 5\\times 2=60$.",
              "checks": [
                {
                  "expr": "150/5*2",
                  "expect": "60"
                }
              ],
              "stars": 2,
              "hints": [
                "Tìm giá trị một phần rồi nhân với số phần dành cho sách."
              ],
              "ask": {
                "kind": "number",
                "value": 60
              }
            },
            {
              "prompt": "Quỹ có 280 nghìn đồng. Chia đều thành 8 phần và dành 5 phần mua sách. Tiền sách là bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 175 nghìn đồng.",
              "why": "Tìm giá trị một phần rồi nhân với số phần dành cho sách. Ta tính được $280\\div 8\\times 5=175$.",
              "checks": [
                {
                  "expr": "280/8*5",
                  "expect": "175"
                }
              ],
              "stars": 3,
              "hints": [
                "Tìm giá trị một phần rồi nhân với số phần dành cho sách."
              ],
              "ask": {
                "kind": "number",
                "value": 175
              }
            },
            {
              "prompt": "Quỹ có 360 nghìn đồng. Chia đều thành 9 phần, dành 4 phần mua sách và 2 phần mua bút. Còn lại bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 120 nghìn đồng.",
              "checks": [
                {
                  "expr": "360/9*(9-4-2)",
                  "expect": "120"
                }
              ],
              "why": "Mỗi phần là 360 chia 9 bằng 40 nghìn đồng. Còn lại 3 phần, tức 120 nghìn đồng."
            },
            {
              "prompt": "Chia quỹ lớp theo phân số. Xét tính đúng sai của từng ý.",
              "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
              "checks": [
                {
                  "expr": "90/3",
                  "expect": "30"
                },
                {
                  "expr": "120/4*3",
                  "expect": "90"
                },
                {
                  "expr": "200/5*2",
                  "expect": "80"
                },
                {
                  "expr": "180/6*(6-3)",
                  "expect": "90"
                }
              ],
              "why": "Mỗi phần là $90:3=30$ nghìn đồng. Với quỹ $120$ nghìn đồng, mỗi phần là $30$ nghìn đồng nên $3$ phần là $90$ nghìn đồng, không phải $40$. Với quỹ $200$ nghìn đồng, mỗi phần là $40$ nên $2$ phần là $80$. Quỹ $180$ nghìn đồng có mỗi phần $30$ nghìn đồng; dùng $3$ phần thì còn $3$ phần, tức $90$ nghìn đồng, không phải $60$.",
              "ask": {
                "kind": "truefalse",
                "statements": [
                  "Quỹ có 90 nghìn đồng chia đều thành 3 phần thì mỗi phần là 30 nghìn đồng.",
                  "Quỹ có 120 nghìn đồng chia đều thành 4 phần, dành 3 phần mua sách thì tiền sách là 40 nghìn đồng.",
                  "Quỹ có 200 nghìn đồng chia đều thành 5 phần, dành 2 phần mua sách thì tiền sách là 80 nghìn đồng.",
                  "Quỹ có 180 nghìn đồng chia đều thành 6 phần, dành 1 phần mua bút và 2 phần mua sách thì còn lại 60 nghìn đồng."
                ],
                "truth": [
                  true,
                  false,
                  true,
                  false
                ]
              }
            }
          ]
        },
        {
          "id": "doanh-thu-quay",
          "title": "Doanh thu quầy sách",
          "titleEn": "Bookstall revenue",
          "summary": "Doanh thu là số tiền thu được từ bán hàng trước khi trừ chi phí.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Quầy bán 12 cuốn sách cùng giá 15 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?",
              "steps": [
                {
                  "claim": "Giá mỗi cuốn là 15 nghìn đồng.",
                  "why": "Khi giá không đổi, mỗi cuốn bán thêm làm doanh thu tăng đúng bằng giá một cuốn."
                },
                {
                  "claim": "Ta tính được $12\\times 15=180$.",
                  "why": "Nhân số cuốn đã bán với giá một cuốn."
                }
              ],
              "ket": "Kết quả là 180 nghìn đồng.",
              "checks": [
                {
                  "expr": "12*15",
                  "expect": "180"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Quầy bán 10 cuốn sách cùng giá 18 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 180 nghìn đồng.",
              "why": "Nhân số cuốn đã bán với giá một cuốn. Ta tính được $10\\times 18=180$.",
              "checks": [
                {
                  "expr": "10*18",
                  "expect": "180"
                }
              ],
              "stars": 1,
              "hints": [
                "Nhân số cuốn đã bán với giá một cuốn."
              ],
              "ask": {
                "kind": "number",
                "value": 180
              }
            },
            {
              "prompt": "Quầy bán 25 cuốn sách cùng giá 16 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 400 nghìn đồng.",
              "why": "Nhân số cuốn đã bán với giá một cuốn. Ta tính được $25\\times 16=400$.",
              "checks": [
                {
                  "expr": "25*16",
                  "expect": "400"
                }
              ],
              "stars": 2,
              "hints": [
                "Nhân số cuốn đã bán với giá một cuốn."
              ],
              "ask": {
                "kind": "number",
                "value": 400
              }
            },
            {
              "prompt": "Quầy bán 36 cuốn sách cùng giá 24 nghìn đồng mỗi cuốn. Doanh thu là bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 864 nghìn đồng.",
              "why": "Nhân số cuốn đã bán với giá một cuốn. Ta tính được $36\\times 24=864$.",
              "checks": [
                {
                  "expr": "36*24",
                  "expect": "864"
                }
              ],
              "stars": 3,
              "hints": [
                "Nhân số cuốn đã bán với giá một cuốn."
              ],
              "ask": {
                "kind": "number",
                "value": 864
              }
            },
            {
              "prompt": "Quầy bán 40 cuốn sách giá 15 nghìn đồng mỗi cuốn và 12 cuốn giá 25 nghìn đồng mỗi cuốn. Doanh thu cả hai loại là bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 900 nghìn đồng.",
              "checks": [
                {
                  "expr": "40*15+12*25",
                  "expect": "900"
                }
              ],
              "why": "Loại thứ nhất thu 40 nhân 15 bằng 600, loại thứ hai thu 12 nhân 25 bằng 300, cộng lại được 900 nghìn đồng."
            },
            {
              "prompt": "Tính doanh thu của quầy sách. Xét tính đúng sai của từng ý.",
              "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
              "checks": [
                {
                  "expr": "12*15",
                  "expect": "180"
                },
                {
                  "expr": "20*18",
                  "expect": "360"
                },
                {
                  "expr": "30*20+10*25",
                  "expect": "850"
                }
              ],
              "why": "Doanh thu là $12\\times 15=180$ nghìn đồng. Với $20$ cuốn giá $18$ nghìn đồng thì phải nhân: $20\\times 18=360$ nghìn đồng, không phải cộng. Hai loại sách cho $30\\times 20+10\\times 25=600+250=850$ nghìn đồng. Doanh thu là tiền thu được trước khi trừ chi phí, không phải tiền còn lại sau khi trừ vốn.",
              "ask": {
                "kind": "truefalse",
                "statements": [
                  "Quầy bán 12 cuốn sách giá 15 nghìn đồng mỗi cuốn thì doanh thu là 180 nghìn đồng.",
                  "Quầy bán 20 cuốn sách giá 18 nghìn đồng mỗi cuốn thì doanh thu là 38 nghìn đồng.",
                  "Quầy bán 30 cuốn giá 20 nghìn đồng mỗi cuốn và 10 cuốn giá 25 nghìn đồng mỗi cuốn thì doanh thu là 850 nghìn đồng.",
                  "Doanh thu là số tiền còn lại sau khi đã trừ tiền vốn."
                ],
                "truth": [
                  true,
                  false,
                  true,
                  false
                ]
              }
            }
          ]
        }
      ]
    }
  ]
};
