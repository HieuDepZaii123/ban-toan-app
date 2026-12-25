// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeBook } from "./types.ts";

export const lop02: GradeBook = {
  "grade": 2,
  "band": "tieu-hoc",
  "title": "Phép cộng, phép trừ trong phạm vi 100, bảng nhân, bảng chia và số đến 1000.",
  "titleEn": "Addition and subtraction within 100, multiplication and division tables, and numbers to 1000.",
  "chapters": [
    {
      "id": "cong-tru",
      "title": "Cộng và trừ trong phạm vi 100",
      "lessons": [
        {
          "id": "cong-nho",
          "title": "Phép cộng có nhớ",
          "summary": "Khi cộng hàng đơn vị được từ $10$ trở lên, viết chữ số đơn vị và nhớ $1$ sang hàng chục.",
          "examples": [
            {
              "prompt": "Tính $27+15$.",
              "steps": [
                {
                  "claim": "Hàng đơn vị: $7+5=12$, viết $2$ và nhớ $1$.",
                  "why": "Tổng hàng đơn vị lớn hơn $9$, nên tách thành $1$ chục và $2$ đơn vị."
                },
                {
                  "claim": "Hàng chục: $2+1+1=4$. Vậy tổng bằng $42$.",
                  "why": "Chữ số nhớ $1$ được cộng vào hàng chục cùng với $2$ và $1$."
                }
              ],
              "ket": "Tổng bằng $42$.",
              "checks": [
                {
                  "expr": "27+15",
                  "expect": "42"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $36+8$.",
              "answer": "Tổng bằng $44$.",
              "checks": [
                {
                  "expr": "36+8",
                  "expect": "44"
                }
              ],
              "why": "Hàng đơn vị $6+8$ bằng $14$, viết $4$ nhớ $1$. Hàng chục thành $4$."
            },
            {
              "prompt": "Tính $50+18$.",
              "answer": "Tổng bằng $68$.",
              "checks": [
                {
                  "expr": "50+18",
                  "expect": "68"
                }
              ],
              "why": "Hàng đơn vị $0+8$ viết $8$. Hàng chục $5+1$ bằng $6$, tổng là $68$."
            },
            {
              "prompt": "Tính $19+21$.",
              "answer": "Tổng bằng $40$.",
              "checks": [
                {
                  "expr": "19+21",
                  "expect": "40"
                }
              ],
              "why": "Hàng đơn vị $9+1$ bằng $10$, nhớ $1$ sang hàng chục và được $40$."
            },
            {
              "prompt": "Tính $47+35$.",
              "answer": "Tổng bằng $82$.",
              "checks": [
                {
                  "expr": "47+35",
                  "expect": "82"
                }
              ],
              "why": "Hàng đơn vị $7+5$ bằng $12$, viết $2$ nhớ $1$. Hàng chục $4+3+1$ bằng $8$."
            }
          ],
          "titleEn": "Addition with carrying",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "tru-nho",
          "title": "Phép trừ có nhớ",
          "summary": "Khi chữ số hàng đơn vị của số bị trừ nhỏ hơn số trừ, mượn $1$ chục. Một chục mượn thành $10$ đơn vị rồi mới trừ.",
          "examples": [
            {
              "prompt": "Tính $42-15$.",
              "steps": [
                {
                  "claim": "Hàng đơn vị không đủ: mượn $1$ chục, $12-5=7$.",
                  "why": "Chữ số $2$ nhỏ hơn $5$, nên mượn một chục thành mười hai đơn vị."
                },
                {
                  "claim": "Hàng chục còn $3-1=2$. Hiệu bằng $27$.",
                  "why": "Chục đã cho mượn không được tính lại. Còn lại hai chục và bảy đơn vị."
                }
              ],
              "ket": "Hiệu bằng $27$.",
              "checks": [
                {
                  "expr": "42-15",
                  "expect": "27"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $30-7$.",
              "answer": "Hiệu bằng $23$.",
              "checks": [
                {
                  "expr": "30-7",
                  "expect": "23"
                }
              ],
              "why": "Mượn một chục từ $30$. Mười đơn vị trừ $7$ còn $3$, và còn hai chục."
            },
            {
              "prompt": "Tính $51-16$.",
              "answer": "Hiệu bằng $35$.",
              "checks": [
                {
                  "expr": "51-16",
                  "expect": "35"
                }
              ],
              "why": "Hàng đơn vị mượn một chục. Sau khi trừ hai hàng, hiệu là $35$."
            },
            {
              "prompt": "Tính $40-25$.",
              "answer": "Hiệu bằng $15$.",
              "checks": [
                {
                  "expr": "40-25",
                  "expect": "15"
                }
              ],
              "why": "Số $40$ không có đơn vị sẵn, nên mượn một chục trước khi trừ $5$."
            },
            {
              "prompt": "Tính $63-27$.",
              "answer": "Hiệu bằng $36$.",
              "checks": [
                {
                  "expr": "63-27",
                  "expect": "36"
                }
              ],
              "why": "Hàng đơn vị mượn một chục: $13-7=6$. Hàng chục: $5-2$ (đã mượn) bằng $3$. Hiệu là $36$."
            }
          ],
          "titleEn": "Subtraction with borrowing",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-2",
          "title": "Chia thẻ theo một mốc",
          "titleEn": "Splitting cards at a cutoff",
          "summary": "Một cây quyết định đặt câu hỏi để chia nhóm. Thẻ có số không lớn hơn mốc đi về bên trái.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Dịch vạch chia một bước rồi xem thẻ nào đổi bên.",
          "examples": [
            {
              "prompt": "Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 3, có mấy thẻ đi sang phải?",
              "steps": [
                {
                  "claim": "Bên trái có 3 thẻ.",
                  "why": "Đếm các thẻ từ 1 đến mốc trước."
                },
                {
                  "claim": "Ta tính được 8-3 = 5.",
                  "why": "Lấy tổng số thẻ trừ số thẻ bên trái."
                }
              ],
              "ket": "Kết quả là 5 thẻ.",
              "checks": [
                {
                  "expr": "8-3",
                  "expect": "5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 2, có mấy thẻ đi sang phải?",
              "answer": "Kết quả là 6 thẻ.",
              "why": "Lấy tổng số thẻ trừ số thẻ bên trái. Ta tính được 8-2 = 6.",
              "checks": [
                {
                  "expr": "8-2",
                  "expect": "6"
                }
              ],
              "stars": 1,
              "hints": [
                "Đếm các thẻ từ 1 đến mốc trước."
              ],
              "ask": {
                "kind": "number",
                "value": 6
              }
            },
            {
              "prompt": "Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 6, có mấy thẻ đi sang phải?",
              "answer": "Kết quả là 2 thẻ.",
              "why": "Lấy tổng số thẻ trừ số thẻ bên trái. Ta tính được 8-6 = 2.",
              "checks": [
                {
                  "expr": "8-6",
                  "expect": "2"
                }
              ],
              "stars": 2,
              "hints": [
                "Đếm các thẻ từ 1 đến mốc trước."
              ],
              "ask": {
                "kind": "number",
                "value": 2
              }
            },
            {
              "prompt": "Các thẻ mang số từ 1 đến 8, mỗi số một thẻ. Với mốc 7, có mấy thẻ đi sang phải?",
              "answer": "Kết quả là 1 thẻ.",
              "why": "Lấy tổng số thẻ trừ số thẻ bên trái. Ta tính được 8-7 = 1.",
              "checks": [
                {
                  "expr": "8-7",
                  "expect": "1"
                }
              ],
              "stars": 3,
              "hints": [
                "Đếm các thẻ từ 1 đến mốc trước."
              ],
              "ask": {
                "kind": "number",
                "value": 1
              }
            }
          ]
        }
      ],
      "titleEn": "Addition and subtraction within 100"
    },
    {
      "id": "nhan",
      "title": "Bảng nhân và bảng chia",
      "lessons": [
        {
          "id": "bang-nhan",
          "title": "Bảng nhân $2$ và bảng nhân $5$",
          "summary": "Nhân là cộng lặp lại cùng một số. Bốn lần số $5$ viết là $5\\times 4$ và bằng $20$.",
          "examples": [
            {
              "prompt": "Mỗi túi có $5$ viên bi. Có $4$ túi. Hỏi có tất cả bao nhiêu viên?",
              "steps": [
                {
                  "claim": "Bốn túi là bốn lần số $5$.",
                  "why": "Số viên mỗi túi giống nhau, nên dùng phép nhân."
                },
                {
                  "claim": "Ta có $5\\times 4=20$ viên.",
                  "why": "Bảng nhân $5$: năm, mười, mười lăm, hai mươi."
                }
              ],
              "ket": "Có tất cả $20$ viên bi.",
              "checks": [
                {
                  "expr": "5*4",
                  "expect": "20"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $2\\times 6$.",
              "answer": "Tích bằng $12$.",
              "checks": [
                {
                  "expr": "2*6",
                  "expect": "12"
                }
              ],
              "why": "Sáu lần số $2$ là $12$. Đây là kết quả trong bảng nhân $2$."
            },
            {
              "prompt": "Tính $5\\times 5$.",
              "answer": "Tích bằng $25$.",
              "checks": [
                {
                  "expr": "5*5",
                  "expect": "25"
                }
              ],
              "why": "Năm lần số $5$ bằng $25$. Bảng nhân $5$ kết thúc ở năm mươi khi nhân với mười."
            },
            {
              "prompt": "Tính $2\\times 9$.",
              "answer": "Tích bằng $18$.",
              "checks": [
                {
                  "expr": "2*9",
                  "expect": "18"
                }
              ],
              "why": "Chín lần số $2$ bằng $18$. Cộng chín số $2$ cũng ra cùng kết quả."
            }
          ],
          "titleEn": "The $2$ and $5$ times tables",
          "figure": "count",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "bang-chia",
          "title": "Phép chia hết",
          "summary": "Phép chia viết bằng dấu hai chấm. Ta có $20:4=5$ vì $4\\times 5=20$, và phép chia này hết, không dư.",
          "examples": [
            {
              "prompt": "Có $20$ cái kẹo, tính $20:4$. Mỗi bạn được bao nhiêu cái?",
              "steps": [
                {
                  "claim": "Tìm số $n$ sao cho $4\\times n=20$.",
                  "why": "Chia đều nghĩa là các phần bằng nhau và hết kẹo."
                },
                {
                  "claim": "Vì $4\\times 5=20$, mỗi bạn được $5$ cái.",
                  "why": "Phép nhân lại kiểm tra phép chia. Không còn kẹo dư."
                }
              ],
              "ket": "Mỗi bạn được $5$ cái kẹo.",
              "checks": [
                {
                  "expr": "20/4",
                  "expect": "5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $18:2$.",
              "answer": "Thương bằng $9$.",
              "checks": [
                {
                  "expr": "18/2",
                  "expect": "9"
                }
              ],
              "why": "Hai nhân $9$ bằng $18$, nên chia hết và thương là $9$."
            },
            {
              "prompt": "Tính $15:5$.",
              "answer": "Thương bằng $3$.",
              "checks": [
                {
                  "expr": "15/5",
                  "expect": "3"
                }
              ],
              "why": "Năm nhân $3$ bằng $15$. Phép chia này hết, không có dư."
            },
            {
              "prompt": "Tính $16:2$.",
              "answer": "Thương bằng $8$.",
              "checks": [
                {
                  "expr": "16/2",
                  "expect": "8"
                }
              ],
              "why": "Hai nhân $8$ bằng $16$. Thương của phép chia hết là $8$."
            }
          ],
          "titleEn": "Exact division",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-tiep-2",
          "title": "Khung ảnh có bao nhiêu ô?",
          "titleEn": "Counting pixels in a window",
          "summary": "Máy đọc ảnh bằng cách nhìn từng vùng nhỏ. Khung chữ nhật có các hàng dài bằng nhau.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Dịch khung một bước. Số ô trong khung có đổi không?",
          "examples": [
            {
              "prompt": "Khung có 3 hàng, mỗi hàng 3 ô. Máy nhìn thấy mấy ô trong một lần?",
              "steps": [
                {
                  "claim": "Ba hàng cho 3 + 3 + 3 ô.",
                  "why": "Đếm số ô của một hàng rồi cộng lại cho đủ số hàng."
                },
                {
                  "claim": "Ta tính được 3 × 3 = 9.",
                  "why": "Phép nhân viết gọn phép cộng các nhóm bằng nhau."
                }
              ],
              "ket": "Kết quả là 9 ô.",
              "checks": [
                {
                  "expr": "3*3",
                  "expect": "9"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Khung có 2 hàng, mỗi hàng 4 ô. Máy nhìn thấy mấy ô trong một lần?",
              "answer": "Kết quả là 8 ô.",
              "why": "Phép nhân viết gọn phép cộng các nhóm bằng nhau. Ta tính được 2 × 4 = 8.",
              "checks": [
                {
                  "expr": "2*4",
                  "expect": "8"
                }
              ],
              "stars": 1,
              "hints": [
                "Đếm số ô của một hàng rồi cộng lại cho đủ số hàng."
              ],
              "ask": {
                "kind": "number",
                "value": 8
              }
            },
            {
              "prompt": "Khung có 5 hàng, mỗi hàng 3 ô. Máy nhìn thấy mấy ô trong một lần?",
              "answer": "Kết quả là 15 ô.",
              "why": "Phép nhân viết gọn phép cộng các nhóm bằng nhau. Ta tính được 5 × 3 = 15.",
              "checks": [
                {
                  "expr": "5*3",
                  "expect": "15"
                }
              ],
              "stars": 2,
              "hints": [
                "Đếm số ô của một hàng rồi cộng lại cho đủ số hàng."
              ],
              "ask": {
                "kind": "number",
                "value": 15
              }
            },
            {
              "prompt": "Khung có 4 hàng, mỗi hàng 5 ô. Máy nhìn thấy mấy ô trong một lần?",
              "answer": "Kết quả là 20 ô.",
              "why": "Phép nhân viết gọn phép cộng các nhóm bằng nhau. Ta tính được 4 × 5 = 20.",
              "checks": [
                {
                  "expr": "4*5",
                  "expect": "20"
                }
              ],
              "stars": 3,
              "hints": [
                "Đếm số ô của một hàng rồi cộng lại cho đủ số hàng."
              ],
              "ask": {
                "kind": "number",
                "value": 20
              }
            }
          ]
        }
      ],
      "titleEn": "Multiplication and division tables"
    },
    {
      "id": "den-1000",
      "title": "Các số đến 1000",
      "lessons": [
        {
          "id": "tram",
          "title": "Trăm, chục và đơn vị",
          "summary": "Số $100$ là một trăm. Số $1000$ là mười trăm. Số $246$ gồm $2$ trăm, $4$ chục và $6$ đơn vị.",
          "examples": [
            {
              "prompt": "Viết số gồm $2$ trăm, $4$ chục và $6$ đơn vị.",
              "steps": [
                {
                  "claim": "Hai trăm là $200$, bốn chục là $40$.",
                  "why": "Mỗi hàng có giá trị riêng: trăm, chục, rồi đơn vị."
                },
                {
                  "claim": "Cộng $200+40+6=246$.",
                  "why": "Ghép ba hàng được số có ba chữ số."
                }
              ],
              "ket": "Số cần viết là $246$.",
              "checks": [
                {
                  "expr": "2*100+4*10+6",
                  "expect": "246"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Ba trăm bằng bao nhiêu?",
              "answer": "Ba trăm bằng $300$.",
              "checks": [
                {
                  "expr": "3*100",
                  "expect": "300"
                }
              ],
              "why": "Mỗi trăm là $100$ đơn vị. Ba trăm là $3$ lần $100$."
            },
            {
              "prompt": "Tính $400+50$.",
              "answer": "Tổng bằng $450$.",
              "checks": [
                {
                  "expr": "400+50",
                  "expect": "450"
                }
              ],
              "why": "Bốn trăm thêm năm chục. Hàng đơn vị vẫn là $0$."
            },
            {
              "prompt": "Tính $1000-1$.",
              "answer": "Hiệu bằng $999$.",
              "checks": [
                {
                  "expr": "1000-1",
                  "expect": "999"
                }
              ],
              "why": "Số đứng ngay trước $1000$ là $999$. Bớt một đơn vị khỏi một nghìn."
            }
          ],
          "titleEn": "Hundreds, tens and ones",
          "figure": "segment",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "so-sanh-tram",
          "title": "So sánh số có ba chữ số",
          "summary": "So sánh hàng trăm trước. Nếu hàng trăm bằng nhau thì so sánh hàng chục, rồi mới đến hàng đơn vị.",
          "examples": [
            {
              "prompt": "So sánh $305$ và $350$.",
              "steps": [
                {
                  "claim": "Cả hai số có $3$ trăm.",
                  "why": "Hàng trăm bằng nhau nên chưa kết luận được số nào lớn hơn."
                },
                {
                  "claim": "Hàng chục của $350$ là $5$, của $305$ là $0$, nên $350>305$.",
                  "why": "Hàng chục lớn hơn thì số lớn hơn. Hàng đơn vị không đổi kết luận này."
                }
              ],
              "ket": "Số $350$ lớn hơn số $305$.",
              "checks": [
                {
                  "expr": "350-305",
                  "expect": "45"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số nào lớn hơn, $280$ hay $802$?",
              "answer": "Số $802$ lớn hơn.",
              "checks": [
                {
                  "expr": "802-280",
                  "expect": "522"
                }
              ],
              "why": "Số $802$ có $8$ trăm, số $280$ có $2$ trăm. Hàng trăm lớn hơn thì số lớn hơn."
            },
            {
              "prompt": "So sánh $640$ và $604$.",
              "answer": "Số $640$ lớn hơn số $604$.",
              "checks": [
                {
                  "expr": "640-604",
                  "expect": "36"
                }
              ],
              "why": "Cùng $6$ trăm. Hàng chục $4$ lớn hơn hàng chục $0$."
            },
            {
              "prompt": "Số gồm $7$ trăm và $8$ đơn vị là số nào?",
              "answer": "Số đó là $708$.",
              "checks": [
                {
                  "expr": "7*100+8",
                  "expect": "708"
                }
              ],
              "why": "Không có chục thì chữ số hàng chục là $0$. Ghép $700$ với $8$ được $708$."
            }
          ],
          "titleEn": "Comparing three-digit numbers",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Numbers to 1000"
    },
    {
      "id": "do-dai",
      "title": "Độ dài đường gấp khúc",
      "lessons": [
        {
          "id": "gap-khuc",
          "title": "Độ dài đường gấp khúc",
          "summary": "Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng. Đo cùng một đơn vị rồi mới cộng.",
          "examples": [
            {
              "prompt": "Đường gấp khúc có ba đoạn dài $4$ xentimét, $5$ xentimét và $6$ xentimét. Cả đường dài bao nhiêu xentimét?",
              "steps": [
                {
                  "claim": "Cộng $4+5$ được $9$.",
                  "why": "Hai đoạn đầu cùng đơn vị xentimét, nên cộng được."
                },
                {
                  "claim": "Cộng tiếp $9+6=15$ xentimét.",
                  "why": "Đoạn thứ ba cũng tính bằng xentimét. Tổng ba đoạn là độ dài cả đường."
                }
              ],
              "ket": "Đường gấp khúc dài $15$ xentimét.",
              "checks": [
                {
                  "expr": "4+5+6",
                  "expect": "15"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai đoạn $8$ xentimét và $7$ xentimét. Tổng dài bao nhiêu?",
              "answer": "Tổng dài $15$ xentimét.",
              "checks": [
                {
                  "expr": "8+7",
                  "expect": "15"
                }
              ],
              "why": "Hai đoạn cùng đơn vị xentimét. Cộng độ dài được độ dài đường gấp khúc hai đoạn."
            },
            {
              "prompt": "Hình tam giác có ba cạnh $3$, $4$ và $5$ xentimét. Chu vi bằng bao nhiêu?",
              "answer": "Chu vi bằng $12$ xentimét.",
              "checks": [
                {
                  "expr": "3+4+5",
                  "expect": "12"
                }
              ],
              "why": "Chu vi là tổng độ dài các cạnh. Ba cạnh cùng đơn vị nên cộng được."
            },
            {
              "prompt": "Đoạn $20$ xentimét bớt đi $6$ xentimét. Còn bao nhiêu?",
              "answer": "Còn $14$ xentimét.",
              "checks": [
                {
                  "expr": "20-6",
                  "expect": "14"
                }
              ],
              "why": "Bớt một phần của đoạn thì lấy hiệu hai độ dài cùng đơn vị."
            }
          ],
          "titleEn": "Length of a broken line",
          "figure": "segment",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "met-cm",
          "title": "Mét và xentimét",
          "summary": "Một mét bằng $100$ xentimét. Đổi mét ra xentimét thì nhân với $100$. Đổi xentimét ra mét thì chia cho $100$ khi số xentimét chia hết cho $100$.",
          "examples": [
            {
              "prompt": "Đổi $3$ mét ra xentimét và đổi $200$ xentimét ra mét.",
              "steps": [
                {
                  "claim": "Ba mét bằng $3\\times 100=300$ xentimét.",
                  "why": "Mỗi mét có một trăm xentimét. Nhân số mét với $100$."
                },
                {
                  "claim": "Hai trăm xentimét bằng $200:100=2$ mét.",
                  "why": "Chia cho $100$ vì một mét chứa đúng một trăm xentimét."
                }
              ],
              "ket": "Ba mét bằng $300$ xentimét và $200$ xentimét bằng $2$ mét.",
              "checks": [
                {
                  "expr": "3*100",
                  "expect": "300"
                },
                {
                  "expr": "200/100",
                  "expect": "2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đổi $5$ mét ra xentimét.",
              "answer": "Bằng $500$ xentimét.",
              "checks": [
                {
                  "expr": "5*100",
                  "expect": "500"
                }
              ],
              "why": "Nhân số mét với $100$. Năm mét là năm trăm xentimét."
            },
            {
              "prompt": "Đổi $400$ xentimét ra mét.",
              "answer": "Bằng $4$ mét.",
              "checks": [
                {
                  "expr": "400/100",
                  "expect": "4"
                }
              ],
              "why": "Chia số xentimét cho $100$. Bốn trăm xentimét là bốn mét."
            },
            {
              "prompt": "Một đoạn $1$ mét nối với một đoạn $20$ xentimét. Cả đoạn dài bao nhiêu xentimét?",
              "answer": "Cả đoạn dài $120$ xentimét.",
              "checks": [
                {
                  "expr": "100+20",
                  "expect": "120"
                }
              ],
              "why": "Đổi mét ra xentimét trước khi cộng. Một mét là $100$ xentimét, thêm $20$ được $120$."
            }
          ],
          "titleEn": "Metres and centimetres",
          "figure": "ruler",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Length of a broken line"
    },
    {
      "id": "kinh-te-2",
      "title": "Toán và kinh tế trong đời sống",
      "titleEn": "Everyday maths and economics",
      "lessons": [
        {
          "id": "tiet-kiem",
          "title": "Tiết kiệm để mua sách",
          "titleEn": "Saving for a book",
          "summary": "Đặt mục tiêu rồi tính xem còn thiếu bao nhiêu. Các số tiền trong bài đều tính bằng nghìn đồng.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Sách giá 35 nghìn đồng. Mai đã dành được 12 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?",
              "steps": [
                {
                  "claim": "Mai đã có 12 nghìn đồng.",
                  "why": "Tiền đã có cộng với phần còn thiếu vừa bằng giá sách."
                },
                {
                  "claim": "Ta tính được $35-12=23$.",
                  "why": "Lấy giá sách trừ số tiền đã có."
                }
              ],
              "ket": "Kết quả là 23 nghìn đồng.",
              "checks": [
                {
                  "expr": "35-12",
                  "expect": "23"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Sách giá 28 nghìn đồng. Mai đã dành được 15 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 13 nghìn đồng.",
              "why": "Lấy giá sách trừ số tiền đã có. Ta tính được $28-15=13$.",
              "checks": [
                {
                  "expr": "28-15",
                  "expect": "13"
                }
              ],
              "stars": 1,
              "hints": [
                "Lấy giá sách trừ số tiền đã có."
              ],
              "ask": {
                "kind": "number",
                "value": 13
              }
            },
            {
              "prompt": "Sách giá 50 nghìn đồng. Mai đã dành được 26 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 24 nghìn đồng.",
              "why": "Lấy giá sách trừ số tiền đã có. Ta tính được $50-26=24$.",
              "checks": [
                {
                  "expr": "50-26",
                  "expect": "24"
                }
              ],
              "stars": 2,
              "hints": [
                "Lấy giá sách trừ số tiền đã có."
              ],
              "ask": {
                "kind": "number",
                "value": 24
              }
            },
            {
              "prompt": "Sách giá 82 nghìn đồng. Mai đã dành được 47 nghìn đồng. Mai cần thêm bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 35 nghìn đồng.",
              "why": "Lấy giá sách trừ số tiền đã có. Ta tính được $82-47=35$.",
              "checks": [
                {
                  "expr": "82-47",
                  "expect": "35"
                }
              ],
              "stars": 3,
              "hints": [
                "Lấy giá sách trừ số tiền đã có."
              ],
              "ask": {
                "kind": "number",
                "value": 35
              }
            },
            {
              "prompt": "Sách giá 64 nghìn đồng. Mai đã có 38 nghìn đồng và mẹ cho thêm 10 nghìn đồng. Mai còn cần thêm bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 16 nghìn đồng.",
              "why": "Lấy giá sách trừ lần lượt số tiền Mai đã có và số tiền mẹ cho. Ta tính được $64-38-10=16$.",
              "checks": [
                {
                  "expr": "64-38-10",
                  "expect": "16"
                }
              ]
            }
          ]
        },
        {
          "id": "gio-hang",
          "title": "Giỏ hàng hai món",
          "titleEn": "A two-item basket",
          "summary": "Trước khi mua hàng, cộng giá từng món để biết cần mang bao nhiêu tiền.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Một hộp bút giá 24 nghìn đồng và một quyển sổ giá 18 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?",
              "steps": [
                {
                  "claim": "Cả hai giá đều tính bằng nghìn đồng.",
                  "why": "Tổng tiền gồm giá của cả hai món khi không có phụ phí hay giảm giá."
                },
                {
                  "claim": "Ta tính được $24+18=42$.",
                  "why": "Cộng giá hộp bút với giá quyển sổ."
                }
              ],
              "ket": "Kết quả là 42 nghìn đồng.",
              "checks": [
                {
                  "expr": "24+18",
                  "expect": "42"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Một hộp bút giá 12 nghìn đồng và một quyển sổ giá 15 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 27 nghìn đồng.",
              "why": "Cộng giá hộp bút với giá quyển sổ. Ta tính được $12+15=27$.",
              "checks": [
                {
                  "expr": "12+15",
                  "expect": "27"
                }
              ],
              "stars": 1,
              "hints": [
                "Cộng giá hộp bút với giá quyển sổ."
              ],
              "ask": {
                "kind": "number",
                "value": 27
              }
            },
            {
              "prompt": "Một hộp bút giá 35 nghìn đồng và một quyển sổ giá 27 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 62 nghìn đồng.",
              "why": "Cộng giá hộp bút với giá quyển sổ. Ta tính được $35+27=62$.",
              "checks": [
                {
                  "expr": "35+27",
                  "expect": "62"
                }
              ],
              "stars": 2,
              "hints": [
                "Cộng giá hộp bút với giá quyển sổ."
              ],
              "ask": {
                "kind": "number",
                "value": 62
              }
            },
            {
              "prompt": "Một hộp bút giá 46 nghìn đồng và một quyển sổ giá 49 nghìn đồng. Mua cả hai hết bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 95 nghìn đồng.",
              "why": "Cộng giá hộp bút với giá quyển sổ. Ta tính được $46+49=95$.",
              "checks": [
                {
                  "expr": "46+49",
                  "expect": "95"
                }
              ],
              "stars": 3,
              "hints": [
                "Cộng giá hộp bút với giá quyển sổ."
              ],
              "ask": {
                "kind": "number",
                "value": 95
              }
            },
            {
              "prompt": "Mua một hộp bút giá 24 nghìn đồng, một quyển sổ giá 18 nghìn đồng và một cục tẩy giá 5 nghìn đồng. Mua cả ba món hết bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 47 nghìn đồng.",
              "why": "Cộng giá của cả ba món để biết tổng số tiền phải trả. Ta tính được $24+18+5=47$.",
              "checks": [
                {
                  "expr": "24+18+5",
                  "expect": "47"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
