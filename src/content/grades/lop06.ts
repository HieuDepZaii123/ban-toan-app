// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeBook } from "./types.ts";

export const lop06: GradeBook = {
  "grade": 6,
  "band": "thcs",
  "title": "Số tự nhiên, số nguyên tố, phân số âm, hỗn số, ước lượng và hình đều.",
  "titleEn": "Natural numbers, prime numbers, negative fractions, mixed numbers, estimation and regular shapes.",
  "chapters": [
    {
      "id": "so-tu-nhien",
      "title": "Số tự nhiên",
      "lessons": [
        {
          "id": "thu-tu-tinh",
          "title": "Thứ tự thực hiện phép tính",
          "summary": "Trong một dãy tính, làm trong ngoặc trước, rồi nhân và chia, sau đó mới cộng và trừ. Các phép cùng mức làm từ trái sang phải.",
          "examples": [
            {
              "prompt": "Tính $2+3\\cdot 4$.",
              "steps": [
                {
                  "claim": "Nhân trước: $3\\cdot 4=12$.",
                  "why": "Phép nhân đứng trước phép cộng khi không có ngoặc."
                },
                {
                  "claim": "Cộng sau: $2+12=14$.",
                  "why": "Chỉ cộng sau khi đã có tích. Làm $2+3$ trước sẽ ra một kết quả khác."
                }
              ],
              "ket": "Giá trị của biểu thức bằng $14$.",
              "checks": [
                {
                  "expr": "2+3*4",
                  "expect": "14"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $(2+3)\\cdot 4$.",
              "answer": "Giá trị bằng $20$.",
              "checks": [
                {
                  "expr": "(2+3)*4",
                  "expect": "20"
                }
              ],
              "why": "Ngoặc bắt buộc cộng hai số trước. Tổng $5$ nhân với $4$ bằng $20$."
            },
            {
              "prompt": "Tính $20-6\\div 2$.",
              "answer": "Giá trị bằng $17$.",
              "checks": [
                {
                  "expr": "20-6/2",
                  "expect": "17"
                }
              ],
              "why": "Phép chia đứng trước phép trừ. Thương $3$ được trừ khỏi $20$."
            },
            {
              "prompt": "Tính $8\\div 2+1$.",
              "answer": "Giá trị bằng $5$.",
              "checks": [
                {
                  "expr": "8/2+1",
                  "expect": "5"
                }
              ],
              "why": "Chia trước được $4$, rồi cộng $1$. Không cộng $2$ với $1$ trước khi chia."
            },
            {
              "prompt": "Tính $36-4\\cdot(2+3)^2:5$.",
              "answer": "Giá trị bằng $16$.",
              "checks": [
                {
                  "expr": "36-4*(2+3)**2/5",
                  "expect": "16"
                }
              ],
              "why": "Làm trong ngoặc $2+3=5$, lũy thừa $5^2=25$, rồi $4\\cdot 25:5=20$. Cuối cùng $36-20=16$."
            },
            {
              "prompt": "Bạn An tính $12-3\\cdot 2+8:4$ bằng cách làm từ trái sang phải: $12-3=9$, $9\\cdot 2=18$, $18+8=26$, $26:4=6{,}5$. Bạn khác làm $(12-3)\\cdot 2+8:4=20$. Giá trị đúng của biểu thức là bao nhiêu?",
              "answer": "Giá trị đúng là $8$.",
              "checks": [
                {
                  "expr": "12-3*2+8/4",
                  "expect": "8"
                }
              ],
              "why": "Nhân và chia làm trước cộng và trừ: $3\\cdot 2=6$ và $8:4=2$, nên $12-6+2=8$. Bạn An làm cả dãy từ trái sang phải mà không ưu tiên nhân, chia. Bạn kia tự thêm dấu ngoặc quanh $12-3$ nên ra $20$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$6{,}5$",
                  "$20$",
                  "$8$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Order of operations",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "luy-thua",
          "title": "Lũy thừa với số mũ tự nhiên",
          "summary": "Với số mũ nguyên dương, $a^n$ là tích của $n$ thừa số bằng $a$. Đặc biệt, $a^1=a$. Số mũ cho biết có bao nhiêu thừa số $a$ trong tích.",
          "examples": [
            {
              "prompt": "Tính $2^5$.",
              "steps": [
                {
                  "claim": "Năm thừa số $2$ nhân với nhau: $2\\cdot 2\\cdot 2\\cdot 2\\cdot 2$.",
                  "why": "Số mũ $5$ đếm số thừa số, không phải cộng thêm $5$."
                },
                {
                  "claim": "Tích bằng $32$.",
                  "why": "Nhân lần lượt được $4$, $8$, $16$, rồi $32$."
                }
              ],
              "ket": "Giá trị bằng $32$.",
              "checks": [
                {
                  "expr": "2**5",
                  "expect": "32"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $3^3$.",
              "answer": "Giá trị bằng $27$.",
              "checks": [
                {
                  "expr": "3**3",
                  "expect": "27"
                }
              ],
              "why": "Ba thừa số $3$ nhân với nhau. Tích $3\\cdot 3\\cdot 3$ bằng $27$."
            },
            {
              "prompt": "Tính $10^2$.",
              "answer": "Giá trị bằng $100$.",
              "checks": [
                {
                  "expr": "10**2",
                  "expect": "100"
                }
              ],
              "why": "Bình phương của $10$ là tích của hai thừa số $10$."
            },
            {
              "prompt": "Tính $5^1$.",
              "answer": "Giá trị bằng $5$.",
              "checks": [
                {
                  "expr": "5**1",
                  "expect": "5"
                }
              ],
              "why": "Số mũ $1$ nghĩa là còn đúng một thừa số, bằng chính cơ số."
            },
            {
              "prompt": "Viết $2^3\\cdot 2^4$ thành một lũy thừa của $2$ rồi tính giá trị.",
              "answer": "Tích bằng $2^7=128$.",
              "checks": [
                {
                  "expr": "2**3*2**4",
                  "expect": "128"
                }
              ],
              "why": "Nhân các lũy thừa cùng cơ số thì cộng số mũ: $3+4=7$, và $2^7=128$."
            },
            {
              "prompt": "Bạn Bình viết $2^3\\cdot 2^2=2^6$ vì $3\\cdot 2=6$. Phép tính đúng là cách nào?",
              "answer": "Phép tính đúng là $2^3\\cdot 2^2=2^5=32$.",
              "checks": [
                {
                  "expr": "2**3*2**2",
                  "expect": "32"
                }
              ],
              "why": "Nhân hai lũy thừa cùng cơ số thì giữ cơ số và cộng số mũ: $2^{3+2}=2^5=32$. Bạn Bình nhân hai số mũ nên ra $2^6$. Cách làm $4^5$ là nhân cả hai cơ số và cộng số mũ, đều sai.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$2^3\\cdot 2^2=2^6=64$",
                  "$2^3\\cdot 2^2=2^5=32$",
                  "$2^3\\cdot 2^2=4^5=1024$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Powers with natural-number exponents",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Natural numbers"
    },
    {
      "id": "chia-het",
      "title": "Tính chia hết",
      "lessons": [
        {
          "id": "ucln",
          "title": "Ước chung lớn nhất và bội chung nhỏ nhất",
          "summary": "Ước chung lớn nhất của hai số nguyên dương là số nguyên dương lớn nhất mà cả hai số cùng chia hết cho nó. Bội chung nhỏ nhất là số nguyên dương nhỏ nhất chia hết cho cả hai số.",
          "examples": [
            {
              "prompt": "Tìm ước chung lớn nhất và bội chung nhỏ nhất của $12$ và $18$.",
              "steps": [
                {
                  "claim": "Ước chung lớn nhất bằng $6$.",
                  "why": "Số $6$ là ước của cả $12$ và $18$. Không có ước chung nào lớn hơn."
                },
                {
                  "claim": "Bội chung nhỏ nhất bằng $36$.",
                  "why": "Tích hai số chia cho ước chung lớn nhất cũng ra $36$. Đây là bội chung dương nhỏ nhất."
                }
              ],
              "ket": "Ước chung lớn nhất bằng $6$ và bội chung nhỏ nhất bằng $36$.",
              "checks": [
                {
                  "expr": "gcd(12,18)",
                  "expect": "6"
                },
                {
                  "expr": "lcm(12,18)",
                  "expect": "36"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tìm ước chung lớn nhất của $8$ và $12$.",
              "answer": "Ước chung lớn nhất bằng $4$.",
              "checks": [
                {
                  "expr": "gcd(8,12)",
                  "expect": "4"
                }
              ],
              "why": "Số $4$ là ước của cả $8$ và $12$. Không có ước chung dương nào lớn hơn."
            },
            {
              "prompt": "Tìm bội chung nhỏ nhất của $4$ và $6$.",
              "answer": "Bội chung nhỏ nhất bằng $12$.",
              "checks": [
                {
                  "expr": "lcm(4,6)",
                  "expect": "12"
                }
              ],
              "why": "Số $12$ là bội chung dương nhỏ nhất của $4$ và của $6$."
            },
            {
              "prompt": "Số $135$ có chia hết cho $9$ không? Hãy dùng tổng các chữ số.",
              "answer": "Có, vì tổng chữ số bằng $9$ và $135=9\\cdot 15$.",
              "checks": [
                {
                  "expr": "1+3+5",
                  "expect": "9"
                }
              ],
              "why": "Một số chia hết cho $9$ khi tổng các chữ số của nó chia hết cho $9$."
            },
            {
              "prompt": "An cứ $6$ ngày trực nhật một lần, Bình cứ $8$ ngày trực nhật một lần. Hôm nay hai bạn cùng trực. Sau ít nhất bao nhiêu ngày nữa hai bạn lại cùng trực?",
              "answer": "Sau ít nhất $24$ ngày.",
              "checks": [
                {
                  "expr": "lcm(6,8)",
                  "expect": "24"
                }
              ],
              "why": "Số ngày phải là bội chung của $6$ và $8$. Bội chung nhỏ nhất là $24$."
            },
            {
              "prompt": "Bạn Chi tìm bội chung nhỏ nhất của $6$ và $9$ bằng cách nhân hai số: $6\\cdot 9=54$. Bội chung nhỏ nhất đúng là bao nhiêu?",
              "answer": "Bội chung nhỏ nhất đúng là $18$.",
              "checks": [
                {
                  "expr": "lcm(6,9)",
                  "expect": "18"
                }
              ],
              "why": "Các bội của $9$ là $9;\\ 18;\\ 27;\\dots$ và số nhỏ nhất chia hết cho $6$ là $18$. Tích $6\\cdot 9=54$ là một bội chung nhưng không nhỏ nhất, vì hai số có ước chung $3$. Còn $3$ là ước chung lớn nhất chứ không phải bội chung nhỏ nhất.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$54$",
                  "$3$",
                  "$18$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Highest common factor and lowest common multiple",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "so-nguyen-to",
          "title": "Số nguyên tố và phân tích thừa số nguyên tố",
          "summary": "Số nguyên tố là số nguyên lớn hơn $1$, chỉ có hai ước dương là $1$ và chính nó. Hợp số có ước khác hai ước đó. Mọi hợp số viết được thành tích các số nguyên tố.",
          "examples": [
            {
              "prompt": "Số $13$ là số nguyên tố hay hợp số? Phân tích $12$ thành tích các số nguyên tố.",
              "steps": [
                {
                  "claim": "Số $13$ là số nguyên tố.",
                  "why": "Số $13$ lớn hơn $1$ và không chia hết cho $2$, $3$ hay $5$, tức không có ước dương nào khác $1$ và $13$."
                },
                {
                  "claim": "Ta có $12=2^2\\cdot 3$.",
                  "why": "Tách $12=2\\cdot 6$, rồi $6=2\\cdot 3$. Các thừa số $2$ và $3$ đều là số nguyên tố."
                }
              ],
              "ket": "Số $13$ là số nguyên tố và $12=2^2\\cdot 3$.",
              "checks": [
                {
                  "expr": "isprime(13)",
                  "expect": "True"
                },
                {
                  "expr": "2**2*3",
                  "expect": "12"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số $15$ có phải số nguyên tố không?",
              "answer": "Không. Số $15$ là hợp số vì $15=3\\cdot 5$.",
              "checks": [
                {
                  "expr": "isprime(15)",
                  "expect": "False"
                }
              ],
              "why": "Số $15$ có ước $3$ khác $1$ và khác chính nó, nên không phải số nguyên tố."
            },
            {
              "prompt": "Số $2$ có phải số nguyên tố không?",
              "answer": "Có. Số $2$ là số nguyên tố chẵn duy nhất.",
              "checks": [
                {
                  "expr": "isprime(2)",
                  "expect": "True"
                }
              ],
              "why": "Số $2$ lớn hơn $1$ và chỉ có hai ước dương là $1$ và $2$."
            },
            {
              "prompt": "Kiểm tra phân tích $18=2\\cdot 3^2$.",
              "answer": "Phân tích đúng, vì $2\\cdot 9=18$.",
              "checks": [
                {
                  "expr": "2*3**2",
                  "expect": "18"
                }
              ],
              "why": "Mỗi thừa số đều là số nguyên tố. Bình phương của $3$ đếm hai lần thừa số $3$."
            },
            {
              "prompt": "Số nguyên tố nhỏ nhất lớn hơn $50$ là số nào?",
              "answer": "Số đó là $53$.",
              "checks": [
                {
                  "expr": "nextprime(50)",
                  "expect": "53"
                }
              ],
              "why": "Số $51=3\\cdot 17$ và số $52$ chia hết cho $2$ nên không nguyên tố. Số $53$ không chia hết cho $2$, $3$, $5$, $7$ nên là số nguyên tố."
            },
            {
              "prompt": "Bạn Dũng phân tích $84=2\\cdot 3\\cdot 14$ và nói đó là phân tích ra thừa số nguyên tố. Phân tích ra thừa số nguyên tố đúng của $84$ là cách nào?",
              "answer": "Phân tích đúng là $84=2^2\\cdot 3\\cdot 7$.",
              "checks": [
                {
                  "expr": "2**2*3*7",
                  "expect": "84"
                }
              ],
              "why": "Mọi thừa số trong phân tích phải là số nguyên tố. Số $14=2\\cdot 7$ và $6=2\\cdot 3$ là hợp số nên còn phân tích tiếp được. Phân tích đến cùng thì $84=2\\cdot 2\\cdot 3\\cdot 7=2^2\\cdot 3\\cdot 7$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$84=2\\cdot 6\\cdot 7$",
                  "$84=2^2\\cdot 3\\cdot 7$",
                  "$84=2\\cdot 3\\cdot 14$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Prime numbers and prime factorisation",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Divisibility"
    },
    {
      "id": "so-nguyen",
      "title": "Số nguyên",
      "lessons": [
        {
          "id": "cong-tru-nguyen",
          "title": "Cộng và nhân số nguyên",
          "summary": "Cộng một số âm là trừ trị tuyệt đối của số đó. Tích hai số cùng dấu thì dương, khác dấu thì âm.",
          "examples": [
            {
              "prompt": "Tính $(-3)+5$ và $(-4)\\cdot(-3)$.",
              "steps": [
                {
                  "claim": "Tổng $(-3)+5$ bằng $2$.",
                  "why": "Từ $-3$ đi thêm $5$ đơn vị về phía dương thì tới $2$."
                },
                {
                  "claim": "Tích $(-4)\\cdot(-3)$ bằng $12$.",
                  "why": "Hai thừa số cùng dấu âm, nên tích dương và bằng tích các trị tuyệt đối."
                }
              ],
              "ket": "Tổng bằng $2$ và tích bằng $12$.",
              "checks": [
                {
                  "expr": "-3+5",
                  "expect": "2"
                },
                {
                  "expr": "(-4)*(-3)",
                  "expect": "12"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $7+(-10)$.",
              "answer": "Tổng bằng $-3$.",
              "checks": [
                {
                  "expr": "7+(-10)",
                  "expect": "-3"
                }
              ],
              "why": "Cộng một số âm là trừ trị tuyệt đối của số đó khỏi $7$."
            },
            {
              "prompt": "Tính $(-6)\\cdot 2$.",
              "answer": "Tích bằng $-12$.",
              "checks": [
                {
                  "expr": "(-6)*2",
                  "expect": "-12"
                }
              ],
              "why": "Hai thừa số trái dấu nên tích âm. Giá trị tuyệt đối của tích bằng $6\\cdot 2$, vì vậy tích bằng −12."
            },
            {
              "prompt": "Tính $(-8)-(-3)$.",
              "answer": "Hiệu bằng $-5$.",
              "checks": [
                {
                  "expr": "-8-(-3)",
                  "expect": "-5"
                }
              ],
              "why": "Trừ một số âm là cộng trị tuyệt đối của số đó. Từ $-8$ cộng $3$ được $-5$."
            },
            {
              "prompt": "Tính $(-4)\\cdot 5+(-3)\\cdot(-6)$.",
              "answer": "Giá trị bằng $-2$.",
              "checks": [
                {
                  "expr": "(-4)*5+(-3)*(-6)",
                  "expect": "-2"
                }
              ],
              "why": "Ta có $(-4)\\cdot 5=-20$ và $(-3)\\cdot(-6)=18$, cộng lại được $-20+18=-2$."
            },
            {
              "prompt": "Bạn Hà tính $(-7)-(-4)$ bằng cách bỏ ngoặc: $-7-4=-11$. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $-3$.",
              "checks": [
                {
                  "expr": "(-7)-(-4)",
                  "expect": "-3"
                }
              ],
              "why": "Trừ đi một số âm là cộng với số đối của nó: $(-7)-(-4)=-7+4=-3$. Bạn Hà bỏ ngoặc mà giữ nguyên dấu trừ của $-4$ nên ra $-11$. Nếu đổi dấu cả số bị trừ thì ra $3$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$-3$",
                  "$-11$",
                  "$3$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Adding and multiplying integers",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "tri-tuyet-doi",
          "title": "Trị tuyệt đối và so sánh số nguyên",
          "summary": "Trị tuyệt đối của một số nguyên là khoảng cách từ số đó đến $0$ trên trục số. Số nào nằm bên phải thì lớn hơn.",
          "examples": [
            {
              "prompt": "Tính $|-7|$ và so sánh $-7$ với $-2$.",
              "steps": [
                {
                  "claim": "Trị tuyệt đối $|-7|$ bằng $7$.",
                  "why": "Khoảng cách từ $-7$ đến $0$ bằng $7$ đơn vị. Trị tuyệt đối không âm."
                },
                {
                  "claim": "Ta có $-7<-2$, vì $-7$ nằm bên trái $-2$.",
                  "why": "Trên trục số, số bên trái nhỏ hơn số bên phải."
                }
              ],
              "ket": "Trị tuyệt đối bằng $7$ và $-7<-2$.",
              "checks": [
                {
                  "expr": "Abs(-7)",
                  "expect": "7"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $|4|$ và $|-4|$.",
              "answer": "Cả hai trị tuyệt đối đều bằng $4$.",
              "checks": [
                {
                  "expr": "Abs(-4)",
                  "expect": "4"
                }
              ],
              "why": "Hai số đối nhau có cùng khoảng cách đến $0$, nên cùng trị tuyệt đối."
            },
            {
              "prompt": "Số nào lớn hơn, $-10$ hay $-1$?",
              "answer": "Số $-1$ lớn hơn số $-10$.",
              "checks": [
                {
                  "expr": "Abs(-10)-Abs(-1)",
                  "expect": "9"
                }
              ],
              "why": "Số $-1$ nằm bên phải $-10$ trên trục số. Hiệu hai trị tuyệt đối cho khoảng cách giữa chúng."
            },
            {
              "prompt": "Tính $|-3|+|2|$.",
              "answer": "Tổng bằng $5$.",
              "checks": [
                {
                  "expr": "Abs(-3)+Abs(2)",
                  "expect": "5"
                }
              ],
              "why": "Mỗi trị tuyệt đối là số không âm. Cộng $3$ với $2$ được $5$."
            },
            {
              "prompt": "Tính $|-7|-|3-10|+|-2|$.",
              "answer": "Giá trị bằng $2$.",
              "checks": [
                {
                  "expr": "Abs(-7)-Abs(3-10)+Abs(-2)",
                  "expect": "2"
                }
              ],
              "why": "Ta có $|-7|=7$, $|3-10|=|-7|=7$ và $|-2|=2$, nên giá trị là $7-7+2=2$."
            },
            {
              "prompt": "Bạn Khoa tính $|-5|+|-3|$ bằng cách cộng hai số âm: $-5+(-3)=-8$. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $8$.",
              "checks": [
                {
                  "expr": "Abs(-5)+Abs(-3)",
                  "expect": "8"
                }
              ],
              "why": "Trị tuyệt đối của một số là khoảng cách đến $0$ nên không âm: $|-5|=5$ và $|-3|=3$, tổng là $8$. Bạn Khoa bỏ qua dấu trị tuyệt đối nên ra $-8$. Nếu lấy $|-5|-|-3|$ thì ra $2$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$-8$",
                  "$2$",
                  "$8$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Absolute value and comparing integers",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-6",
          "title": "Sai số có dấu",
          "titleEn": "Signed residuals",
          "summary": "Phần dư bằng giá trị thật trừ dự đoán. Dấu của nó cho biết máy dự đoán cao hay thấp.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Thay đổi độ dốc và tìm một điểm nằm dưới đường dự đoán.",
          "examples": [
            {
              "prompt": "Nhiệt độ thật là -2 °C, dự báo là -5 °C. Phần dư bằng bao nhiêu độ C?",
              "steps": [
                {
                  "claim": "Phép trừ cần tính là −2 − (−5).",
                  "why": "Viết nhiệt độ thật trước dấu trừ."
                },
                {
                  "claim": "Ta tính được -2-(-5) = 3.",
                  "why": "Trừ số âm tương đương cộng số đối của nó."
                }
              ],
              "ket": "Kết quả là 3 °C.",
              "checks": [
                {
                  "expr": "-2-(-5)",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Nhiệt độ thật là 6 °C, dự báo là 8 °C. Phần dư bằng bao nhiêu độ C?",
              "answer": "Kết quả là -2 °C.",
              "why": "Trừ một số là cộng với số đối của nó. Ta tính được 6-(8) = -2.",
              "checks": [
                {
                  "expr": "6-(8)",
                  "expect": "-2"
                }
              ],
              "stars": 1,
              "hints": [
                "Viết nhiệt độ thật trước dấu trừ."
              ],
              "ask": {
                "kind": "number",
                "value": -2
              }
            },
            {
              "prompt": "Nhiệt độ thật là -3 °C, dự báo là 4 °C. Phần dư bằng bao nhiêu độ C?",
              "answer": "Kết quả là -7 °C.",
              "why": "Trừ một số là cộng với số đối của nó. Ta tính được -3-(4) = -7.",
              "checks": [
                {
                  "expr": "-3-(4)",
                  "expect": "-7"
                }
              ],
              "stars": 2,
              "hints": [
                "Viết nhiệt độ thật trước dấu trừ."
              ],
              "ask": {
                "kind": "number",
                "value": -7
              }
            },
            {
              "prompt": "Nhiệt độ thật là -9 °C, dự báo là -2 °C. Phần dư bằng bao nhiêu độ C?",
              "answer": "Kết quả là -7 °C.",
              "why": "Trừ số âm tương đương cộng số đối của nó. Ta tính được -9-(-2) = -7.",
              "checks": [
                {
                  "expr": "-9-(-2)",
                  "expect": "-7"
                }
              ],
              "stars": 3,
              "hints": [
                "Viết nhiệt độ thật trước dấu trừ."
              ],
              "ask": {
                "kind": "number",
                "value": -7
              }
            }
          ]
        },
        {
          "id": "hoc-may-tiep-6",
          "title": "Tìm biên ảnh bằng phép trừ",
          "titleEn": "Detecting edges by subtraction",
          "summary": "Trong ảnh nhị phân, ô sáng mang giá trị 1, ô tối mang giá trị 0. Bộ lọc lấy tổng cột phải trừ tổng cột trái của khung 3 × 3.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Tìm vị trí cho kết quả lớn nhất rồi kiểm tra hai cột ngoài.",
          "examples": [
            {
              "prompt": "Cột trái có 3 ô sáng, cột phải có 1 ô sáng. Đáp ứng của bộ lọc bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Tổng phải là 1 và tổng trái là 3.",
                  "why": "Viết số bên phải trước dấu trừ."
                },
                {
                  "claim": "Ta tính được 1-3 = -2.",
                  "why": "Dấu âm cho biết bên trái có nhiều ô sáng hơn. Hai tổng bằng nhau cho kết quả 0."
                }
              ],
              "ket": "Kết quả là -2.",
              "checks": [
                {
                  "expr": "1-3",
                  "expect": "-2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cột trái có 0 ô sáng, cột phải có 3 ô sáng. Đáp ứng của bộ lọc bằng bao nhiêu?",
              "answer": "Kết quả là 3.",
              "why": "Dấu âm cho biết bên trái có nhiều ô sáng hơn. Hai tổng bằng nhau cho kết quả 0. Ta tính được 3-0 = 3.",
              "checks": [
                {
                  "expr": "3-0",
                  "expect": "3"
                }
              ],
              "stars": 1,
              "hints": [
                "Viết số bên phải trước dấu trừ."
              ],
              "ask": {
                "kind": "number",
                "value": 3
              }
            },
            {
              "prompt": "Cột trái có 2 ô sáng, cột phải có 2 ô sáng. Đáp ứng của bộ lọc bằng bao nhiêu?",
              "answer": "Kết quả là 0.",
              "why": "Dấu âm cho biết bên trái có nhiều ô sáng hơn. Hai tổng bằng nhau cho kết quả 0. Ta tính được 2-2 = 0.",
              "checks": [
                {
                  "expr": "2-2",
                  "expect": "0"
                }
              ],
              "stars": 2,
              "hints": [
                "Viết số bên phải trước dấu trừ."
              ],
              "ask": {
                "kind": "number",
                "value": 0
              }
            },
            {
              "prompt": "Cột trái có 3 ô sáng, cột phải có 0 ô sáng. Đáp ứng của bộ lọc bằng bao nhiêu?",
              "answer": "Kết quả là -3.",
              "why": "Dấu âm cho biết bên trái có nhiều ô sáng hơn. Hai tổng bằng nhau cho kết quả 0. Ta tính được 0-3 = -3.",
              "checks": [
                {
                  "expr": "0-3",
                  "expect": "-3"
                }
              ],
              "stars": 3,
              "hints": [
                "Viết số bên phải trước dấu trừ."
              ],
              "ask": {
                "kind": "number",
                "value": -3
              }
            }
          ]
        }
      ],
      "titleEn": "Integers"
    },
    {
      "id": "phan-so",
      "title": "Phân số âm và hỗn số",
      "lessons": [
        {
          "id": "phan-am",
          "title": "Phân số âm",
          "summary": "Phân số âm là số đối của một phân số dương. Cộng một phân số âm là trừ trị tuyệt đối của phân số đó.",
          "examples": [
            {
              "prompt": "Tính $\\left(-\\frac{1}{2}\\right)+\\frac{3}{4}$.",
              "steps": [
                {
                  "claim": "Quy đồng mẫu $4$: $-\\frac{2}{4}+\\frac{3}{4}$.",
                  "why": "Mẫu chung của $2$ và $4$ là $4$. Phân số âm giữ dấu trừ ở tử."
                },
                {
                  "claim": "Tổng bằng $\\frac{1}{4}$.",
                  "why": "Cộng tử $-2+3$ được $1$. Kết quả dương vì trị tuyệt đối của số hạng dương lớn hơn."
                }
              ],
              "ket": "Tổng bằng $\\frac{1}{4}$.",
              "checks": [
                {
                  "expr": "Rational(-1,2)+Rational(3,4)",
                  "expect": "Rational(1,4)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $\\frac{2}{5}+\\left(-\\frac{1}{5}\\right)$.",
              "answer": "Tổng bằng $\\frac{1}{5}$.",
              "checks": [
                {
                  "expr": "Rational(2,5)+Rational(-1,5)",
                  "expect": "Rational(1,5)"
                }
              ],
              "why": "Cùng mẫu thì cộng tử. Tử $2+(-1)$ bằng $1$."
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
              "why": "Một phân số âm nhân với một phân số dương cho tích âm. Rút gọn được âm một phần hai."
            },
            {
              "prompt": "Số đối của $-\\frac{5}{6}$ bằng bao nhiêu?",
              "answer": "Số đối bằng $\\frac{5}{6}$.",
              "checks": [
                {
                  "expr": "-Rational(-5,6)",
                  "expect": "Rational(5,6)"
                }
              ],
              "why": "Số đối của một số âm là số dương có cùng trị tuyệt đối."
            },
            {
              "prompt": "Tính $\\left(-\\frac{2}{3}\\right)\\cdot\\left(-\\frac{9}{4}\\right)$.",
              "answer": "Tích bằng $\\frac{3}{2}$.",
              "checks": [
                {
                  "expr": "Rational(-2,3)*Rational(-9,4)",
                  "expect": "3/2"
                }
              ],
              "why": "Hai số cùng âm nên tích dương: $\\frac{2\\cdot 9}{3\\cdot 4}=\\frac{18}{12}=\\frac{3}{2}$."
            },
            {
              "prompt": "Bạn Lan tính $-\\frac{1}{2}+\\left(-\\frac{1}{3}\\right)$ bằng cách cộng tử với tử và mẫu với mẫu: $-\\frac{2}{5}$. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $-\\frac{5}{6}$.",
              "checks": [
                {
                  "expr": "Rational(-1,2)+Rational(-1,3)",
                  "expect": "Rational(-5,6)"
                }
              ],
              "why": "Quy đồng mẫu số rồi cộng: $-\\frac{3}{6}+\\left(-\\frac{2}{6}\\right)=-\\frac{5}{6}$. Bạn Lan cộng cả tử và mẫu nên ra $-\\frac{2}{5}$, có độ lớn nhỏ hơn cả $\\frac{1}{2}$, điều vô lý khi cộng thêm một số âm. Còn $-\\frac{1}{6}$ là kết quả khi nhầm hai số cùng dấu thành khác dấu.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$-\\frac{5}{6}$",
                  "$-\\frac{2}{5}$",
                  "$-\\frac{1}{6}$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Negative fractions",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hon-so",
          "title": "Hỗn số",
          "summary": "Hỗn số gồm phần nguyên và một phân số nhỏ hơn $1$. Hỗn số $n\\frac{a}{b}$ bằng $n+\\frac{a}{b}$, với $b\\neq 0$.",
          "examples": [
            {
              "prompt": "Viết hỗn số $2\\frac{1}{3}$ thành phân số.",
              "steps": [
                {
                  "claim": "Phần nguyên $2$ bằng $\\frac{6}{3}$.",
                  "why": "Đổi phần nguyên về phân số cùng mẫu với phần phân số."
                },
                {
                  "claim": "Cộng $\\frac{6}{3}+\\frac{1}{3}=\\frac{7}{3}$.",
                  "why": "Hỗn số là tổng của phần nguyên và phần phân số. Tử $6+1$ bằng $7$."
                }
              ],
              "ket": "Hỗn số bằng $\\frac{7}{3}$.",
              "checks": [
                {
                  "expr": "2+Rational(1,3)",
                  "expect": "Rational(7,3)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Viết $1\\frac{1}{4}$ thành phân số.",
              "answer": "Phân số là $\\frac{5}{4}$.",
              "checks": [
                {
                  "expr": "1+Rational(1,4)",
                  "expect": "Rational(5,4)"
                }
              ],
              "why": "Một đơn vị là bốn phần tư. Thêm một phần tư được năm phần tư."
            },
            {
              "prompt": "Phân số $\\frac{11}{4}$ viết thành hỗn số có phần nguyên nào?",
              "answer": "Phần nguyên là $2$, vì $\\frac{11}{4}=2\\frac{3}{4}$.",
              "checks": [
                {
                  "expr": "11//4",
                  "expect": "2"
                }
              ],
              "why": "Chia tử cho mẫu. Thương nguyên là phần nguyên của hỗn số, dư là tử của phần phân số."
            },
            {
              "prompt": "Tính $3\\frac{1}{2}+1\\frac{1}{2}$.",
              "answer": "Tổng bằng $5$.",
              "checks": [
                {
                  "expr": "(3+Rational(1,2))+(1+Rational(1,2))",
                  "expect": "5"
                }
              ],
              "why": "Cộng phần nguyên với nhau và phần phân số với nhau. Một nửa cộng một nửa thành một đơn vị."
            },
            {
              "prompt": "Tính $2\\frac{1}{3}\\cdot 1\\frac{1}{2}$.",
              "answer": "Tích bằng $\\frac{7}{2}$, tức $3\\frac{1}{2}$.",
              "checks": [
                {
                  "expr": "Rational(7,3)*Rational(3,2)",
                  "expect": "7/2"
                }
              ],
              "why": "Đổi ra phân số: $2\\frac{1}{3}=\\frac{7}{3}$ và $1\\frac{1}{2}=\\frac{3}{2}$. Nhân lại được $\\frac{7}{3}\\cdot\\frac{3}{2}=\\frac{7}{2}$."
            },
            {
              "prompt": "Bạn Minh đổi $2\\frac{3}{4}$ thành phân số bằng cách viết liền hai chữ số: $\\frac{23}{4}$. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $\\frac{11}{4}$.",
              "checks": [
                {
                  "expr": "2+Rational(3,4)",
                  "expect": "Rational(11,4)"
                }
              ],
              "why": "Ta có $2\\frac{3}{4}=2+\\frac{3}{4}=\\frac{2\\cdot 4+3}{4}=\\frac{11}{4}$. Bạn Minh viết liền hai chữ số nên ra $\\frac{23}{4}$. Nếu cộng thẳng phần nguyên với tử thì ra $\\frac{5}{4}$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$\\frac{5}{4}$",
                  "$\\frac{23}{4}$",
                  "$\\frac{11}{4}$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Mixed numbers",
          "figure": "mixed-number",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Negative fractions and mixed numbers"
    },
    {
      "id": "thap-phan",
      "title": "Số thập phân âm và ước lượng",
      "lessons": [
        {
          "id": "thap-phan-am",
          "title": "Số thập phân âm",
          "summary": "Số thập phân âm nằm bên trái số $0$ trên trục số. Cộng một số thập phân âm là đi về phía âm một đoạn bằng trị tuyệt đối của số đó.",
          "examples": [
            {
              "prompt": "Tính $-1{,}5+2{,}5$.",
              "steps": [
                {
                  "claim": "Đổi $-1{,}5=-\\frac{3}{2}$ và $2{,}5=\\frac{5}{2}$.",
                  "why": "Trong ví dụ này, cả hai số đều viết được dưới dạng phân số mẫu $2$ bằng cách rút gọn phân số mẫu $10$ cho 5."
                },
                {
                  "claim": "Tổng bằng $\\frac{2}{2}=1$.",
                  "why": "Cùng mẫu thì cộng tử $-3+5$. Kết quả là số nguyên $1$."
                }
              ],
              "ket": "Tổng bằng $1$.",
              "checks": [
                {
                  "expr": "Rational(-3,2)+Rational(5,2)",
                  "expect": "1"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $-2{,}5+1$.",
              "answer": "Tổng bằng $-1{,}5$.",
              "checks": [
                {
                  "expr": "Rational(-5,2)+1",
                  "expect": "Rational(-3,2)"
                }
              ],
              "why": "Từ $-2{,}5$ đi về phía dương một đơn vị thì tới $-1{,}5$."
            },
            {
              "prompt": "Số nào lớn hơn, $-0{,}4$ hay $-0{,}7$?",
              "answer": "Số $-0{,}4$ lớn hơn.",
              "checks": [
                {
                  "expr": "Rational(-4,10)-Rational(-7,10)",
                  "expect": "Rational(3,10)"
                }
              ],
              "why": "Trên trục số, $-0{,}4$ nằm bên phải $-0{,}7$. Hiệu dương xác nhận chiều so sánh."
            },
            {
              "prompt": "Tính $|-1{,}5|$.",
              "answer": "Trị tuyệt đối bằng $1{,}5$.",
              "checks": [
                {
                  "expr": "Abs(Rational(-3,2))",
                  "expect": "Rational(3,2)"
                }
              ],
              "why": "Trị tuyệt đối của số thập phân âm là số thập phân dương đối với nó."
            },
            {
              "prompt": "Tính $-3{,}6+(-2{,}4)-(-1{,}5)$.",
              "answer": "Giá trị bằng $-4{,}5$.",
              "checks": [
                {
                  "expr": "-Rational(36,10)-Rational(24,10)+Rational(15,10)",
                  "expect": "-9/2"
                }
              ],
              "why": "Ta có $-3{,}6+(-2{,}4)=-6$. Trừ $-1{,}5$ là cộng $1{,}5$, nên $-6+1{,}5=-4{,}5$."
            },
            {
              "prompt": "Bạn Quân tính $-1{,}5+0{,}8$ bằng cách cộng hai trị tuyệt đối rồi đặt dấu trừ: $-2{,}3$. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $-0{,}7$.",
              "checks": [
                {
                  "expr": "Rational(-3,2)+Rational(4,5)",
                  "expect": "Rational(-7,10)"
                }
              ],
              "why": "Hai số khác dấu thì lấy hiệu hai trị tuyệt đối, $1{,}5-0{,}8=0{,}7$, và giữ dấu của số có trị tuyệt đối lớn hơn là dấu trừ, nên kết quả là $-0{,}7$. Bạn Quân cộng hai trị tuyệt đối nên ra $-2{,}3$. Kết quả $0{,}7$ thì sai dấu.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$0{,}7$",
                  "$-2{,}3$",
                  "$-0{,}7$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Negative decimals",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "uoc-luong",
          "title": "Ước lượng kết quả",
          "summary": "Ước lượng một phép tính bằng cách làm tròn từng số tới hàng đang dùng, rồi tính trên các số đã làm tròn. Kết quả ước lượng gần kết quả đúng, và dùng để kiểm tra phép tính.",
          "examples": [
            {
              "prompt": "Ước lượng $48+37$ bằng cách làm tròn đến hàng chục.",
              "steps": [
                {
                  "claim": "Làm tròn $48$ thành $50$ và $37$ thành $40$.",
                  "why": "Chữ số hàng đơn vị từ $5$ trở lên thì tăng hàng chục. Cả hai số đều được làm tròn lên."
                },
                {
                  "claim": "Ước lượng bằng $50+40=90$.",
                  "why": "Cộng hai số đã làm tròn. Tổng đúng $48+37=85$ nằm gần $90$."
                }
              ],
              "ket": "Ước lượng bằng $90$.",
              "checks": [
                {
                  "expr": "round(48,-1)+round(37,-1)",
                  "expect": "90"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Làm tròn $46$ và $23$ đến hàng chục, rồi ước lượng tổng.",
              "answer": "Ước lượng bằng $50+20=70$.",
              "checks": [
                {
                  "expr": "round(46,-1)+round(23,-1)",
                  "expect": "70"
                }
              ],
              "why": "Số $46$ làm tròn thành $50$, số $23$ làm tròn thành $20$. Cộng hai số tròn chục."
            },
            {
              "prompt": "Tổng đúng của $48$ và $37$ bằng bao nhiêu?",
              "answer": "Tổng đúng bằng $85$.",
              "checks": [
                {
                  "expr": "48+37",
                  "expect": "85"
                }
              ],
              "why": "Ước lượng $90$ chỉ để đối chiếu. Phép cộng đúng vẫn tính trên hai số ban đầu."
            },
            {
              "prompt": "Ước lượng $62-18$ đến hàng chục.",
              "answer": "Ước lượng bằng $60-20=40$.",
              "checks": [
                {
                  "expr": "round(62,-1)-round(18,-1)",
                  "expect": "40"
                }
              ],
              "why": "Làm tròn từng số trước khi trừ. Hiệu của hai số tròn chục là ước lượng."
            },
            {
              "prompt": "Ước lượng $397+204$ bằng cách làm tròn đến hàng trăm. Tổng đúng hơn ước lượng bao nhiêu đơn vị?",
              "answer": "Tổng đúng hơn ước lượng $1$ đơn vị.",
              "checks": [
                {
                  "expr": "(397+204)-(400+200)",
                  "expect": "1"
                }
              ],
              "why": "Làm tròn $397\\approx 400$ và $204\\approx 200$ nên ước lượng là $600$. Tổng đúng là $601$, hơn $1$ đơn vị."
            },
            {
              "prompt": "Bạn An ước lượng $48\\cdot 21$ bằng cách làm tròn $48\\approx 50$ và $21\\approx 20$ rồi viết $50\\cdot 20=100$. Ước lượng đúng theo cách làm tròn đó là bao nhiêu?",
              "answer": "Ước lượng đúng là $1000$.",
              "checks": [
                {
                  "expr": "50*20",
                  "expect": "1000"
                }
              ],
              "why": "Sau khi làm tròn thì tính $50\\cdot 20=1000$, vì $5\\cdot 2=10$ và còn hai chữ số $0$ ở hai thừa số. Bạn An chỉ giữ một chữ số $0$ nên ra $100$. Giữ thừa ba chữ số $0$ thì ra $10000$, lớn gấp mười lần.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$1000$",
                  "$100$",
                  "$10000$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Estimating results",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Negative decimals and estimation"
    },
    {
      "id": "ti-so-pt",
      "title": "Tỉ số phần trăm",
      "lessons": [
        {
          "id": "ti-so-phan-tram",
          "title": "Đổi một tỉ số thành phần trăm",
          "summary": "Tỉ số phần trăm của $a$ so với $b$, với $b\\neq 0$, là $\\frac{a}{b}\\cdot 100\\%$. Kết quả cho biết $a$ bằng bao nhiêu phần trăm của $b$.",
          "examples": [
            {
              "prompt": "Một lớp $60$ bạn có $15$ bạn đạt giải. Tỉ số phần trăm bạn đạt giải bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Tỉ số là $\\frac{15}{60}=\\frac{1}{4}$.",
                  "why": "Tử đếm bạn đạt giải, mẫu đếm cả lớp."
                },
                {
                  "claim": "Phần trăm bằng $\\frac{1}{4}\\cdot 100\\%=25\\%$.",
                  "why": "Nhân tỉ số với $100$ để đổi sang phần trăm."
                }
              ],
              "ket": "Tỉ số phần trăm bằng $25\\%$.",
              "checks": [
                {
                  "expr": "Rational(15,60)*100",
                  "expect": "25"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đổi tỉ số $\\frac{3}{5}$ thành phần trăm.",
              "answer": "Tỉ số bằng $60\\%$.",
              "checks": [
                {
                  "expr": "Rational(3,5)*100",
                  "expect": "60"
                }
              ],
              "why": "Nhân phân số với $100$. Ba phần năm là sáu mươi phần trăm."
            },
            {
              "prompt": "So sánh $60\\%$ và $50\\%$. Hiệu bằng bao nhiêu điểm phần trăm?",
              "answer": "Hiệu bằng $10$ điểm phần trăm, nên $60\\%$ lớn hơn.",
              "checks": [
                {
                  "expr": "60-50",
                  "expect": "10"
                }
              ],
              "why": "Hai tỉ số đã đổi về cùng cách viết phần trăm thì trừ các số phần trăm."
            },
            {
              "prompt": "Trong $40$ bạn có $8$ bạn chọn môn A. Tỉ số phần trăm bằng bao nhiêu?",
              "answer": "Tỉ số bằng $20\\%$.",
              "checks": [
                {
                  "expr": "Rational(8,40)*100",
                  "expect": "20"
                }
              ],
              "why": "Chia $8$ cho $40$ được $\\frac{1}{5}$, rồi nhân $100$."
            },
            {
              "prompt": "Giá một món hàng tăng từ $80$ nghìn đồng lên $92$ nghìn đồng. Giá tăng bao nhiêu phần trăm so với giá cũ?",
              "answer": "Giá tăng $15\\%$.",
              "checks": [
                {
                  "expr": "(92-80)/80*100",
                  "expect": "15"
                }
              ],
              "why": "Giá tăng $92-80=12$ nghìn đồng, và $\\frac{12}{80}\\cdot 100\\%=15\\%$."
            },
            {
              "prompt": "Bạn Bình đổi tỉ số $\\frac{3}{8}$ thành phần trăm: $3:8=0{,}375$ nên bằng $0{,}375\\%$. Kết quả đúng là bao nhiêu?",
              "answer": "Kết quả đúng là $37{,}5\\%$.",
              "checks": [
                {
                  "expr": "Rational(3,8)*100",
                  "expect": "Rational(75,2)"
                }
              ],
              "why": "Đổi sang phần trăm thì nhân với $100$: $0{,}375\\cdot 100=37{,}5$, nên $\\frac{3}{8}=37{,}5\\%$. Bạn Bình quên nhân $100$. Nhân nhầm với $1000$ thì ra $375\\%$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$375\\%$",
                  "$0{,}375\\%$",
                  "$37{,}5\\%$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Writing a ratio as a percentage",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "so-sanh-ti-so",
          "title": "So sánh hai tỉ số bằng phần trăm",
          "summary": "Muốn so sánh hai tỉ số, đổi cả hai thành phần trăm rồi so sánh hai số phần trăm. Tỉ số nào có phần trăm lớn hơn thì lớn hơn.",
          "examples": [
            {
              "prompt": "So sánh $\\frac{3}{5}$ và $\\frac{1}{2}$ bằng phần trăm.",
              "steps": [
                {
                  "claim": "Ta có $\\frac{3}{5}=60\\%$ và $\\frac{1}{2}=50\\%$.",
                  "why": "Mỗi tỉ số nhân với $100$ cho một số phần trăm."
                },
                {
                  "claim": "Vì $60>50$, tỉ số $\\frac{3}{5}$ lớn hơn.",
                  "why": "Cùng đơn vị phần trăm thì số lớn hơn ứng với tỉ số lớn hơn."
                }
              ],
              "ket": "Tỉ số $\\frac{3}{5}$ lớn hơn tỉ số $\\frac{1}{2}$.",
              "checks": [
                {
                  "expr": "Rational(3,5)*100-Rational(1,2)*100",
                  "expect": "10"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tỉ số $\\frac{1}{4}$ bằng bao nhiêu phần trăm?",
              "answer": "Bằng $25\\%$.",
              "checks": [
                {
                  "expr": "Rational(1,4)*100",
                  "expect": "25"
                }
              ],
              "why": "Một phần tư của $100$ là $25$."
            },
            {
              "prompt": "Trong hai tỉ số $\\frac{4}{5}$ và $\\frac{3}{4}$, tỉ số nào lớn hơn?",
              "answer": "Tỉ số $\\frac{4}{5}$ lớn hơn, vì $80\\%>75\\%$.",
              "checks": [
                {
                  "expr": "Rational(4,5)*100-Rational(3,4)*100",
                  "expect": "5"
                }
              ],
              "why": "Đổi cả hai tỉ số ra phần trăm. Hiệu $5$ điểm phần trăm cho biết chiều so sánh."
            },
            {
              "prompt": "Nếu $25\\%$ của một số bằng $10$, cả số bằng bao nhiêu?",
              "answer": "Cả số bằng $40$.",
              "checks": [
                {
                  "expr": "10/Rational(25,100)",
                  "expect": "40"
                }
              ],
              "why": "Biết một phần trăm thì chia cho tỉ số phần trăm đó để tìm cả số."
            },
            {
              "prompt": "Lớp A có $21$ nữ trong $30$ bạn, lớp B có $17$ nữ trong $25$ bạn. Tỉ lệ nữ của lớp A cao hơn lớp B bao nhiêu điểm phần trăm?",
              "answer": "Cao hơn $2$ điểm phần trăm.",
              "checks": [
                {
                  "expr": "Rational(21,30)*100-Rational(17,25)*100",
                  "expect": "2"
                }
              ],
              "why": "Lớp A có $\\frac{21}{30}=70\\%$ nữ, lớp B có $\\frac{17}{25}=68\\%$ nữ. Hiệu là $2$ điểm phần trăm."
            },
            {
              "prompt": "Hai bạn so sánh $\\frac{2}{5}$ và $\\frac{3}{8}$: bạn An chọn $\\frac{3}{8}$ vì tử số lớn hơn, bạn Bình chọn $\\frac{3}{8}$ vì mẫu số lớn hơn. Kết luận nào đúng?",
              "answer": "Tỉ số $\\frac{2}{5}$ lớn hơn.",
              "checks": [
                {
                  "expr": "Rational(2,5)*100",
                  "expect": "40"
                },
                {
                  "expr": "Rational(3,8)*100",
                  "expect": "Rational(75,2)"
                }
              ],
              "why": "Đổi cả hai ra phần trăm: $\\frac{2}{5}=40\\%$ và $\\frac{3}{8}=37{,}5\\%$, mà $40\\%>37{,}5\\%$ nên $\\frac{2}{5}$ lớn hơn. Chỉ so tử số hay chỉ so mẫu số đều không đủ, vì cả tử và mẫu cùng thay đổi.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$\\frac{3}{8}$ lớn hơn, vì $3>2$",
                  "$\\frac{2}{5}$ lớn hơn, vì $40\\%>37{,}5\\%$",
                  "$\\frac{3}{8}$ lớn hơn, vì $8>5$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Comparing two ratios using percentages",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Percentages"
    },
    {
      "id": "hinh",
      "title": "Góc và hình đều",
      "lessons": [
        {
          "id": "so-do-goc",
          "title": "Góc và số đo góc",
          "summary": "Một góc có đỉnh và hai cạnh. Số đo góc tính bằng độ. Hai góc kề nhau có chung đỉnh và một cạnh, số đo của góc gộp bằng tổng hai số đo.",
          "examples": [
            {
              "prompt": "Hai góc kề nhau có số đo $50^\\circ$ và $70^\\circ$. Góc gộp bằng bao nhiêu độ?",
              "steps": [
                {
                  "claim": "Cộng hai số đo đã cho.",
                  "why": "Góc gộp gồm đúng hai góc kề, không tính trùng cạnh chung."
                },
                {
                  "claim": "Tổng bằng $120^\\circ$.",
                  "why": "Phép cộng $50+70$ cho số đo của góc lớn."
                }
              ],
              "ket": "Góc gộp bằng $120^\\circ$.",
              "checks": [
                {
                  "expr": "50+70",
                  "expect": "120"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai góc kề bù nhau. Một góc $35^\\circ$. Góc kia bằng bao nhiêu độ?",
              "answer": "Góc kia bằng $145^\\circ$.",
              "checks": [
                {
                  "expr": "180-35",
                  "expect": "145"
                }
              ],
              "why": "Hai góc kề bù có tổng số đo $180^\\circ$. Góc còn lại bằng $180^\\circ$ trừ góc đã biết."
            },
            {
              "prompt": "Chia góc $90^\\circ$ thành hai góc, trong đó một góc bằng $40^\\circ$. Góc còn lại bằng bao nhiêu độ?",
              "answer": "Góc còn lại bằng $50^\\circ$.",
              "checks": [
                {
                  "expr": "90-40",
                  "expect": "50"
                }
              ],
              "why": "Tổng hai góc thành phần bằng số đo góc ban đầu. Trừ góc $40^\\circ$ khỏi góc vuông."
            },
            {
              "prompt": "Ba góc kề nhau $20^\\circ$, $30^\\circ$ và $40^\\circ$ gộp lại bằng bao nhiêu độ?",
              "answer": "Góc gộp bằng $90^\\circ$.",
              "checks": [
                {
                  "expr": "20+30+40",
                  "expect": "90"
                }
              ],
              "why": "Cộng lần lượt ba số đo. Tổng này đúng bằng một góc vuông."
            },
            {
              "prompt": "Ba góc kề nhau gộp thành một góc bẹt. Hai góc đầu là $50^\\circ$ và $75^\\circ$. Góc thứ ba bằng bao nhiêu độ?",
              "answer": "Góc thứ ba bằng $55^\\circ$.",
              "checks": [
                {
                  "expr": "180-50-75",
                  "expect": "55"
                }
              ],
              "why": "Góc bẹt bằng $180^\\circ$, nên góc thứ ba là $180^\\circ-50^\\circ-75^\\circ=55^\\circ$."
            },
            {
              "prompt": "Hai góc kề bù, một góc bằng $70^\\circ$. Bạn Dũng tính góc kia bằng $90^\\circ-70^\\circ=20^\\circ$. Số đo đúng của góc kia là bao nhiêu?",
              "answer": "Số đo đúng là $110^\\circ$.",
              "checks": [
                {
                  "expr": "180-70",
                  "expect": "110"
                }
              ],
              "why": "Hai góc kề bù có tổng bằng $180^\\circ$ nên góc kia là $180^\\circ-70^\\circ=110^\\circ$. Bạn Dũng lấy tổng là $90^\\circ$ của hai góc phụ nhau. Lấy $360^\\circ-70^\\circ$ thì ra $290^\\circ$, đó là tổng các góc quanh một điểm.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$20^\\circ$",
                  "$290^\\circ$",
                  "$110^\\circ$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Angles and measuring angles",
          "figure": "angle",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hinh-deu",
          "title": "Hình đều và trục đối xứng",
          "summary": "Hình đều có các cạnh bằng nhau và các góc bằng nhau. Trục đối xứng chia hình thành hai phần trùng nhau khi gấp. Hình vuông có $4$ trục đối xứng. Tam giác đều có $3$ trục đối xứng.",
          "examples": [
            {
              "prompt": "Hình vuông cạnh $5$ có chu vi bao nhiêu, và có mấy trục đối xứng?",
              "steps": [
                {
                  "claim": "Chu vi bằng $4\\cdot 5=20$.",
                  "why": "Hình vuông có bốn cạnh bằng nhau. Chu vi là tổng độ dài bốn cạnh."
                },
                {
                  "claim": "Hình vuông có $4$ trục đối xứng.",
                  "why": "Hai trục đi qua trung điểm các cạnh đối, hai trục đi theo hai đường chéo."
                }
              ],
              "ket": "Chu vi bằng $20$ và có $4$ trục đối xứng.",
              "checks": [
                {
                  "expr": "4*5",
                  "expect": "20"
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
                  "expr": "3*6",
                  "expect": "18"
                }
              ],
              "why": "Ba cạnh của tam giác đều bằng nhau. Nhân độ dài một cạnh với $3$."
            },
            {
              "prompt": "Hình đều $6$ cạnh, mỗi cạnh dài $4$. Chu vi bằng bao nhiêu?",
              "answer": "Chu vi bằng $24$.",
              "checks": [
                {
                  "expr": "6*4",
                  "expect": "24"
                }
              ],
              "why": "Hình đều có mọi cạnh bằng nhau. Chu vi bằng số cạnh nhân độ dài một cạnh."
            },
            {
              "prompt": "Hình vuông có $4$ trục đối xứng, tam giác đều có $3$ trục. Hiệu số trục bằng bao nhiêu?",
              "answer": "Hiệu bằng $1$ trục.",
              "checks": [
                {
                  "expr": "4-3",
                  "expect": "1"
                }
              ],
              "why": "Lấy số trục của hình vuông trừ số trục của tam giác đều."
            },
            {
              "prompt": "Lục giác đều có chu vi $42$ xentimét. Tam giác đều có cạnh bằng cạnh của lục giác đó thì chu vi bằng bao nhiêu?",
              "answer": "Chu vi tam giác đều bằng $21$ xentimét.",
              "checks": [
                {
                  "expr": "42/6*3",
                  "expect": "21"
                }
              ],
              "why": "Cạnh lục giác là $42:6=7$ cm. Tam giác đều có $3$ cạnh nên chu vi là $3\\cdot 7=21$ cm."
            },
            {
              "prompt": "Bạn Hà đếm trục đối xứng của hình vuông và chỉ kể hai đường chéo. Hình vuông có bao nhiêu trục đối xứng?",
              "answer": "Hình vuông có $4$ trục đối xứng.",
              "checks": [
                {
                  "expr": "2*2",
                  "expect": "4"
                }
              ],
              "why": "Ngoài hai đường chéo, hình vuông còn có hai đường nối trung điểm các cạnh đối diện, tổng cộng $2+2=4$ trục. Bạn Hà bỏ sót hai đường thẳng sau. Còn $8$ là nhầm khi đếm mỗi đường hai lần.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$4$ trục.",
                  "$2$ trục.",
                  "$8$ trục."
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Regular shapes and lines of symmetry",
          "figure": "rect",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "diem-duong",
          "title": "Điểm, đường thẳng, tia và đoạn thẳng",
          "summary": "Điểm không có kích thước. Qua hai điểm phân biệt có đúng một đường thẳng. Tia có một gốc và đi về một phía. Đoạn thẳng có hai đầu mút.",
          "examples": [
            {
              "prompt": "Ba điểm không thẳng hàng xác định bao nhiêu đoạn thẳng?",
              "steps": [
                {
                  "claim": "Mỗi cặp điểm cho một đoạn thẳng.",
                  "why": "Hai điểm phân biệt xác định đúng một đoạn nối chúng."
                },
                {
                  "claim": "Ba điểm cho $3$ đoạn.",
                  "why": "Số cặp chọn từ ba điểm bằng $3$. Ba đoạn này là ba cạnh của một tam giác."
                }
              ],
              "ket": "Ba điểm xác định $3$ đoạn thẳng.",
              "checks": [
                {
                  "expr": "binomial(3,2)",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Bốn điểm, không có ba điểm nào thẳng hàng, xác định bao nhiêu đoạn thẳng?",
              "answer": "Có $6$ đoạn thẳng.",
              "checks": [
                {
                  "expr": "binomial(4,2)",
                  "expect": "6"
                }
              ],
              "why": "Mỗi cặp điểm cho một đoạn. Số cặp chọn từ bốn điểm bằng $6$."
            },
            {
              "prompt": "Đoạn $AB$ dài $9$ xentimét, điểm $M$ nằm giữa và $AM=4$ xentimét. Đoạn $MB$ dài bao nhiêu?",
              "answer": "Đoạn $MB$ dài $5$ xentimét.",
              "checks": [
                {
                  "expr": "9-4",
                  "expect": "5"
                }
              ],
              "why": "Điểm nằm giữa hai đầu mút thì cả đoạn bằng tổng hai đoạn nhỏ."
            },
            {
              "prompt": "Một tia có một gốc. Hai tia khác gốc có tất cả bao nhiêu gốc?",
              "answer": "Có $2$ gốc.",
              "checks": [
                {
                  "expr": "1+1",
                  "expect": "2"
                }
              ],
              "why": "Mỗi tia có đúng một gốc. Hai tia khác gốc thì có hai gốc."
            },
            {
              "prompt": "Có $5$ điểm, không có ba điểm nào thẳng hàng. Có bao nhiêu đường thẳng đi qua hai trong các điểm đó?",
              "answer": "Có $10$ đường thẳng.",
              "checks": [
                {
                  "expr": "binomial(5,2)",
                  "expect": "10"
                }
              ],
              "why": "Mỗi cặp điểm xác định đúng một đường thẳng, nên số đường thẳng là $\\frac{5\\cdot 4}{2}=10$."
            },
            {
              "prompt": "Có $6$ điểm, không có ba điểm nào thẳng hàng. Bạn Khoa tính số đoạn thẳng nối từng cặp điểm bằng $6\\cdot 5=30$. Số đoạn thẳng đúng là bao nhiêu?",
              "answer": "Có $15$ đoạn thẳng.",
              "checks": [
                {
                  "expr": "6*5/2",
                  "expect": "15"
                }
              ],
              "why": "Mỗi điểm nối với $5$ điểm còn lại nên có $6\\cdot 5=30$ cách chọn có thứ tự, nhưng đoạn $AB$ và đoạn $BA$ là một, nên số đoạn thẳng là $30:2=15$. Bạn Khoa đếm mỗi đoạn hai lần. Lấy $6\\cdot 6=36$ thì tính cả đoạn nối một điểm với chính nó.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$30$ đoạn thẳng.",
                  "$15$ đoạn thẳng.",
                  "$36$ đoạn thẳng."
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Points, lines, rays and line segments",
          "figure": "segment",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hinh-hop-6",
          "title": "Hình hộp chữ nhật và hình lập phương",
          "summary": "Hình hộp chữ nhật và hình lập phương đều có $6$ mặt, $12$ cạnh và $8$ đỉnh. Mọi mặt của hình lập phương là hình vuông bằng nhau nên diện tích toàn phần bằng $6a^2$ với cạnh $a$.",
          "examples": [
            {
              "prompt": "Một hình lập phương có cạnh $3$ xentimét. Tính diện tích một mặt và diện tích toàn phần.",
              "steps": [
                {
                  "claim": "Diện tích một mặt vuông là $3^2=9$ xentimét vuông.",
                  "why": "Mỗi mặt của hình lập phương là hình vuông cạnh $3$ xentimét."
                },
                {
                  "claim": "Diện tích toàn phần là $6\\cdot 9=54$ xentimét vuông.",
                  "why": "Hình lập phương có sáu mặt vuông bằng nhau nên nhân diện tích một mặt với $6$."
                }
              ],
              "ket": "Diện tích một mặt bằng $9$ xentimét vuông và diện tích toàn phần bằng $54$ xentimét vuông.",
              "checks": [
                {
                  "expr": "3**2",
                  "expect": "9"
                },
                {
                  "expr": "6*3**2",
                  "expect": "54"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hình lập phương cạnh $4$ xentimét có diện tích toàn phần bằng bao nhiêu?",
              "answer": "Diện tích toàn phần bằng $96$ xentimét vuông.",
              "checks": [
                {
                  "expr": "6*4**2",
                  "expect": "96"
                }
              ],
              "why": "Sáu mặt đều là hình vuông cạnh $4$, nên diện tích toàn phần là $6\\cdot 16$."
            },
            {
              "prompt": "Một hình hộp chữ nhật có $6$ mặt và $8$ đỉnh. Tổng số mặt và số đỉnh bằng bao nhiêu?",
              "answer": "Tổng bằng $14$.",
              "checks": [
                {
                  "expr": "6+8",
                  "expect": "14"
                }
              ],
              "why": "Cộng số mặt và số đỉnh của hình hộp chữ nhật."
            },
            {
              "prompt": "Hình lập phương có tổng độ dài $12$ cạnh bằng $36$ xentimét. Mỗi cạnh dài bao nhiêu?",
              "answer": "Mỗi cạnh dài $3$ xentimét.",
              "checks": [
                {
                  "expr": "36/12",
                  "expect": "3"
                }
              ],
              "why": "Mười hai cạnh của hình lập phương bằng nhau nên chia tổng độ dài cho $12$."
            },
            {
              "prompt": "Hình hộp chữ nhật dài 5, rộng 3, cao 2 xentimét. Tổng độ dài 12 cạnh bằng bao nhiêu xentimét?",
              "answer": "Tổng độ dài 12 cạnh bằng 40 xentimét.",
              "checks": [
                {
                  "expr": "4*(5+3+2)",
                  "expect": "40"
                }
              ],
              "why": "Có 4 cạnh cho mỗi kích thước, nên tổng độ dài là 4 nhân tổng ba kích thước, bằng 4 nhân 10 bằng 40 xentimét."
            },
            {
              "prompt": "Hình hộp chữ nhật có ba kích thước $6$, $4$ và $3$ xentimét. Bạn Lan tính tổng độ dài $12$ cạnh bằng $6+4+3=13$ xentimét. Kết quả đúng là bao nhiêu?",
              "answer": "Tổng độ dài $12$ cạnh là $52$ xentimét.",
              "checks": [
                {
                  "expr": "4*(6+4+3)",
                  "expect": "52"
                }
              ],
              "why": "Hình hộp có $4$ cạnh dài $6$, $4$ cạnh dài $4$ và $4$ cạnh dài $3$ xentimét, nên tổng là $4\\cdot(6+4+3)=52$ xentimét. Bạn Lan chỉ cộng ba kích thước, tức mới tính $3$ cạnh. Còn $26=2\\cdot 13$ là mới tính $6$ cạnh.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$26$ xentimét.",
                  "$13$ xentimét.",
                  "$52$ xentimét."
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Cuboids and cubes",
          "figure": "cube",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Angles and regular shapes"
    },
    {
      "id": "tk-xs-6",
      "title": "Thống kê và xác suất thực nghiệm",
      "lessons": [
        {
          "id": "thu-thap",
          "title": "Thu thập dữ liệu",
          "summary": "Số liệu giả định. Thu thập là ghi lại từng giá trị đã quan sát. Cỡ mẫu là số giá trị đã ghi. Tổng các lần đếm bằng cỡ mẫu.",
          "examples": [
            {
              "prompt": "Số liệu giả định. Một nhóm ghi $4$ lần giá trị A, $3$ lần giá trị B và $3$ lần giá trị C. Cỡ mẫu bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Cộng các lần đã ghi: $4+3+3$.",
                  "why": "Mỗi lần quan sát được tính một lần, không bỏ nhóm nào."
                },
                {
                  "claim": "Cỡ mẫu bằng $10$.",
                  "why": "Tổng các lần đếm là số giá trị trong mẫu."
                }
              ],
              "ket": "Cỡ mẫu bằng $10$.",
              "checks": [
                {
                  "expr": "4+3+3",
                  "expect": "10"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số liệu giả định. Ba nhóm được đếm $2$, $5$ và $1$ lần. Cỡ mẫu bằng bao nhiêu?",
              "answer": "Cỡ mẫu bằng $8$.",
              "checks": [
                {
                  "expr": "2+5+1",
                  "expect": "8"
                }
              ],
              "why": "Cộng đủ ba lần đếm. Kết quả là số quan sát đã thu."
            },
            {
              "prompt": "Số liệu giả định. Mẫu $12$ giá trị, đã ghi $7$ giá trị loại một. Còn bao nhiêu giá trị loại khác?",
              "answer": "Còn $5$ giá trị.",
              "checks": [
                {
                  "expr": "12-7",
                  "expect": "5"
                }
              ],
              "why": "Phần còn lại bằng cỡ mẫu trừ số đã đếm ở loại một."
            },
            {
              "prompt": "Số liệu giả định. Hai người cùng đếm một mẫu và cùng ra $9$. Hiệu hai lần đếm bằng bao nhiêu?",
              "answer": "Hiệu bằng $0$, hai lần đếm khớp nhau.",
              "checks": [
                {
                  "expr": "9-9",
                  "expect": "0"
                }
              ],
              "why": "Hai lần thu thập cùng một mẫu cho cùng một số thì hiệu bằng không."
            },
            {
              "prompt": "Số liệu giả định. Khảo sát $30$ bạn: $12$ bạn thích A, $9$ bạn thích B, còn lại thích C. Có bao nhiêu bạn thích C?",
              "answer": "Có $9$ bạn thích C.",
              "checks": [
                {
                  "expr": "30-12-9",
                  "expect": "9"
                }
              ],
              "why": "Cỡ mẫu là $30$ nên số bạn thích C là $30-12-9=9$."
            },
            {
              "prompt": "Số liệu giả định. Khảo sát $24$ bạn: $10$ bạn chọn cam, $6$ bạn chọn táo, còn lại chọn chuối. Bạn Nam tính số bạn chọn chuối bằng $10-6=4$. Số bạn chọn chuối đúng là bao nhiêu?",
              "answer": "Có $8$ bạn chọn chuối.",
              "checks": [
                {
                  "expr": "24-10-6",
                  "expect": "8"
                }
              ],
              "why": "Tổng các lần đếm bằng cỡ mẫu nên số bạn chọn chuối là $24-10-6=8$. Bạn Nam lấy hiệu của hai nhóm đã biết, không liên quan đến nhóm còn lại. Còn $16$ là tổng $10+6$ của hai nhóm đã biết.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$16$ bạn.",
                  "$4$ bạn.",
                  "$8$ bạn."
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Collecting data",
          "figure": "bar",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "bieu-dien-6",
          "title": "Biểu diễn dữ liệu",
          "summary": "Số liệu giả định. Biểu đồ cột dùng độ cao để biểu diễn số lần. Cột cao nhất là giá trị gặp nhiều nhất. Tổng độ cao các cột bằng cỡ mẫu khi mỗi đơn vị là một lần.",
          "examples": [
            {
              "prompt": "Số liệu giả định. Ba cột có tần số lần lượt là $2$, $6$ và $4$. Cột nào biểu diễn giá trị xuất hiện nhiều nhất? Cỡ mẫu bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Cột cao nhất là cột $6$.",
                  "why": "So sánh ba độ cao. Số $6$ lớn hơn $2$ và $4$."
                },
                {
                  "claim": "Cỡ mẫu bằng $2+6+4=12$.",
                  "why": "Cộng các lần được biểu diễn. Không bỏ một cột."
                }
              ],
              "ket": "Giá trị của cột $6$ gặp nhiều nhất. Cỡ mẫu bằng $12$.",
              "checks": [
                {
                  "expr": "Max(2,6,4)",
                  "expect": "6"
                },
                {
                  "expr": "2+6+4",
                  "expect": "12"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số liệu giả định. Cột $8$ cao hơn cột $3$ bao nhiêu đơn vị?",
              "answer": "Cao hơn $5$ đơn vị.",
              "checks": [
                {
                  "expr": "8-3",
                  "expect": "5"
                }
              ],
              "why": "Hiệu hai độ cao là phần chênh trên biểu đồ."
            },
            {
              "prompt": "Số liệu giả định. Ba cột $1$, $1$ và $5$. Có một cột cao nhất duy nhất không?",
              "answer": "Có. Cột $5$ là cột cao nhất duy nhất.",
              "checks": [
                {
                  "expr": "Max(1,1,5)",
                  "expect": "5"
                }
              ],
              "why": "Hai cột cùng cao $1$, cột còn lại cao hơn nên là cột cao nhất duy nhất."
            },
            {
              "prompt": "Số liệu giả định. Các cột $3$, $3$ và $4$ có tổng bằng bao nhiêu?",
              "answer": "Tổng bằng $10$.",
              "checks": [
                {
                  "expr": "3+3+4",
                  "expect": "10"
                }
              ],
              "why": "Cộng các số đọc trên biểu đồ. Hai cột cùng độ cao đều được cộng."
            },
            {
              "prompt": "Số liệu giả định. Biểu đồ cột có bốn cột cao $6$, $9$, $4$ và $11$. Cột cao nhất hơn trung bình cộng của bốn cột bao nhiêu đơn vị?",
              "answer": "Cột cao nhất hơn $3{,}5$ đơn vị.",
              "checks": [
                {
                  "expr": "11-Rational(6+9+4+11,4)",
                  "expect": "7/2"
                }
              ],
              "why": "Tổng bốn cột là $30$, trung bình cộng là $7{,}5$. Cột cao nhất hơn $11-7{,}5=3{,}5$ đơn vị."
            },
            {
              "prompt": "Số liệu giả định. Biểu đồ cột có bốn cột cao $4$, $7$, $7$ và $2$ đơn vị, mỗi đơn vị là một lần. Bạn Phúc nói cỡ mẫu là $7$ vì cột cao nhất cao $7$. Cỡ mẫu đúng là bao nhiêu?",
              "answer": "Cỡ mẫu đúng là $20$.",
              "checks": [
                {
                  "expr": "4+7+7+2",
                  "expect": "20"
                }
              ],
              "why": "Cỡ mẫu bằng tổng độ cao các cột: $4+7+7+2=20$. Bạn Phúc lấy độ cao của cột cao nhất, chỉ cho biết giá trị gặp nhiều nhất. Còn $13$ là tổng khi bỏ sót một cột cao $7$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$13$",
                  "$7$",
                  "$20$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Representing data",
          "figure": "bar",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "xs-thuc-nghiem",
          "title": "Xác suất thực nghiệm",
          "summary": "Số liệu giả định. Xác suất thực nghiệm của một việc bằng số lần việc đó xảy ra chia cho số lần thử. Số này thay đổi khi mẫu thử còn nhỏ, và được dùng như ước lượng.",
          "examples": [
            {
              "prompt": "Số liệu giả định. Gieo một đồng xu $20$ lần và được $9$ lần mặt ngửa. Xác suất thực nghiệm của mặt ngửa bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Số lần thuận là $9$, số lần thử là $20$.",
                  "why": "Tử của ước lượng là số lần quan sát được việc. Mẫu số là cỡ của thí nghiệm."
                },
                {
                  "claim": "Xác suất thực nghiệm bằng $\\frac{9}{20}$.",
                  "why": "Chia số lần thuận cho số lần thử. Chưa rút gọn được nữa."
                }
              ],
              "ket": "Xác suất thực nghiệm bằng $\\frac{9}{20}$.",
              "checks": [
                {
                  "expr": "Rational(9,20)",
                  "expect": "9/20"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Số liệu giả định. Thử $10$ lần, việc xảy ra $3$ lần. Xác suất thực nghiệm bằng bao nhiêu?",
              "answer": "Bằng $\\frac{3}{10}$.",
              "checks": [
                {
                  "expr": "Rational(3,10)",
                  "expect": "3/10"
                }
              ],
              "why": "Chia số lần xảy ra cho số lần thử."
            },
            {
              "prompt": "Số liệu giả định. Thử $20$ lần, mặt ngửa $9$ lần. Mặt sấp xảy ra bao nhiêu lần nếu mỗi lần ra đúng một mặt?",
              "answer": "Mặt sấp xảy ra $11$ lần.",
              "checks": [
                {
                  "expr": "20-9",
                  "expect": "11"
                }
              ],
              "why": "Mỗi lần thử ra đúng một mặt. Phần còn lại là mặt sấp."
            },
            {
              "prompt": "Số liệu giả định. Thử $5$ lần và cả $5$ lần đều thuận. Xác suất thực nghiệm bằng bao nhiêu?",
              "answer": "Bằng $1$.",
              "checks": [
                {
                  "expr": "5/5",
                  "expect": "1"
                }
              ],
              "why": "Mọi lần thử đều thuận thì ước lượng bằng một. Mẫu lớn hơn có thể cho số khác."
            },
            {
              "prompt": "Số liệu giả định. Tung đồng xu $50$ lần, mặt ngửa xuất hiện $28$ lần, mỗi lần ra đúng một mặt. Xác suất thực nghiệm của mặt sấp bằng bao nhiêu?",
              "answer": "Bằng $\\frac{11}{25}$.",
              "checks": [
                {
                  "expr": "Rational(50-28,50)",
                  "expect": "11/25"
                }
              ],
              "why": "Mặt sấp xuất hiện $50-28=22$ lần, nên xác suất thực nghiệm là $\\frac{22}{50}=\\frac{11}{25}$."
            },
            {
              "prompt": "Số liệu giả định. Thử $40$ lần, việc xảy ra $10$ lần. Bạn Quân tính xác suất thực nghiệm bằng $\\frac{40}{10}=4$. Xác suất thực nghiệm đúng là bao nhiêu?",
              "answer": "Xác suất thực nghiệm đúng là $\\frac{1}{4}$.",
              "checks": [
                {
                  "expr": "Rational(10,40)",
                  "expect": "Rational(1,4)"
                }
              ],
              "why": "Xác suất thực nghiệm bằng số lần xảy ra chia số lần thử: $\\frac{10}{40}=\\frac{1}{4}$. Bạn Quân chia ngược nên ra $4$, một số lớn hơn $1$ thì không thể là xác suất. Còn $\\frac{3}{4}$ là tỉ lệ của những lần việc không xảy ra.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$\\frac{3}{4}$",
                  "$\\frac{1}{4}$",
                  "$4$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Experimental probability",
          "figure": "bar",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Statistics and experimental probability"
    },
    {
      "id": "kinh-te-6",
      "title": "Toán và kinh tế trong đời sống",
      "titleEn": "Everyday maths and economics",
      "lessons": [
        {
          "id": "don-gia",
          "title": "So sánh giá theo khối lượng",
          "titleEn": "Comparing unit prices",
          "summary": "Để so hai gói cùng chất lượng, quy giá về cùng một khối lượng. Giá mỗi ki-lô-gam bằng giá gói chia cho số ki-lô-gam dương.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Gói A giá 48 nghìn đồng nặng 2 kg. Gói B giá 63 nghìn đồng nặng 3 kg. Mỗi kg của A đắt hơn B bao nhiêu nghìn đồng?",
              "steps": [
                {
                  "claim": "Đơn giá A và B lần lượt là 24 và 21 nghìn đồng mỗi kg.",
                  "why": "Nhân đơn giá với khối lượng ban đầu sẽ thu lại giá gói."
                },
                {
                  "claim": "Ta tính được $48\\div 2-63\\div 3=3$.",
                  "why": "Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B."
                }
              ],
              "ket": "Kết quả là 3 nghìn đồng mỗi kg.",
              "checks": [
                {
                  "expr": "48/2-63/3",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Gói A giá 30 nghìn đồng nặng 2 kg. Gói B giá 42 nghìn đồng nặng 3 kg. Mỗi kg của A đắt hơn B bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 1 nghìn đồng mỗi kg.",
              "why": "Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B. Ta tính được $30\\div 2-42\\div 3=1$.",
              "checks": [
                {
                  "expr": "30/2-42/3",
                  "expect": "1"
                }
              ],
              "stars": 1,
              "hints": [
                "Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B."
              ],
              "ask": {
                "kind": "number",
                "value": 1
              }
            },
            {
              "prompt": "Gói A giá 84 nghìn đồng nặng 3 kg. Gói B giá 125 nghìn đồng nặng 5 kg. Mỗi kg của A đắt hơn B bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 3 nghìn đồng mỗi kg.",
              "why": "Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B. Ta tính được $84\\div 3-125\\div 5=3$.",
              "checks": [
                {
                  "expr": "84/3-125/5",
                  "expect": "3"
                }
              ],
              "stars": 2,
              "hints": [
                "Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B."
              ],
              "ask": {
                "kind": "number",
                "value": 3
              }
            },
            {
              "prompt": "Gói A giá 135 nghìn đồng nặng 6 kg. Gói B giá 78 nghìn đồng nặng 4 kg. Mỗi kg của A đắt hơn B bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 3 nghìn đồng mỗi kg.",
              "why": "Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B. Ta tính được $135\\div 6-78\\div 4=3$.",
              "checks": [
                {
                  "expr": "135/6-78/4",
                  "expect": "3"
                }
              ],
              "stars": 3,
              "hints": [
                "Chia giá từng gói cho khối lượng rồi lấy đơn giá A trừ đơn giá B."
              ],
              "ask": {
                "kind": "number",
                "value": 3
              }
            },
            {
              "prompt": "Gói A giá 72 nghìn đồng nặng 4 kg, gói B giá 96 nghìn đồng nặng 6 kg. Mua 12 kg theo giá của gói rẻ hơn thì phải trả bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 192 nghìn đồng.",
              "checks": [
                {
                  "expr": "12*Min(Rational(72,4),Rational(96,6))",
                  "expect": "192"
                }
              ],
              "why": "Gói A có giá 18 nghìn đồng mỗi kg, gói B có giá 16 nghìn đồng mỗi kg. Gói B rẻ hơn nên 12 kg giá 192 nghìn đồng."
            },
            {
              "prompt": "Gói A nặng 3 kg giá 60 nghìn đồng, gói B nặng 6 kg giá 90 nghìn đồng, cùng chất lượng. Bạn Dũng chọn gói A vì giá gói nhỏ hơn. Kết luận nào đúng?",
              "answer": "Gói B rẻ hơn mỗi ki-lô-gam.",
              "checks": [
                {
                  "expr": "90/6",
                  "expect": "15"
                },
                {
                  "expr": "60/3",
                  "expect": "20"
                }
              ],
              "why": "Phải so giá mỗi ki-lô-gam: gói A là $60:3=20$ nghìn đồng, gói B là $90:6=15$ nghìn đồng, nên gói B rẻ hơn. Bạn Dũng so giá cả gói trong khi hai gói nặng khác nhau. Chia khối lượng cho giá cũng là chia ngược, cho biết lượng hàng mua được trên mỗi nghìn đồng chứ không phải giá mỗi ki-lô-gam.",
              "ask": {
                "kind": "choice",
                "options": [
                  "Gói A rẻ hơn, vì giá gói A là 60, nhỏ hơn 90.",
                  "Gói A rẻ hơn, vì 3:60 nhỏ hơn 6:90.",
                  "Gói B rẻ hơn, vì 90:6 nhỏ hơn 60:3."
                ],
                "correct": 2
              }
            }
          ]
        },
        {
          "id": "so-du-quy",
          "title": "Số nguyên và thay đổi số dư",
          "titleEn": "Integers and balance changes",
          "summary": "Ghi thu là số dương và chi là số âm. Thay đổi ròng bằng tổng có dấu của các khoản này.",
          "dataNote": "Số liệu giả định.",
          "examples": [
            {
              "prompt": "Trong ngày quỹ thu 35 nghìn đồng và chi 50 nghìn đồng. Mức thay đổi có dấu là bao nhiêu nghìn đồng?",
              "steps": [
                {
                  "claim": "Khoản chi được ghi là −50 nghìn đồng.",
                  "why": "Một khoản chi làm số dư giảm đúng bằng số tiền đã chi."
                },
                {
                  "claim": "Ta tính được $35-50=-15$.",
                  "why": "Lấy tổng thu trừ tổng chi trong ngày."
                }
              ],
              "ket": "Kết quả là -15 nghìn đồng.",
              "checks": [
                {
                  "expr": "35-50",
                  "expect": "-15"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Trong ngày quỹ thu 80 nghìn đồng và chi 30 nghìn đồng. Mức thay đổi có dấu là bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 50 nghìn đồng.",
              "why": "Lấy tổng thu trừ tổng chi trong ngày. Ta tính được $80-30=50$.",
              "checks": [
                {
                  "expr": "80-30",
                  "expect": "50"
                }
              ],
              "stars": 1,
              "hints": [
                "Lấy tổng thu trừ tổng chi trong ngày."
              ],
              "ask": {
                "kind": "number",
                "value": 50
              }
            },
            {
              "prompt": "Trong ngày quỹ thu 45 nghìn đồng và chi 45 nghìn đồng. Mức thay đổi có dấu là bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 0 nghìn đồng.",
              "why": "Lấy tổng thu trừ tổng chi trong ngày. Ta tính được $45-45=0$.",
              "checks": [
                {
                  "expr": "45-45",
                  "expect": "0"
                }
              ],
              "stars": 2,
              "hints": [
                "Lấy tổng thu trừ tổng chi trong ngày."
              ],
              "ask": {
                "kind": "number",
                "value": 0
              }
            },
            {
              "prompt": "Trong ngày quỹ thu 67 nghìn đồng và chi 105 nghìn đồng. Mức thay đổi có dấu là bao nhiêu nghìn đồng?",
              "answer": "Kết quả là -38 nghìn đồng.",
              "why": "Lấy tổng thu trừ tổng chi trong ngày. Ta tính được $67-105=-38$.",
              "checks": [
                {
                  "expr": "67-105",
                  "expect": "-38"
                }
              ],
              "stars": 3,
              "hints": [
                "Lấy tổng thu trừ tổng chi trong ngày."
              ],
              "ask": {
                "kind": "number",
                "value": -38
              }
            },
            {
              "prompt": "Số dư ban đầu là 120 nghìn đồng. Ngày một thu 50 và chi 80, ngày hai thu 30 và chi 95. Số dư cuối là bao nhiêu nghìn đồng?",
              "answer": "Kết quả là 25 nghìn đồng.",
              "checks": [
                {
                  "expr": "120+(50-80)+(30-95)",
                  "expect": "25"
                }
              ],
              "why": "Ngày một thay đổi -30, ngày hai thay đổi -65. Số dư cuối là 120 trừ 30 trừ 65 bằng 25 nghìn đồng."
            },
            {
              "prompt": "Trong ngày quỹ thu 50 nghìn đồng và chi 85 nghìn đồng. Bạn Nam tính mức thay đổi bằng $85-50=35$ nên quỹ tăng 35 nghìn đồng. Mức thay đổi có dấu đúng là bao nhiêu?",
              "answer": "Mức thay đổi đúng là -35 nghìn đồng.",
              "checks": [
                {
                  "expr": "50+(-85)",
                  "expect": "-35"
                }
              ],
              "why": "Thu là số dương, chi là số âm nên mức thay đổi là $50+(-85)=-35$ nghìn đồng, tức quỹ giảm. Bạn Nam tính đúng độ lớn nhưng bỏ mất dấu. Còn $135$ là cộng cả thu lẫn chi như hai khoản thu.",
              "ask": {
                "kind": "choice",
                "options": [
                  "-35 nghìn đồng.",
                  "35 nghìn đồng.",
                  "135 nghìn đồng."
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
