// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeBook } from "./types.ts";

export const lop01: GradeBook = {
  "grade": 1,
  "band": "tieu-hoc",
  "title": "Các số đến 10 và đến 100, phép cộng, phép trừ, hình quen thuộc.",
  "titleEn": "Numbers to 10 and to 100, addition, subtraction and familiar shapes.",
  "chapters": [
    {
      "id": "so-10",
      "title": "Các số đến 10",
      "lessons": [
        {
          "id": "dem-10",
          "title": "Đếm các số từ 1 đến 10",
          "summary": "Các số $1, 2, 3, 4, 5, 6, 7, 8, 9, 10$ đi liền nhau. Số đứng sau lớn hơn số đứng trước đúng $1$.",
          "examples": [
            {
              "prompt": "Có $4$ ngôi sao. Đếm thêm một ngôi. Hỏi được số mấy?",
              "steps": [
                {
                  "claim": "Số đứng ngay sau $4$ là $5$.",
                  "why": "Trên dãy số, mỗi bước đếm thêm một đơn vị."
                },
                {
                  "claim": "Vậy đếm được số $5$.",
                  "why": "Thêm một ngôi sao làm nhóm tăng từ bốn lên năm."
                }
              ],
              "ket": "Đếm được số $5$.",
              "checks": [
                {
                  "expr": "4+1",
                  "expect": "5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số đứng ngay sau $7$ là số nào?",
              "answer": "Số đứng sau là $8$.",
              "checks": [
                {
                  "expr": "7+1",
                  "expect": "8"
                }
              ],
              "why": "Số đứng ngay sau một số là số đó cộng thêm $1$. Sau $7$ là $8$."
            },
            {
              "prompt": "Số đứng ngay trước $6$ là số nào?",
              "answer": "Số đứng trước là $5$.",
              "checks": [
                {
                  "expr": "6-1",
                  "expect": "5"
                }
              ],
              "why": "Số đứng ngay trước một số là số đó bớt đi $1$. Trước $6$ là $5$."
            },
            {
              "prompt": "Đếm $3$ rồi đếm thêm $1$. Được số nào?",
              "answer": "Được số $4$.",
              "checks": [
                {
                  "expr": "3+1",
                  "expect": "4"
                }
              ],
              "why": "Đếm thêm một là đi một bước trên dãy số. Từ $3$ tới $4$."
            }
          ],
          "titleEn": "Counting from 1 to 10",
          "figure": "count",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "so-sanh",
          "title": "So sánh hai số",
          "summary": "Số nào đứng sau trên dãy đếm thì lớn hơn. Dấu $>$ đọc là lớn hơn. Dấu $<$ đọc là bé hơn.",
          "examples": [
            {
              "prompt": "So sánh $8$ và $5$.",
              "steps": [
                {
                  "claim": "Đếm từ $5$ còn phải đi tiếp mới tới $8$.",
                  "why": "Số $8$ đứng sau số $5$ trên dãy đếm."
                },
                {
                  "claim": "Vậy $8>5$.",
                  "why": "Số đứng sau lớn hơn số đứng trước."
                }
              ],
              "ket": "Ta có $8>5$.",
              "checks": [
                {
                  "expr": "8-5",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số nào lớn hơn, $2$ hay $9$?",
              "answer": "Số $9$ lớn hơn số $2$.",
              "checks": [
                {
                  "expr": "9-2",
                  "expect": "7"
                }
              ],
              "why": "Số $9$ đứng sau số $2$ trên dãy đếm, nên $9$ lớn hơn $2$."
            },
            {
              "prompt": "Số đứng ngay sau $3$ và số đứng ngay trước $5$ có phải cùng một số không?",
              "answer": "Có. Cả hai cách đều ra số $4$.",
              "checks": [
                {
                  "expr": "3+1",
                  "expect": "4"
                },
                {
                  "expr": "5-1",
                  "expect": "4"
                }
              ],
              "why": "Số sau $3$ là $3$ thêm $1$. Số trước $5$ là $5$ bớt $1$. Hai kết quả cùng bằng $4$."
            },
            {
              "prompt": "Số $1$ và số $10$, số nào bé hơn?",
              "answer": "Số $1$ bé hơn số $10$.",
              "checks": [
                {
                  "expr": "10-1",
                  "expect": "9"
                }
              ],
              "why": "Số $1$ đứng trước số $10$. Số đứng trước thì bé hơn."
            }
          ],
          "titleEn": "Comparing two numbers",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-1",
          "title": "Đếm phiếu của năm cây",
          "titleEn": "Counting five votes",
          "summary": "Mỗi cây giơ một thẻ ghi 0 hoặc 1. Bên có nhiều thẻ hơn sẽ thắng.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Kéo thanh trượt đến 4 rồi đếm các số 1 bên phải.",
          "examples": [
            {
              "prompt": "Có 5 thẻ, trong đó có 4 thẻ ghi 0. Có mấy thẻ ghi 1?",
              "steps": [
                {
                  "claim": "Ta có 5 thẻ và 4 thẻ ghi 0.",
                  "why": "Bớt số thẻ ghi 0 khỏi cả nhóm."
                },
                {
                  "claim": "Ta tính được 5-4 = 1.",
                  "why": "Mỗi thẻ còn lại đều ghi số 1."
                }
              ],
              "ket": "Kết quả là 1 thẻ.",
              "checks": [
                {
                  "expr": "5-4",
                  "expect": "1"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Có 5 thẻ, trong đó có 1 thẻ ghi 0. Có mấy thẻ ghi 1?",
              "answer": "Kết quả là 4 thẻ.",
              "why": "Mỗi thẻ còn lại đều ghi số 1. Ta tính được 5-1 = 4.",
              "checks": [
                {
                  "expr": "5-1",
                  "expect": "4"
                }
              ],
              "stars": 1,
              "hints": [
                "Bớt số thẻ ghi 0 khỏi cả nhóm."
              ],
              "ask": {
                "kind": "number",
                "value": 4
              }
            },
            {
              "prompt": "Có 5 thẻ, trong đó có 3 thẻ ghi 0. Có mấy thẻ ghi 1?",
              "answer": "Kết quả là 2 thẻ.",
              "why": "Mỗi thẻ còn lại đều ghi số 1. Ta tính được 5-3 = 2.",
              "checks": [
                {
                  "expr": "5-3",
                  "expect": "2"
                }
              ],
              "stars": 2,
              "hints": [
                "Bớt số thẻ ghi 0 khỏi cả nhóm."
              ],
              "ask": {
                "kind": "number",
                "value": 2
              }
            },
            {
              "prompt": "Có 5 thẻ, trong đó có 5 thẻ ghi 0. Có mấy thẻ ghi 1?",
              "answer": "Kết quả là 0 thẻ.",
              "why": "Mỗi thẻ còn lại đều ghi số 1. Ta tính được 5-5 = 0.",
              "checks": [
                {
                  "expr": "5-5",
                  "expect": "0"
                }
              ],
              "stars": 3,
              "hints": [
                "Bớt số thẻ ghi 0 khỏi cả nhóm."
              ],
              "ask": {
                "kind": "number",
                "value": 0
              }
            }
          ]
        }
      ],
      "titleEn": "Numbers to 10"
    },
    {
      "id": "cong-tru",
      "title": "Phép cộng và phép trừ trong phạm vi 10",
      "lessons": [
        {
          "id": "cong-10",
          "title": "Phép cộng trong phạm vi 10",
          "summary": "Phép cộng gộp hai nhóm: $3+2$ là nhóm $3$ thêm nhóm $2$, được $5$.",
          "examples": [
            {
              "prompt": "Có $3$ quả cam. Thêm $2$ quả. Hỏi có tất cả bao nhiêu quả?",
              "steps": [
                {
                  "claim": "Gộp $3$ quả với $2$ quả.",
                  "why": "Phép cộng lấy đủ cả hai nhóm, không bỏ nhóm nào."
                },
                {
                  "claim": "Đếm được $5$ quả.",
                  "why": "Từ $3$ đếm tiếp hai bước: bốn, rồi năm."
                }
              ],
              "ket": "Có tất cả $5$ quả cam.",
              "checks": [
                {
                  "expr": "3+2",
                  "expect": "5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $4+3$.",
              "answer": "Tổng bằng $7$.",
              "checks": [
                {
                  "expr": "4+3",
                  "expect": "7"
                }
              ],
              "why": "Gộp nhóm $4$ với nhóm $3$. Đếm tiếp từ $4$ được $7$."
            },
            {
              "prompt": "Tính $6+4$.",
              "answer": "Tổng bằng $10$.",
              "checks": [
                {
                  "expr": "6+4",
                  "expect": "10"
                }
              ],
              "why": "Gộp $6$ với $4$ vẫn nằm trong phạm vi $10$. Tổng đúng bằng $10$."
            },
            {
              "prompt": "Có $1$ con cá, thêm $5$ con. Hỏi có tất cả bao nhiêu con?",
              "answer": "Có tất cả $6$ con cá.",
              "checks": [
                {
                  "expr": "1+5",
                  "expect": "6"
                }
              ],
              "why": "Phép cộng gộp cả hai nhóm cá. Một thêm năm được sáu."
            }
          ],
          "titleEn": "Addition within 10",
          "figure": "count",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "tru-10",
          "title": "Phép trừ trong phạm vi 10",
          "summary": "Phép trừ lấy bớt một nhóm ra khỏi nhóm lớn hơn: $7-3$ là từ $7$ bớt $3$, còn $4$.",
          "examples": [
            {
              "prompt": "Có $7$ viên bi. Cho đi $3$ viên. Hỏi còn bao nhiêu viên?",
              "steps": [
                {
                  "claim": "Từ $7$ bớt đi $3$.",
                  "why": "Phép trừ làm nhóm đầu giảm đúng số đã cho đi."
                },
                {
                  "claim": "Còn $4$ viên bi.",
                  "why": "Vì $7-3=4$. Lấy $4$ cộng lại $3$ thì được $7$, nên phép trừ đúng."
                }
              ],
              "ket": "Còn $4$ viên bi.",
              "checks": [
                {
                  "expr": "7-3",
                  "expect": "4"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $9-2$.",
              "answer": "Hiệu bằng $7$.",
              "checks": [
                {
                  "expr": "9-2",
                  "expect": "7"
                }
              ],
              "why": "Bớt $2$ khỏi $9$ còn $7$. Lấy $7$ cộng lại $2$ thì được $9$."
            },
            {
              "prompt": "Tính $10-6$.",
              "answer": "Hiệu bằng $4$.",
              "checks": [
                {
                  "expr": "10-6",
                  "expect": "4"
                }
              ],
              "why": "Từ $10$ bớt $6$ còn $4$. Phép trừ này nằm trong phạm vi $10$."
            },
            {
              "prompt": "Có $5$ cái kẹo, ăn hết $5$ cái. Hỏi còn bao nhiêu cái?",
              "answer": "Còn $0$ cái kẹo.",
              "checks": [
                {
                  "expr": "5-5",
                  "expect": "0"
                }
              ],
              "why": "Bớt hết nhóm đã có thì không còn cái nào. Hiệu bằng $0$."
            }
          ],
          "titleEn": "Subtraction within 10",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-tiep-1",
          "title": "Thắng bao nhiêu phiếu?",
          "titleEn": "How many votes ahead?",
          "summary": "Mỗi cây chọn một màu. Ghép mỗi phiếu xanh với một phiếu vàng để xem bên nào còn dư.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Coi 1 là xanh, 0 là vàng. Tìm lúc xanh thắng sát nhất.",
          "examples": [
            {
              "prompt": "Xanh có 3 phiếu, vàng có 2 phiếu. Xanh hơn vàng mấy phiếu?",
              "steps": [
                {
                  "claim": "Hai phiếu vàng ghép được với hai trong ba phiếu xanh.",
                  "why": "Ghép mỗi phiếu vàng với đúng một phiếu xanh."
                },
                {
                  "claim": "Ta tính được 3-2 = 1.",
                  "why": "Mỗi đôi bỏ đi một phiếu mỗi bên nên số hơn kém vẫn giữ nguyên."
                }
              ],
              "ket": "Kết quả là 1 phiếu.",
              "checks": [
                {
                  "expr": "3-2",
                  "expect": "1"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Xanh có 4 phiếu, vàng có 1 phiếu. Xanh hơn vàng mấy phiếu?",
              "answer": "Kết quả là 3 phiếu.",
              "why": "Mỗi đôi bỏ đi một phiếu mỗi bên nên số hơn kém vẫn giữ nguyên. Ta tính được 4-1 = 3.",
              "checks": [
                {
                  "expr": "4-1",
                  "expect": "3"
                }
              ],
              "stars": 1,
              "hints": [
                "Ghép mỗi phiếu vàng với đúng một phiếu xanh."
              ],
              "ask": {
                "kind": "number",
                "value": 3
              }
            },
            {
              "prompt": "Xanh có 5 phiếu, vàng có 0 phiếu. Xanh hơn vàng mấy phiếu?",
              "answer": "Kết quả là 5 phiếu.",
              "why": "Mỗi đôi bỏ đi một phiếu mỗi bên nên số hơn kém vẫn giữ nguyên. Ta tính được 5-0 = 5.",
              "checks": [
                {
                  "expr": "5-0",
                  "expect": "5"
                }
              ],
              "stars": 2,
              "hints": [
                "Ghép mỗi phiếu vàng với đúng một phiếu xanh."
              ],
              "ask": {
                "kind": "number",
                "value": 5
              }
            },
            {
              "prompt": "Xanh có 5 phiếu, vàng có 4 phiếu. Xanh hơn vàng mấy phiếu?",
              "answer": "Kết quả là 1 phiếu.",
              "why": "Mỗi đôi bỏ đi một phiếu mỗi bên nên số hơn kém vẫn giữ nguyên. Ta tính được 5-4 = 1.",
              "checks": [
                {
                  "expr": "5-4",
                  "expect": "1"
                }
              ],
              "stars": 3,
              "hints": [
                "Ghép mỗi phiếu vàng với đúng một phiếu xanh."
              ],
              "ask": {
                "kind": "number",
                "value": 1
              }
            }
          ]
        }
      ],
      "titleEn": "Addition and subtraction within 10"
    },
    {
      "id": "so-100",
      "title": "Các số đến 100",
      "lessons": [
        {
          "id": "chuc",
          "title": "Chục và đơn vị",
          "summary": "Số $10$ là một chục. Số có hai chữ số gồm chữ số hàng chục và chữ số hàng đơn vị, ví dụ $34$ là $3$ chục và $4$ đơn vị.",
          "examples": [
            {
              "prompt": "Số $34$ có mấy chục và mấy đơn vị?",
              "steps": [
                {
                  "claim": "Chữ số $3$ đứng ở hàng chục, nên có $3$ chục.",
                  "why": "Hàng chục là chữ số bên trái của số có hai chữ số."
                },
                {
                  "claim": "Chữ số $4$ là $4$ đơn vị, và $3$ chục với $4$ đơn vị bằng $34$.",
                  "why": "Ba chục là $30$, thêm $4$ được $34$."
                }
              ],
              "ket": "Số $34$ có $3$ chục và $4$ đơn vị.",
              "checks": [
                {
                  "expr": "3*10+4",
                  "expect": "34"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai chục bằng bao nhiêu?",
              "answer": "Hai chục bằng $20$.",
              "checks": [
                {
                  "expr": "2*10",
                  "expect": "20"
                }
              ],
              "why": "Mỗi chục là $10$ đơn vị. Hai chục là $2$ lần $10$."
            },
            {
              "prompt": "Tính $50+7$.",
              "answer": "Tổng bằng $57$.",
              "checks": [
                {
                  "expr": "50+7",
                  "expect": "57"
                }
              ],
              "why": "Năm chục thêm $7$ đơn vị. Ghép hai hàng được số $57$."
            },
            {
              "prompt": "Tính $20+30$.",
              "answer": "Tổng bằng $50$.",
              "checks": [
                {
                  "expr": "20+30",
                  "expect": "50"
                }
              ],
              "why": "Cộng các chục với nhau. Hai chục thêm ba chục được năm chục."
            }
          ],
          "titleEn": "Tens and ones",
          "figure": "segment",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "so-sanh-chuc",
          "title": "So sánh số có hai chữ số",
          "summary": "So sánh hàng chục trước. Nếu hàng chục bằng nhau thì so sánh hàng đơn vị. Số có hàng chục lớn hơn thì lớn hơn.",
          "examples": [
            {
              "prompt": "So sánh $46$ và $38$.",
              "steps": [
                {
                  "claim": "Số $46$ có $4$ chục, số $38$ có $3$ chục.",
                  "why": "Hàng chục là chữ số bên trái. So sánh hàng này trước hàng đơn vị."
                },
                {
                  "claim": "Vì $4>3$, ta có $46>38$.",
                  "why": "Hàng chục lớn hơn thì cả số lớn hơn, dù hàng đơn vị có thể nhỏ hơn."
                }
              ],
              "ket": "Số $46$ lớn hơn số $38$.",
              "checks": [
                {
                  "expr": "4*10+6-(3*10+8)",
                  "expect": "8"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số nào lớn hơn, $25$ hay $52$?",
              "answer": "Số $52$ lớn hơn số $25$.",
              "checks": [
                {
                  "expr": "5*10+2-(2*10+5)",
                  "expect": "27"
                }
              ],
              "why": "Số $52$ có $5$ chục, số $25$ có $2$ chục. Hàng chục lớn hơn thì số lớn hơn."
            },
            {
              "prompt": "So sánh $61$ và $67$.",
              "answer": "Số $67$ lớn hơn số $61$.",
              "checks": [
                {
                  "expr": "67-61",
                  "expect": "6"
                }
              ],
              "why": "Hai số cùng $6$ chục, nên so sánh hàng đơn vị. Số $7$ lớn hơn số $1$."
            },
            {
              "prompt": "Ba chục và bảy đơn vị là số nào?",
              "answer": "Số đó là $37$.",
              "checks": [
                {
                  "expr": "3*10+7",
                  "expect": "37"
                }
              ],
              "why": "Ba chục là $30$, thêm $7$ đơn vị được $37$."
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
          "id": "cong-khong-nho",
          "title": "Cộng không nhớ trong phạm vi 100",
          "summary": "Cộng không nhớ là cộng từng hàng, hàng đơn vị không vượt quá $9$ và không nhớ sang hàng chục.",
          "examples": [
            {
              "prompt": "Tính $42+35$.",
              "steps": [
                {
                  "claim": "Hàng đơn vị: $2+5=7$.",
                  "why": "Tổng hàng đơn vị nhỏ hơn $10$, nên không nhớ sang hàng chục."
                },
                {
                  "claim": "Hàng chục: $4+3=7$. Tổng bằng $77$.",
                  "why": "Mỗi hàng được cộng riêng. Ghép $7$ chục và $7$ đơn vị được $77$."
                }
              ],
              "ket": "Tổng bằng $77$.",
              "checks": [
                {
                  "expr": "42+35",
                  "expect": "77"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $21+46$.",
              "answer": "Tổng bằng $67$.",
              "checks": [
                {
                  "expr": "21+46",
                  "expect": "67"
                }
              ],
              "why": "Hàng đơn vị $1+6$ và hàng chục $2+4$ đều không nhớ."
            },
            {
              "prompt": "Tính $50+30$.",
              "answer": "Tổng bằng $80$.",
              "checks": [
                {
                  "expr": "50+30",
                  "expect": "80"
                }
              ],
              "why": "Hai số tròn chục cộng theo hàng chục. Năm chục thêm ba chục được tám chục."
            },
            {
              "prompt": "Tính $14+5$.",
              "answer": "Tổng bằng $19$.",
              "checks": [
                {
                  "expr": "14+5",
                  "expect": "19"
                }
              ],
              "why": "Chỉ hàng đơn vị đổi. Phép $4+5$ bằng $9$, chưa tới $10$."
            },
            {
              "prompt": "Tính $35+42$.",
              "answer": "Tổng bằng $77$.",
              "checks": [
                {
                  "expr": "35+42",
                  "expect": "77"
                }
              ],
              "why": "Hàng đơn vị $5+2$ và hàng chục $3+4$ đều không nhớ."
            }
          ],
          "titleEn": "Adding without carrying within 100",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "tru-khong-nho",
          "title": "Trừ không nhớ trong phạm vi 100",
          "summary": "Trừ không nhớ là trừ từng hàng khi chữ số hàng đơn vị của số bị trừ không nhỏ hơn chữ số của số trừ. Không mượn sang hàng chục.",
          "examples": [
            {
              "prompt": "Tính $57-24$.",
              "steps": [
                {
                  "claim": "Hàng đơn vị: $7-4=3$.",
                  "why": "Chữ số $7$ lớn hơn $4$, nên trừ được ngay và không mượn."
                },
                {
                  "claim": "Hàng chục: $5-2=3$. Hiệu bằng $33$.",
                  "why": "Hàng chục trừ riêng. Ghép $3$ chục và $3$ đơn vị được $33$."
                }
              ],
              "ket": "Hiệu bằng $33$.",
              "checks": [
                {
                  "expr": "57-24",
                  "expect": "33"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $68-35$.",
              "answer": "Hiệu bằng $33$.",
              "checks": [
                {
                  "expr": "68-35",
                  "expect": "33"
                }
              ],
              "why": "Hàng đơn vị $8-5$ và hàng chục $6-3$ đều trừ được, không mượn."
            },
            {
              "prompt": "Tính $90-40$.",
              "answer": "Hiệu bằng $50$.",
              "checks": [
                {
                  "expr": "90-40",
                  "expect": "50"
                }
              ],
              "why": "Trừ các chục với nhau. Chín chục bớt bốn chục còn năm chục."
            },
            {
              "prompt": "Tính $29-6$.",
              "answer": "Hiệu bằng $23$.",
              "checks": [
                {
                  "expr": "29-6",
                  "expect": "23"
                }
              ],
              "why": "Chỉ hàng đơn vị đổi. Phép $9-6$ bằng $3$, hàng chục giữ nguyên."
            },
            {
              "prompt": "Tính $75-23$.",
              "answer": "Hiệu bằng $52$.",
              "checks": [
                {
                  "expr": "75-23",
                  "expect": "52"
                }
              ],
              "why": "Hàng đơn vị $5-3$ và hàng chục $7-2$ đều trừ được, không mượn."
            }
          ],
          "titleEn": "Subtracting without borrowing within 100",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Numbers to 100"
    },
    {
      "id": "do-xem",
      "title": "Đo độ dài, xem giờ và xem lịch",
      "lessons": [
        {
          "id": "hinh-quen",
          "title": "Hình tròn, hình vuông và hình tam giác",
          "summary": "Hình tròn có một đường cong khép kín. Hình vuông có $4$ cạnh. Hình tam giác có $3$ cạnh. Hình chữ nhật có $4$ cạnh.",
          "examples": [
            {
              "prompt": "Một hình tam giác có $3$ cạnh. Hai hình tam giác có tất cả bao nhiêu cạnh?",
              "steps": [
                {
                  "claim": "Mỗi hình có $3$ cạnh.",
                  "why": "Đếm cạnh của một hình tam giác được ba."
                },
                {
                  "claim": "Hai hình có $3+3=6$ cạnh.",
                  "why": "Cộng số cạnh của từng hình. Mỗi cạnh được đếm một lần."
                }
              ],
              "ket": "Hai hình có tất cả $6$ cạnh.",
              "checks": [
                {
                  "expr": "3+3",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một hình tam giác và một hình vuông có tất cả bao nhiêu cạnh?",
              "answer": "Có tất cả $7$ cạnh.",
              "checks": [
                {
                  "expr": "3+4",
                  "expect": "7"
                }
              ],
              "why": "Tam giác có ba cạnh, hình vuông có bốn cạnh. Cộng hai số cạnh."
            },
            {
              "prompt": "Ba hình tam giác có tất cả bao nhiêu cạnh?",
              "answer": "Có tất cả $9$ cạnh.",
              "checks": [
                {
                  "expr": "3*3",
                  "expect": "9"
                }
              ],
              "why": "Mỗi hình tam giác có ba cạnh. Ba hình thì lấy ba lần số ba."
            },
            {
              "prompt": "Hai hình chữ nhật có tất cả bao nhiêu cạnh?",
              "answer": "Có tất cả $8$ cạnh.",
              "checks": [
                {
                  "expr": "4+4",
                  "expect": "8"
                }
              ],
              "why": "Mỗi hình chữ nhật có bốn cạnh. Hai hình thì cộng bốn với bốn."
            }
          ],
          "titleEn": "Circles, squares and triangles",
          "figure": "basic-shapes",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "do-cm",
          "title": "Đo độ dài bằng xentimét",
          "summary": "Xentimét là đơn vị đo độ dài. Đoạn dài hơn thì số xentimét lớn hơn. Cộng hai đoạn khi muốn biết cả độ dài.",
          "examples": [
            {
              "prompt": "Một bút chì dài $12$ xentimét, một cục tẩy dài $3$ xentimét. Bút chì dài hơn tẩy bao nhiêu xentimét?",
              "steps": [
                {
                  "claim": "Lấy độ dài bút chì trừ độ dài tẩy.",
                  "why": "Phần dài hơn là hiệu của hai số đo cùng đơn vị xentimét."
                },
                {
                  "claim": "Hiệu bằng $12-3=9$ xentimét.",
                  "why": "Phép trừ $12$ bớt $3$ còn $9$."
                }
              ],
              "ket": "Bút chì dài hơn $9$ xentimét.",
              "checks": [
                {
                  "expr": "12-3",
                  "expect": "9"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đoạn $7$ xentimét nối với đoạn $2$ xentimét. Cả đoạn dài bao nhiêu?",
              "answer": "Cả đoạn dài $9$ xentimét.",
              "checks": [
                {
                  "expr": "7+2",
                  "expect": "9"
                }
              ],
              "why": "Hai đoạn cùng đơn vị xentimét thì cộng độ dài."
            },
            {
              "prompt": "Thước dài $20$ xentimét, bút dài $15$ xentimét. Thước dài hơn bao nhiêu?",
              "answer": "Thước dài hơn $5$ xentimét.",
              "checks": [
                {
                  "expr": "20-15",
                  "expect": "5"
                }
              ],
              "why": "Hiệu hai số đo cho phần dài hơn."
            },
            {
              "prompt": "Một gang tay dài $10$ xentimét. Hai gang tay đặt nối nhau dài bao nhiêu?",
              "answer": "Dài $20$ xentimét.",
              "checks": [
                {
                  "expr": "10+10",
                  "expect": "20"
                }
              ],
              "why": "Hai lần cùng một độ dài thì cộng hai số đo."
            }
          ],
          "titleEn": "Measuring length in centimetres",
          "figure": "segment",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "xem-gio",
          "title": "Xem giờ đúng",
          "summary": "Giờ đúng là lúc kim phút chỉ số $12$ và kim giờ chỉ một số. Từ $2$ giờ đúng đến $5$ giờ đúng là $3$ giờ.",
          "examples": [
            {
              "prompt": "Kim giờ chỉ số $3$, kim phút chỉ số $12$. Bây giờ là mấy giờ đúng? Từ lúc đó đến $6$ giờ đúng còn mấy giờ?",
              "steps": [
                {
                  "claim": "Kim phút ở số $12$ nên đang giờ đúng. Kim giờ ở số $3$, vậy là $3$ giờ đúng.",
                  "why": "Giờ đúng khi kim phút chỉ đúng số $12$."
                },
                {
                  "claim": "Từ $3$ giờ đến $6$ giờ là $6-3=3$ giờ.",
                  "why": "Trừ hai số trên mặt đồng hồ để biết khoảng giờ đúng."
                }
              ],
              "ket": "Bây giờ là $3$ giờ đúng, và còn $3$ giờ nữa đến $6$ giờ đúng.",
              "checks": [
                {
                  "expr": "6-3",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Kim giờ chỉ $8$, kim phút chỉ $12$. Đó là mấy giờ đúng?",
              "answer": "Đó là $8$ giờ đúng.",
              "checks": [
                {
                  "expr": "7+1",
                  "expect": "8"
                }
              ],
              "why": "Kim phút ở số $12$ nghĩa là đúng giờ. Số kim giờ chỉ chính là số giờ."
            },
            {
              "prompt": "Từ $1$ giờ đúng đến $4$ giờ đúng là mấy giờ?",
              "answer": "Là $3$ giờ.",
              "checks": [
                {
                  "expr": "4-1",
                  "expect": "3"
                }
              ],
              "why": "Hiệu hai giờ đúng trên mặt đồng hồ là khoảng thời gian."
            },
            {
              "prompt": "Bây giờ $9$ giờ đúng. Thêm $1$ giờ nữa là mấy giờ?",
              "answer": "Là $10$ giờ đúng.",
              "checks": [
                {
                  "expr": "9+1",
                  "expect": "10"
                }
              ],
              "why": "Thêm một giờ đúng là đi tới số tiếp theo trên mặt đồng hồ."
            }
          ],
          "titleEn": "Telling the time to the hour",
          "figure": "clock",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "xem-lich",
          "title": "Xem lịch",
          "summary": "Một tuần có $7$ ngày. Lịch ghi ngày, tháng và năm. Biết số ngày đã qua trong tháng thì số ngày còn lại bằng số ngày của tháng trừ số ngày đã qua.",
          "examples": [
            {
              "prompt": "Tháng $3$ có $31$ ngày. Đã qua $10$ ngày. Còn bao nhiêu ngày trong tháng?",
              "steps": [
                {
                  "claim": "Tháng $3$ có $31$ ngày.",
                  "why": "Nhìn lịch ở hàng tháng $3$ để biết tháng này có bao nhiêu ngày."
                },
                {
                  "claim": "Còn $31-10=21$ ngày.",
                  "why": "Số ngày còn lại là hiệu giữa số ngày của tháng và số ngày đã qua."
                }
              ],
              "ket": "Còn $21$ ngày.",
              "checks": [
                {
                  "expr": "31-10",
                  "expect": "21"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai tuần có bao nhiêu ngày?",
              "answer": "Hai tuần có $14$ ngày.",
              "checks": [
                {
                  "expr": "7*2",
                  "expect": "14"
                }
              ],
              "why": "Mỗi tuần có bảy ngày. Hai tuần là hai lần bảy ngày."
            },
            {
              "prompt": "Tháng $4$ có $30$ ngày. Đã qua $12$ ngày. Còn bao nhiêu ngày?",
              "answer": "Còn $18$ ngày.",
              "checks": [
                {
                  "expr": "30-12",
                  "expect": "18"
                }
              ],
              "why": "Lấy số ngày của tháng trừ số ngày đã qua."
            },
            {
              "prompt": "Một tuần đã qua $3$ ngày. Còn bao nhiêu ngày trong tuần?",
              "answer": "Còn $4$ ngày.",
              "checks": [
                {
                  "expr": "7-3",
                  "expect": "4"
                }
              ],
              "why": "Một tuần có bảy ngày. Bảy trừ ba ngày đã qua còn bốn ngày."
            }
          ],
          "titleEn": "Reading a calendar",
          "figure": "calendar",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Measuring length, telling the time and reading a calendar"
    },
    {
      "id": "kinh-te-1",
      "title": "Toán và kinh tế trong đời sống",
      "titleEn": "Everyday maths and economics",
      "lessons": [
        {
          "id": "doi-the",
          "title": "Đổi thẻ ở hội chợ",
          "titleEn": "Trading tokens at the fair",
          "summary": "Mỗi món quà cần một số thẻ. Chọn món vừa đủ thẻ rồi đếm xem còn lại bao nhiêu.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Có 6 thẻ, đổi một nhãn dán hết 2 thẻ. Còn mấy thẻ?",
              "steps": [
                {
                  "claim": "Cần đưa 2 thẻ.",
                  "why": "Số thẻ đã dùng và số thẻ còn lại gộp thành số thẻ lúc đầu."
                },
                {
                  "claim": "Ta tính được $6-2=4$.",
                  "why": "Bớt số thẻ đã đưa cho quầy quà."
                }
              ],
              "ket": "Kết quả là 4 thẻ.",
              "checks": [
                {
                  "expr": "6-2",
                  "expect": "4"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Có 5 thẻ, đổi một nhãn dán hết 1 thẻ. Còn mấy thẻ?",
              "answer": "Kết quả là 4 thẻ.",
              "why": "Bớt số thẻ đã đưa cho quầy quà. Ta tính được $5-1=4$.",
              "checks": [
                {
                  "expr": "5-1",
                  "expect": "4"
                }
              ],
              "stars": 1,
              "hints": [
                "Bớt số thẻ đã đưa cho quầy quà."
              ],
              "ask": {
                "kind": "number",
                "value": 4
              }
            },
            {
              "prompt": "Có 9 thẻ, đổi một nhãn dán hết 4 thẻ. Còn mấy thẻ?",
              "answer": "Kết quả là 5 thẻ.",
              "why": "Bớt số thẻ đã đưa cho quầy quà. Ta tính được $9-4=5$.",
              "checks": [
                {
                  "expr": "9-4",
                  "expect": "5"
                }
              ],
              "stars": 2,
              "hints": [
                "Bớt số thẻ đã đưa cho quầy quà."
              ],
              "ask": {
                "kind": "number",
                "value": 5
              }
            },
            {
              "prompt": "Có 8 thẻ, đổi một nhãn dán hết 8 thẻ. Còn mấy thẻ?",
              "answer": "Kết quả là 0 thẻ.",
              "why": "Bớt số thẻ đã đưa cho quầy quà. Ta tính được $8-8=0$.",
              "checks": [
                {
                  "expr": "8-8",
                  "expect": "0"
                }
              ],
              "stars": 3,
              "hints": [
                "Bớt số thẻ đã đưa cho quầy quà."
              ],
              "ask": {
                "kind": "number",
                "value": 0
              }
            },
            {
              "prompt": "Có 10 thẻ, đổi một nhãn dán hết 3 thẻ và một cái kẹp hết 4 thẻ. Còn mấy thẻ?",
              "answer": "Kết quả là 3 thẻ.",
              "why": "Bớt lần lượt số thẻ đã dùng cho từng món quà. Ta tính được $10-3-4=3$.",
              "checks": [
                {
                  "expr": "10-3-4",
                  "expect": "3"
                }
              ]
            }
          ]
        },
        {
          "id": "gom-the",
          "title": "Gộp thẻ để chọn quà",
          "titleEn": "Pooling tokens for a prize",
          "summary": "Hai bạn có thể góp thẻ để đổi chung một món quà.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Lan góp 3 thẻ, An góp 2 thẻ. Cả hai có mấy thẻ?",
              "steps": [
                {
                  "claim": "Lan có 3 thẻ, An có 2 thẻ.",
                  "why": "Hai nhóm thẻ riêng biệt gộp lại có số thẻ bằng tổng của hai nhóm."
                },
                {
                  "claim": "Ta tính được $3+2=5$.",
                  "why": "Cộng số thẻ của hai bạn lại."
                }
              ],
              "ket": "Kết quả là 5 thẻ.",
              "checks": [
                {
                  "expr": "3+2",
                  "expect": "5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Lan góp 2 thẻ, An góp 4 thẻ. Cả hai có mấy thẻ?",
              "answer": "Kết quả là 6 thẻ.",
              "why": "Cộng số thẻ của hai bạn lại. Ta tính được $2+4=6$.",
              "checks": [
                {
                  "expr": "2+4",
                  "expect": "6"
                }
              ],
              "stars": 1,
              "hints": [
                "Cộng số thẻ của hai bạn lại."
              ],
              "ask": {
                "kind": "number",
                "value": 6
              }
            },
            {
              "prompt": "Lan góp 5 thẻ, An góp 3 thẻ. Cả hai có mấy thẻ?",
              "answer": "Kết quả là 8 thẻ.",
              "why": "Cộng số thẻ của hai bạn lại. Ta tính được $5+3=8$.",
              "checks": [
                {
                  "expr": "5+3",
                  "expect": "8"
                }
              ],
              "stars": 2,
              "hints": [
                "Cộng số thẻ của hai bạn lại."
              ],
              "ask": {
                "kind": "number",
                "value": 8
              }
            },
            {
              "prompt": "Lan góp 4 thẻ, An góp 6 thẻ. Cả hai có mấy thẻ?",
              "answer": "Kết quả là 10 thẻ.",
              "why": "Cộng số thẻ của hai bạn lại. Ta tính được $4+6=10$.",
              "checks": [
                {
                  "expr": "4+6",
                  "expect": "10"
                }
              ],
              "stars": 3,
              "hints": [
                "Cộng số thẻ của hai bạn lại."
              ],
              "ask": {
                "kind": "number",
                "value": 10
              }
            },
            {
              "prompt": "Lan góp 3 thẻ, An góp 4 thẻ, Bình góp 2 thẻ. Cả ba bạn có mấy thẻ?",
              "answer": "Kết quả là 9 thẻ.",
              "why": "Cộng số thẻ của cả ba bạn lại với nhau. Ta tính được $3+4+2=9$.",
              "checks": [
                {
                  "expr": "3+4+2",
                  "expect": "9"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
