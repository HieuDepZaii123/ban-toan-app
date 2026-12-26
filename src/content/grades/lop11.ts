// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeBook } from "./types.ts";

export const lop11: GradeBook = {
  "grade": 11,
  "band": "thpt",
  "title": "Lượng giác, dãy số, giới hạn, mũ, logarit và đạo hàm.",
  "titleEn": "Trigonometry, sequences, limits, exponentials, logarithms and derivatives.",
  "chapters": [
    {
      "id": "luong-giac",
      "title": "Lượng giác",
      "lessons": [
        {
          "id": "goc-lg",
          "title": "Góc lượng giác",
          "summary": "Một góc lượng giác có cạnh đầu và cạnh cuối. Trên đường tròn đơn vị, sin là tung độ và côsin là hoành độ. Hai góc hơn kém bội của $2\\pi$ có cùng sin và cùng côsin.",
          "examples": [
            {
              "prompt": "Tính $\\sin\\frac{5\\pi}{6}$ và $\\cos\\frac{5\\pi}{6}$.",
              "steps": [
                {
                  "claim": "Sin bằng $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$.",
                  "why": "Góc $\\frac{5\\pi}{6}$ và góc $\\frac{\\pi}{6}$ bù nhau. Sin của góc bù bằng sin của góc đó."
                },
                {
                  "claim": "Côsin bằng $-\\frac{\\sqrt{3}}{2}$.",
                  "why": "Cùng một cặp góc bù, côsin đổi dấu. Góc này ở góc phần tư thứ hai nên côsin âm."
                }
              ],
              "ket": "Sin bằng $\\frac{1}{2}$ và côsin bằng $-\\frac{\\sqrt{3}}{2}$.",
              "checks": [
                {
                  "expr": "sin(5*pi/6)",
                  "expect": "Rational(1,2)"
                },
                {
                  "expr": "cos(5*pi/6)",
                  "expect": "-sqrt(3)/2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $\\sin\\frac{\\pi}{2}$.",
              "answer": "Sin bằng $1$.",
              "checks": [
                {
                  "expr": "sin(pi/2)",
                  "expect": "1"
                }
              ],
              "why": "Cạnh cuối nằm trên trục tung dương của đường tròn đơn vị, nên tung độ bằng $1$."
            },
            {
              "prompt": "Tính $\\cos\\frac{7\\pi}{6}$.",
              "answer": "Côsin bằng $-\\frac{\\sqrt{3}}{2}$.",
              "checks": [
                {
                  "expr": "cos(7*pi/6)",
                  "expect": "-sqrt(3)/2"
                }
              ],
              "why": "Góc này hơn $\\pi$ và chưa tới $\\frac{3\\pi}{2}$, nên ở góc phần tư thứ ba, côsin âm."
            },
            {
              "prompt": "Hai góc $\\frac{\\pi}{3}$ và $\\frac{7\\pi}{3}$ có cùng sin hay không?",
              "answer": "Có, vì hai góc hơn nhau đúng $2\\pi$.",
              "checks": [
                {
                  "expr": "sin(pi/3)-sin(7*pi/3)",
                  "expect": "0"
                }
              ],
              "why": "Thêm một vòng $2\\pi$ không đổi tung độ trên đường tròn đơn vị."
            },
            {
              "prompt": "Cho $\\sin x=\\frac35$ và $\\frac{\\pi}{2}<x<\\pi$. Giá trị của $\\cos x$ là bao nhiêu?",
              "answer": "Côsin bằng $-\\frac45$.",
              "checks": [
                {
                  "expr": "-sqrt(1-Rational(3,5)**2)",
                  "expect": "Rational(-4,5)"
                }
              ],
              "why": "Từ $\\sin^2x+\\cos^2x=1$ suy ra $\\cos^2x=\\frac{16}{25}$; góc thuộc góc phần tư thứ hai nên côsin mang dấu âm.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$-\\frac45$",
                  "$\\frac45$",
                  "$-\\frac35$"
                ],
                "correct": 0
              }
            },
            {
              "prompt": "Một bạn tính $\\sin\\frac{4\\pi}{3}$ như sau: góc $\\frac{4\\pi}{3}$ có góc tham chiếu $\\frac{\\pi}{3}$ nên $\\sin\\frac{4\\pi}{3}=\\sin\\frac{\\pi}{3}=\\frac{\\sqrt3}{2}$. Kết quả đúng là bao nhiêu?",
              "answer": "Sin bằng $-\\frac{\\sqrt3}{2}$.",
              "checks": [
                {
                  "expr": "sin(4*pi/3)",
                  "expect": "-sqrt(3)/2"
                },
                {
                  "expr": "sin(pi/3)+sin(4*pi/3)",
                  "expect": "0"
                }
              ],
              "why": "Góc $\\frac{4\\pi}{3}$ nằm ở góc phần tư thứ ba, nơi tung độ âm, nên sin của nó là số âm. Bạn kia dùng góc tham chiếu nhưng quên dấu âm.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$\\frac{\\sqrt3}{2}$",
                  "$-\\frac{\\sqrt3}{2}$",
                  "$-\\frac12$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Trigonometric angles",
          "figure": undefined,
          "topicId": "trig",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": "unit-circle"
        },
        {
          "id": "cong-thuc",
          "title": "Công thức cộng, nhân đôi và biến đổi tổng thành tích",
          "summary": "Công thức cộng: $\\sin(a+b)=\\sin a\\cos b+\\cos a\\sin b$. Nhân đôi: $\\cos 2a=2\\cos^2 a-1$. Tổng thành tích: $\\sin a+\\sin b=2\\sin\\frac{a+b}{2}\\cos\\frac{a-b}{2}$.",
          "examples": [
            {
              "prompt": "Tính $\\sin 75^\\circ$ bằng công thức cộng của $45^\\circ$ và $30^\\circ$.",
              "steps": [
                {
                  "claim": "Khai triển $\\sin 45^\\circ\\cos 30^\\circ+\\cos 45^\\circ\\sin 30^\\circ$.",
                  "why": "Công thức cộng áp dụng đúng cho tổng hai góc. Mỗi số hạng là một tích sin với côsin."
                },
                {
                  "claim": "Giá trị bằng $\\frac{\\sqrt{6}+\\sqrt{2}}{4}$.",
                  "why": "Thay $\\sin 45^\\circ=\\cos 45^\\circ=\\frac{\\sqrt{2}}{2}$, $\\cos 30^\\circ=\\frac{\\sqrt{3}}{2}$ và $\\sin 30^\\circ=\\frac{1}{2}$, rồi quy đồng mẫu $4$."
                }
              ],
              "ket": "Sin của $75^\\circ$ bằng $\\frac{\\sqrt{6}+\\sqrt{2}}{4}$.",
              "checks": [
                {
                  "expr": "sin(pi/4)*cos(pi/6)+cos(pi/4)*sin(pi/6)",
                  "expect": "(sqrt(6)+sqrt(2))/4"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Dùng $\\cos 2a=2\\cos^2 a-1$ để tính $\\cos\\frac{\\pi}{3}$ từ $\\cos\\frac{\\pi}{6}$.",
              "answer": "Côsin bằng $\\frac{1}{2}$.",
              "checks": [
                {
                  "expr": "2*cos(pi/6)**2-1",
                  "expect": "Rational(1,2)"
                }
              ],
              "why": "Nhân đôi góc $\\frac{\\pi}{6}$ được $\\frac{\\pi}{3}$. Công thức nhân đôi cho đúng côsin của góc mới."
            },
            {
              "prompt": "Tính $\\sin\\frac{\\pi}{3}+\\sin\\frac{\\pi}{6}$ bằng biến đổi tổng thành tích, rồi đối chiếu giá trị.",
              "answer": "Tổng bằng $\\frac{\\sqrt{3}+1}{2}$.",
              "checks": [
                {
                  "expr": "sin(pi/3)+sin(pi/6)",
                  "expect": "(sqrt(3)+1)/2"
                }
              ],
              "why": "Biến đổi tổng thành tích không đổi giá trị. Cộng trực tiếp hai sin cũng ra cùng một số."
            },
            {
              "prompt": "Tính $\\sin\\frac{\\pi}{2}$ bằng công thức cộng của $\\frac{\\pi}{6}$ và $\\frac{\\pi}{3}$.",
              "answer": "Sin bằng $1$.",
              "checks": [
                {
                  "expr": "sin(pi/6)*cos(pi/3)+cos(pi/6)*sin(pi/3)",
                  "expect": "1"
                }
              ],
              "why": "Tổng hai góc là góc vuông. Công thức cộng phải ra sin của góc vuông."
            },
            {
              "prompt": "Cho $a$, $b$ là hai góc nhọn với $\\sin a=\\frac45$ và $\\cos b=\\frac{5}{13}$. Tính $\\sin(a+b)$.",
              "answer": "Giá trị bằng $\\frac{56}{65}$.",
              "checks": [
                {
                  "expr": "Rational(4,5)*Rational(5,13)+sqrt(1-Rational(4,5)**2)*sqrt(1-Rational(5,13)**2)",
                  "expect": "Rational(56,65)"
                }
              ],
              "why": "Hai góc nhọn nên $\\cos a=\\frac35$ và $\\sin b=\\frac{12}{13}$, do đó $\\sin(a+b)=\\frac45\\cdot\\frac{5}{13}+\\frac35\\cdot\\frac{12}{13}=\\frac{56}{65}$."
            },
            {
              "prompt": "Một bạn tính $\\cos 2a$ khi $\\sin a=\\frac13$ như sau: $\\cos 2a=2\\sin^2a-1=\\frac29-1=-\\frac79$. Kết quả đúng là bao nhiêu?",
              "answer": "Côsin bằng $\\frac79$.",
              "checks": [
                {
                  "expr": "1-2*Rational(1,3)**2",
                  "expect": "Rational(7,9)"
                },
                {
                  "expr": "2*(1-Rational(1,3)**2)-1",
                  "expect": "Rational(7,9)"
                }
              ],
              "why": "Công thức nhân đôi theo sin là $\\cos 2a=1-2\\sin^2a=1-\\frac29=\\frac79$. Bạn kia đã dùng nhầm công thức $2\\cos^2a-1$ cho $\\sin a$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$-\\frac79$",
                  "$\\frac19$",
                  "$\\frac79$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Addition, double-angle and sum-to-product formulas",
          "figure": undefined,
          "topicId": "trig",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "do-thi-lg",
          "title": "Hàm số lượng giác và đồ thị",
          "summary": "Hàm $y=\\sin x$ có tập giá trị $[-1;1]$ và chu kỳ $2\\pi$. Hàm $y=a\\sin x$ với $a>0$ có giá trị lớn nhất $a$ và giá trị nhỏ nhất $-a$.",
          "examples": [
            {
              "prompt": "Tìm giá trị lớn nhất và giá trị nhỏ nhất của $y=2\\sin x$.",
              "steps": [
                {
                  "claim": "Vì $-1\\le\\sin x\\le 1$, nhân với $2$ được $-2\\le 2\\sin x\\le 2$.",
                  "why": "Nhân một bất đẳng thức với số dương thì giữ chiều. Hệ số $2$ là biên độ."
                },
                {
                  "claim": "Giá trị $2$ đạt khi $\\sin x=1$, và $-2$ đạt khi $\\sin x=-1$.",
                  "why": "Cả hai mốc đều thuộc tập giá trị của sin, nên cả hai biên đều đạt được."
                }
              ],
              "ket": "Giá trị lớn nhất bằng $2$ và giá trị nhỏ nhất bằng $-2$.",
              "checks": [
                {
                  "expr": "2*sin(pi/2)",
                  "expect": "2"
                },
                {
                  "expr": "2*sin(3*pi/2)",
                  "expect": "-2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giá trị lớn nhất của $y=3\\cos x$ bằng bao nhiêu?",
              "answer": "Giá trị lớn nhất bằng $3$.",
              "checks": [
                {
                  "expr": "3*cos(0)",
                  "expect": "3"
                }
              ],
              "why": "Côsin đạt $1$, nên biên độ $3$ là giá trị lớn nhất."
            },
            {
              "prompt": "Chu kỳ của $y=\\sin x$ bằng bao nhiêu radian?",
              "answer": "Chu kỳ bằng $2\\pi$.",
              "checks": [
                {
                  "expr": "sin(0)-sin(2*pi)",
                  "expect": "0"
                }
              ],
              "why": "Sau một vòng $2\\pi$, sin trở lại cùng giá trị."
            },
            {
              "prompt": "Tập giá trị của $y=\\sin x$ có chứa số $2$ không?",
              "answer": "Không chứa, vì sin chỉ nhận giá trị trong $[-1;1]$.",
              "checks": [
                {
                  "expr": "solveset(sin(x)-2, x, S.Reals)",
                  "expect": "EmptySet"
                }
              ],
              "why": "Phương trình $\\sin x=2$ vô nghiệm trên số thực, nên $2$ không thuộc tập giá trị."
            },
            {
              "prompt": "Cho hàm số $y=2\\cos 3x-1$. Xét tính đúng sai của từng ý.",
              "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
              "checks": [
                {
                  "expr": "2*cos(3*(2*pi/3))-1",
                  "expect": "1"
                }
              ],
              "why": "Vì $-1\\le\\cos 3x\\le1$ nên $y\\in[-3;\\ 1]$, chu kỳ là $\\frac{2\\pi}{3}$, hàm số là hàm chẵn và giá trị lớn nhất chỉ bằng $1$ chứ không bằng $2$.",
              "ask": {
                "kind": "truefalse",
                "statements": [
                  "Tập giá trị của hàm số là $[-3;\\ 1]$.",
                  "Hàm số tuần hoàn với chu kỳ $\\frac{2\\pi}{3}$.",
                  "Hàm số là hàm lẻ.",
                  "Giá trị lớn nhất của hàm số bằng $2$."
                ],
                "truth": [
                  true,
                  true,
                  false,
                  false
                ]
              }
            },
            {
              "prompt": "Một bạn tìm giá trị lớn nhất của $y=3-2\\cos x$ như sau: lấy $\\cos x=1$ nên $y=3-2=1$. Kết quả đúng là bao nhiêu?",
              "answer": "Giá trị lớn nhất bằng $5$.",
              "checks": [
                {
                  "expr": "3-2*cos(pi)",
                  "expect": "5"
                },
                {
                  "expr": "3-2*cos(0)",
                  "expect": "1"
                }
              ],
              "why": "Hệ số của $\\cos x$ là số âm, nên $y$ lớn nhất khi $\\cos x=-1$, cho $y=3+2=5$. Bạn kia đã lấy $\\cos x=1$, là lúc $y$ nhỏ nhất bằng $1$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$5$",
                  "$1$",
                  "$3$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Trigonometric functions and their graphs",
          "figure": "sine-curve",
          "topicId": "trig",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "pt-lg",
          "title": "Phương trình lượng giác",
          "summary": "Nếu $\\sin\\alpha=m$ với $m\\in[-1;1]$ thì $\\sin x=m$ có nghiệm tổng quát $x=\\alpha+k\\cdot 2\\pi$ và $x=\\pi-\\alpha+k\\cdot 2\\pi$, $k\\in\\mathbb{Z}$. Nếu $\\cos\\alpha=m$ với $m\\in[-1;1]$ thì $\\cos x=m$ có nghiệm $x=\\pm\\alpha+k\\cdot 2\\pi$. Nếu $\\tan\\alpha=m$ thì $\\tan x=m$ có nghiệm $x=\\alpha+k\\pi$.",
          "examples": [
            {
              "prompt": "Giải $\\sin x=\\frac{1}{2}$, với $\\alpha=\\frac{\\pi}{6}$.",
              "steps": [
                {
                  "claim": "Vì $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$, hai họ nghiệm là $x=\\frac{\\pi}{6}+k\\cdot 2\\pi$ và $x=\\pi-\\frac{\\pi}{6}+k\\cdot 2\\pi$.",
                  "why": "Công thức nghiệm tổng quát của sin gồm góc $\\alpha$ và góc bù $\\pi-\\alpha$, mỗi họ cộng thêm bội của $2\\pi$."
                },
                {
                  "claim": "Trên $[0;2\\pi)$, hai nghiệm là $x=\\frac{\\pi}{6}$ và $x=\\frac{5\\pi}{6}$.",
                  "why": "Lấy $k=0$ ở họ thứ nhất. Họ thứ hai với $k=0$ cho $\\frac{5\\pi}{6}$, vẫn nằm trong một vòng."
                }
              ],
              "ket": "Nghiệm tổng quát là $x=\\frac{\\pi}{6}+k\\cdot 2\\pi$ và $x=\\frac{5\\pi}{6}+k\\cdot 2\\pi$.",
              "checks": [
                {
                  "expr": "sin(pi/6+2*pi)",
                  "expect": "Rational(1,2)"
                },
                {
                  "expr": "sin(pi-pi/6)",
                  "expect": "Rational(1,2)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giải $\\sin x=\\frac{\\sqrt{2}}{2}$ với $\\alpha=\\frac{\\pi}{4}$. Viết nghiệm tổng quát.",
              "answer": "Hai họ là $x=\\frac{\\pi}{4}+k\\cdot 2\\pi$ và $x=\\frac{3\\pi}{4}+k\\cdot 2\\pi$.",
              "checks": [
                {
                  "expr": "sin(pi/4+2*pi)",
                  "expect": "sqrt(2)/2"
                },
                {
                  "expr": "sin(pi-pi/4)",
                  "expect": "sqrt(2)/2"
                }
              ],
              "why": "Cùng công thức $x=\\alpha+k\\cdot 2\\pi$ và $x=\\pi-\\alpha+k\\cdot 2\\pi$. Sin không đổi khi cộng $2\\pi$ hoặc khi lấy góc bù."
            },
            {
              "prompt": "Giải $\\cos x=\\frac{1}{2}$ với $\\alpha=\\frac{\\pi}{3}$.",
              "answer": "Nghiệm tổng quát là $x=\\pm\\frac{\\pi}{3}+k\\cdot 2\\pi$.",
              "checks": [
                {
                  "expr": "cos(pi/3)",
                  "expect": "Rational(1,2)"
                },
                {
                  "expr": "cos(-pi/3)",
                  "expect": "Rational(1,2)"
                }
              ],
              "why": "Côsin là hàm chẵn trên một vòng đối xứng qua trục hoành, nên cả $\\alpha$ và $-\\alpha$ đều là nghiệm, rồi cộng $k\\cdot 2\\pi$."
            },
            {
              "prompt": "Giải $\\tan x=1$ với $\\alpha=\\frac{\\pi}{4}$.",
              "answer": "Nghiệm tổng quát là $x=\\frac{\\pi}{4}+k\\pi$.",
              "checks": [
                {
                  "expr": "tan(pi/4)",
                  "expect": "1"
                },
                {
                  "expr": "tan(pi/4+pi)",
                  "expect": "1"
                }
              ],
              "why": "Tang có chu kỳ $\\pi$. Cộng thêm $k\\pi$ vào một nghiệm cho toàn bộ nghiệm tổng quát."
            },
            {
              "prompt": "Giải $\\sin 2x=\\frac{\\sqrt3}{2}$. Tính tổng các nghiệm thuộc đoạn $[0;\\ \\pi]$.",
              "answer": "Tổng các nghiệm bằng $\\frac{\\pi}{2}$.",
              "checks": [
                {
                  "expr": "asin(sqrt(3)/2)/2+(pi-asin(sqrt(3)/2))/2",
                  "expect": "pi/2"
                }
              ],
              "why": "Ta có $2x=\\frac{\\pi}{3}+k2\\pi$ hoặc $2x=\\frac{2\\pi}{3}+k2\\pi$ nên $x=\\frac{\\pi}{6}+k\\pi$ hoặc $x=\\frac{\\pi}{3}+k\\pi$; trong $[0;\\ \\pi]$ chỉ còn $\\frac{\\pi}{6}$ và $\\frac{\\pi}{3}$."
            },
            {
              "prompt": "Một bạn giải $\\cos x=-\\frac12$ và viết nghiệm $x=\\pm\\frac{\\pi}{3}+k\\cdot 2\\pi$ với $k$ nguyên. Nghiệm đúng là gì?",
              "answer": "Nghiệm là $x=\\pm\\frac{2\\pi}{3}+k\\cdot 2\\pi$.",
              "checks": [
                {
                  "expr": "cos(2*pi/3)",
                  "expect": "-Rational(1,2)"
                },
                {
                  "expr": "cos(pi/3)",
                  "expect": "Rational(1,2)"
                }
              ],
              "why": "Ta có $\\cos\\frac{2\\pi}{3}=-\\frac12$ nên $\\alpha=\\frac{2\\pi}{3}$ và nghiệm là $x=\\pm\\frac{2\\pi}{3}+k\\cdot 2\\pi$. Bạn kia đã dùng góc $\\frac{\\pi}{3}$ có côsin bằng $\\frac12$, quên dấu âm.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$x=\\pm\\frac{\\pi}{3}+k\\cdot 2\\pi$",
                  "$x=\\pm\\frac{2\\pi}{3}+k\\cdot 2\\pi$",
                  "$x=\\pm\\frac{5\\pi}{6}+k\\cdot 2\\pi$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Trigonometric equations",
          "figure": undefined,
          "topicId": "trig",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Trigonometry"
    },
    {
      "id": "day-so",
      "title": "Dãy số",
      "lessons": [
        {
          "id": "cap-so",
          "title": "Cấp số cộng và cấp số nhân hữu hạn",
          "summary": "Cấp số cộng có $u_n=u_1+(n-1)d$ và $S_n=\\frac{n}{2}(u_1+u_n)$. Cấp số nhân hữu hạn, khi $q\\neq 1$, có $S_n=u_1\\frac{1-q^n}{1-q}$. Tổng vô hạn không thuộc bài này.",
          "examples": [
            {
              "prompt": "Cấp số cộng $u_1=3$, $d=4$. Tính $u_{10}$ và $S_{10}$.",
              "steps": [
                {
                  "claim": "Số hạng thứ mười bằng $3+9\\cdot 4=39$.",
                  "why": "Từ hạng đầu đến hạng thứ mười có chín công sai."
                },
                {
                  "claim": "Tổng mười số hạng bằng $\\frac{10}{2}(3+39)=210$.",
                  "why": "Công thức tổng hai đầu dùng đúng mười số hạng."
                }
              ],
              "ket": "Kết quả là $u_{10}=39$ và $S_{10}=210$.",
              "checks": [
                {
                  "expr": "3+9*4",
                  "expect": "39"
                },
                {
                  "expr": "10*(3+39)/2",
                  "expect": "210"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cấp số nhân $u_1=2$, $q=3$. Tính $S_5$.",
              "answer": "Tổng hữu hạn bằng $242$.",
              "checks": [
                {
                  "expr": "2*(1-3**5)/(1-3)",
                  "expect": "242"
                }
              ],
              "why": "Công bội khác $1$ nên dùng tổng hữu hạn. Chưa xét tổng vô hạn."
            },
            {
              "prompt": "Cấp số cộng $u_1=2$, $d=3$. Tính $u_5$.",
              "answer": "Số hạng thứ năm bằng $14$.",
              "checks": [
                {
                  "expr": "2+4*3",
                  "expect": "14"
                }
              ],
              "why": "Số bước từ hạng đầu đến hạng thứ năm là bốn."
            },
            {
              "prompt": "Tính $2+4+8+16$.",
              "answer": "Tổng bốn số hạng bằng $30$.",
              "checks": [
                {
                  "expr": "2*(1-2**4)/(1-2)",
                  "expect": "30"
                }
              ],
              "why": "Đây là tổng hữu hạn của cấp số nhân, công bội bằng $2$."
            },
            {
              "prompt": "Cấp số cộng $(u_n)$ có $u_1+u_5=14$ và $u_2\\cdot u_4=45$, công sai $d>0$. Tìm $u_1$.",
              "answer": "Số hạng đầu bằng $3$.",
              "checks": [
                {
                  "expr": "7-2*sqrt(49-45)",
                  "expect": "3"
                }
              ],
              "why": "Vì $u_1+u_5=2u_3$ nên $u_3=7$; khi đó $u_2u_4=(7-d)(7+d)=49-d^2=45$ cho $d=2$ và $u_1=7-2d=3$."
            },
            {
              "prompt": "Cấp số cộng có $u_1=3$ và $d=2$. Một bạn tính $u_{10}=3+10\\cdot2=23$ rồi $S_{10}=\\frac{10}{2}(3+23)=130$. Kết quả đúng của $S_{10}$ là bao nhiêu?",
              "answer": "Tổng bằng $120$.",
              "checks": [
                {
                  "expr": "10*(3+(3+9*2))/2",
                  "expect": "120"
                },
                {
                  "expr": "3+9*2",
                  "expect": "21"
                }
              ],
              "why": "Số hạng thứ mười là $u_{10}=u_1+9d=3+18=21$, không phải $3+10d$. Khi đó $S_{10}=\\frac{10}{2}(3+21)=120$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$130$",
                  "$240$",
                  "$120$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Finite arithmetic and geometric sequences",
          "figure": undefined,
          "topicId": "sequence",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "don-dieu",
          "title": "Dãy tăng, dãy giảm và dãy bị chặn",
          "summary": "Dãy tăng khi $u_{n+1}>u_n$ với mọi số nguyên dương $n$, và dãy giảm khi $u_{n+1}<u_n$ với mọi $n$. Dãy bị chặn khi có cả một cận dưới và một cận trên không phụ thuộc $n$.",
          "examples": [
            {
              "prompt": "Xét $u_n=1-\\frac{1}{n}$. Dãy có tăng không, và có bị chặn không?",
              "steps": [
                {
                  "claim": "Hiệu $u_{n+1}-u_n=\\frac{1}{n(n+1)}>0$, nên dãy tăng.",
                  "why": "Tử và mẫu đều dương với mọi số nguyên dương $n$. Dấu lớn hơn chặt đúng với định nghĩa dãy tăng."
                },
                {
                  "claim": "Với mọi $n\\ge 1$, $0\\le u_n<1$.",
                  "why": "Số hạng đầu bằng $0$. Các số hạng sau dương và nhỏ hơn $1$, nên cả dãy nằm trong $[0;1)$."
                }
              ],
              "ket": "Dãy tăng và bị chặn, cụ thể $0\\le u_n<1$.",
              "checks": [
                {
                  "expr": "1/n-1/(n+1)",
                  "expect": "1/(n*(n+1))"
                },
                {
                  "expr": "1-1/1",
                  "expect": "0"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Dãy $u_n=2+\\frac{1}{n}$ tăng hay giảm?",
              "answer": "Dãy giảm.",
              "checks": [
                {
                  "expr": "1/n-1/(n+1)",
                  "expect": "1/(n*(n+1))"
                }
              ],
              "why": "Hiệu số hạng trước trừ số hạng sau dương, nên dãy đi xuống theo dấu nhỏ hơn chặt."
            },
            {
              "prompt": "Dãy $u_n=n$. Với cận $4$, số hạng $u_5$ có vượt cận không?",
              "answer": "Có, $u_5=5$ lớn hơn $4$, nên cận $4$ không chặn được dãy.",
              "checks": [
                {
                  "expr": "5-4",
                  "expect": "1"
                }
              ],
              "why": "Số hạng chính là chỉ số. Một cận bị một số hạng vượt qua thì không phải cận trên của cả dãy."
            },
            {
              "prompt": "Số hạng đầu của $u_n=1-\\frac{1}{n}$ bằng bao nhiêu?",
              "answer": "Số hạng đầu bằng $0$.",
              "checks": [
                {
                  "expr": "1-1",
                  "expect": "0"
                }
              ],
              "why": "Cận dưới $0$ đạt tại số hạng đầu, nên bất đẳng thức bên trái không chặt."
            },
            {
              "prompt": "Dãy $u_n=\\frac{an+1}{n+2}$ với $a$ nguyên. Tìm giá trị nhỏ nhất của $a$ để dãy là dãy tăng.",
              "answer": "Giá trị nhỏ nhất là $a=1$.",
              "checks": [
                {
                  "expr": "floor(Rational(1,2))+1",
                  "expect": "1"
                }
              ],
              "why": "Tính được $u_{n+1}-u_n=\\frac{2a-1}{(n+2)(n+3)}$ nên dãy tăng khi $2a-1>0$, tức $a>\\frac12$; số nguyên nhỏ nhất là $1$."
            },
            {
              "prompt": "Một bạn xét dãy $u_n=\\frac{n+2}{n+1}$ và kết luận dãy tăng vì tử và mẫu cùng tăng. Kết luận nào đúng?",
              "answer": "Dãy giảm.",
              "checks": [
                {
                  "expr": "Rational(4,3)-Rational(3,2)",
                  "expect": "-Rational(1,6)"
                },
                {
                  "expr": "1+Rational(1,2)",
                  "expect": "Rational(3,2)"
                }
              ],
              "why": "Ta có $u_n=1+\\frac{1}{n+1}$ và $\\frac{1}{n+1}$ giảm khi $n$ tăng nên dãy giảm; chẳng hạn $u_1=\\frac32>u_2=\\frac43$. Tử và mẫu cùng tăng chưa đủ để kết luận về chiều biến thiên của thương.",
              "ask": {
                "kind": "choice",
                "options": [
                  "Dãy giảm, vì $u_n=1+\\frac{1}{n+1}$",
                  "Dãy tăng, vì tử và mẫu cùng tăng",
                  "Dãy không tăng cũng không giảm, vì tử hơn mẫu một đơn vị"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Increasing, decreasing and bounded sequences",
          "figure": undefined,
          "topicId": "sequence",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-11",
          "title": "Dãy phần dư trong boosting",
          "titleEn": "Residual sequences in boosting",
          "summary": "Giả sử mỗi cây bù đúng một nửa phần dư hiện tại. Phần dư tạo thành cấp số nhân có công bội 1/2.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. So sánh hai tốc độ học trong mô phỏng với cùng số cây.",
          "examples": [
            {
              "prompt": "Phần dư ban đầu là 24. Sau 3 cây, phần dư còn bao nhiêu?",
              "steps": [
                {
                  "claim": "Sau cây đầu tiên, phần dư còn 12.",
                  "why": "Lấy phần dư ban đầu làm số hạng ở bước 0."
                },
                {
                  "claim": "Ta tính được 24 ÷ (2^3) = 3.",
                  "why": "Mỗi cây chia đôi phần dư nên sau n cây ta chia cho 2 mũ n."
                }
              ],
              "ket": "Kết quả là 3.",
              "checks": [
                {
                  "expr": "24/2**3",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Phần dư ban đầu là 12. Sau 1 cây, phần dư còn bao nhiêu?",
              "answer": "Kết quả là 6.",
              "why": "Mỗi cây chia đôi phần dư nên sau n cây ta chia cho 2 mũ n. Ta tính được 12 ÷ (2^1) = 6.",
              "checks": [
                {
                  "expr": "12/2**1",
                  "expect": "6"
                }
              ],
              "stars": 1,
              "hints": [
                "Lấy phần dư ban đầu làm số hạng ở bước 0."
              ],
              "ask": {
                "kind": "number",
                "value": 6
              }
            },
            {
              "prompt": "Phần dư ban đầu là 40. Sau 3 cây, phần dư còn bao nhiêu?",
              "answer": "Kết quả là 5.",
              "why": "Mỗi cây chia đôi phần dư nên sau n cây ta chia cho 2 mũ n. Ta tính được 40 ÷ (2^3) = 5.",
              "checks": [
                {
                  "expr": "40/2**3",
                  "expect": "5"
                }
              ],
              "stars": 2,
              "hints": [
                "Lấy phần dư ban đầu làm số hạng ở bước 0."
              ],
              "ask": {
                "kind": "number",
                "value": 5
              }
            },
            {
              "prompt": "Phần dư ban đầu là 96. Sau 5 cây, phần dư còn bao nhiêu?",
              "answer": "Kết quả là 3.",
              "why": "Mỗi cây chia đôi phần dư nên sau n cây ta chia cho 2 mũ n. Ta tính được 96 ÷ (2^5) = 3.",
              "checks": [
                {
                  "expr": "96/2**5",
                  "expect": "3"
                }
              ],
              "stars": 3,
              "hints": [
                "Lấy phần dư ban đầu làm số hạng ở bước 0."
              ],
              "ask": {
                "kind": "number",
                "value": 3
              }
            }
          ]
        }
      ],
      "titleEn": "Sequences"
    },
    {
      "id": "gioi-han",
      "title": "Giới hạn",
      "lessons": [
        {
          "id": "gh-day",
          "title": "Giới hạn của dãy số",
          "summary": "Nếu $|q|<1$ thì dãy các tổng riêng của cấp số nhân $u_1+u_1q+u_1q^2+\\cdots$ tiến tới $\\frac{u_1}{1-q}$. Điều kiện $|q|<1$ là cần để tổng vô hạn ấy hữu hạn khi $u_1\\neq 0$.",
          "examples": [
            {
              "prompt": "Tính tổng vô hạn $1+\\frac{1}{2}+\\frac{1}{4}+\\cdots$.",
              "steps": [
                {
                  "claim": "Công bội $q=\\frac{1}{2}$ có trị tuyệt đối nhỏ hơn $1$.",
                  "why": "Đây là điều kiện để các tổng riêng tiến tới một số hữu hạn."
                },
                {
                  "claim": "Tổng bằng $\\frac{1}{1-\\frac{1}{2}}=2$.",
                  "why": "Công thức tổng của dãy các tổng riêng. Số hạng đầu bằng $1$."
                }
              ],
              "ket": "Tổng vô hạn bằng $2$.",
              "checks": [
                {
                  "expr": "1/(1-Rational(1,2))",
                  "expect": "2"
                },
                {
                  "expr": "limit((Rational(1,2))**n, n, oo)",
                  "expect": "0"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tổng vô hạn $3+\\frac{3}{2}+\\frac{3}{4}+\\cdots$ bằng bao nhiêu?",
              "answer": "Tổng bằng $6$.",
              "checks": [
                {
                  "expr": "3/(1-Rational(1,2))",
                  "expect": "6"
                }
              ],
              "why": "Công bội một nửa có trị tuyệt đối nhỏ hơn $1$, nên dùng tổng của các tổng riêng."
            },
            {
              "prompt": "Dãy $u_n=\\frac{1}{n}$ tiến tới bao nhiêu?",
              "answer": "Dãy tiến tới $0$.",
              "checks": [
                {
                  "expr": "limit(1/n, n, oo)",
                  "expect": "0"
                }
              ],
              "why": "Tử cố định và mẫu ra dương vô cực, nên thương tiến tới $0$."
            },
            {
              "prompt": "Cấp số nhân $u_1=1$, $q=2$ có tổng vô hạn hữu hạn không?",
              "answer": "Không, vì $|2|=2$ không nhỏ hơn $1$.",
              "checks": [
                {
                  "expr": "Abs(2)<1",
                  "expect": "False"
                }
              ],
              "why": "Điều kiện để tổng vô hạn hữu hạn là trị tuyệt đối của công bội nhỏ hơn $1$. Với công bội $2$, điều kiện này sai."
            },
            {
              "prompt": "Tính $\\lim\\left(\\sqrt{n^2+3n}-n\\right)$.",
              "answer": "Giới hạn bằng $\\frac32$.",
              "checks": [
                {
                  "expr": "limit(sqrt(n**2+3*n)-n, n, oo)",
                  "expect": "Rational(3,2)"
                }
              ],
              "why": "Nhân liên hợp được $\\frac{3n}{\\sqrt{n^2+3n}+n}=\\frac{3}{\\sqrt{1+\\frac3n}+1}$, và biểu thức này tiến tới $\\frac32$."
            },
            {
              "prompt": "Một bạn kết luận $\\lim\\frac{2n^2+1}{n^2+n}=+\\infty$ vì tử và mẫu cùng tiến tới $+\\infty$. Giới hạn đúng là bao nhiêu?",
              "answer": "Giới hạn bằng $2$.",
              "checks": [
                {
                  "expr": "limit((2*x**2+1)/(x**2+x), x, oo)",
                  "expect": "2"
                }
              ],
              "why": "Chia cả tử và mẫu cho $n^2$ được $\\frac{2+\\frac{1}{n^2}}{1+\\frac1n}$, tiến tới $\\frac21=2$. Hai đại lượng cùng tiến tới vô cực chưa cho biết giới hạn của thương.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$+\\infty$",
                  "$1$",
                  "$2$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Limits of sequences",
          "figure": undefined,
          "topicId": "limit",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "gh-ham",
          "title": "Giới hạn hàm số một bên và tại vô cực",
          "summary": "Giới hạn bên phải và bên trái là hai câu hỏi riêng. Giới hạn khi $x$ ra dương vô cực và khi $x$ ra âm vô cực cũng được tính riêng. Dạng $\\frac{0}{0}$ cần rút nhân tử chung trước khi kết luận.",
          "examples": [
            {
              "prompt": "Tính $\\lim_{x\\to 2}\\frac{x^2-4}{x-2}$ và $\\lim_{x\\to +\\infty}\\frac{2x+1}{x}$.",
              "steps": [
                {
                  "claim": "Với $x\\neq 2$, thương thứ nhất bằng $x+2$, nên giới hạn tại $2$ bằng $4$.",
                  "why": "Rút nhân tử $x-2$. Hàm $x+2$ liên tục tại $2$."
                },
                {
                  "claim": "Chia tử và mẫu của thương thứ hai cho $x$ được $2+\\frac{1}{x}$, giới hạn phía dương vô cực bằng $2$.",
                  "why": "Số hạng $\\frac{1}{x}$ tiến tới $0$ khi $x$ ra dương vô cực. Phía này phải được nêu riêng."
                }
              ],
              "ket": "Giới hạn tại $2$ bằng $4$. Giới hạn khi $x$ ra dương vô cực bằng $2$.",
              "checks": [
                {
                  "expr": "limit((x**2-4)/(x-2), x, 2)",
                  "expect": "4"
                },
                {
                  "expr": "limit((2*x+1)/x, x, oo)",
                  "expect": "2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính giới hạn bên phải của $\\frac{x-2}{|x-2|}$ tại $2$.",
              "answer": "Giới hạn bên phải bằng $1$.",
              "checks": [
                {
                  "expr": "limit((x-2)/Abs(x-2), x, 2, dir='+')",
                  "expect": "1"
                }
              ],
              "why": "Bên phải của $2$, biểu thức trong trị tuyệt đối dương, nên thương bằng $1$."
            },
            {
              "prompt": "Tính giới hạn bên trái của $\\frac{x-2}{|x-2|}$ tại $2$.",
              "answer": "Giới hạn bên trái bằng $-1$.",
              "checks": [
                {
                  "expr": "limit((x-2)/Abs(x-2), x, 2, dir='-')",
                  "expect": "-1"
                }
              ],
              "why": "Bên trái, trị tuyệt đối đổi dấu của hiệu, nên thương bằng $-1$. Hai giới hạn một bên khác nhau."
            },
            {
              "prompt": "Tính $\\lim_{x\\to +\\infty}\\frac{2x+500}{x}$.",
              "answer": "Giới hạn bằng $2$.",
              "checks": [
                {
                  "expr": "limit((2*x+500)/x, x, oo)",
                  "expect": "2"
                }
              ],
              "why": "Tách thành $2+\\frac{500}{x}$. Phần phân số tiến tới $0$ khi $x$ ra dương vô cực."
            },
            {
              "prompt": "Tìm $a$ để $\\lim_{x\\to2}\\frac{x^2+ax-6}{x-2}$ là một số hữu hạn, rồi tính giới hạn đó.",
              "answer": "Có $a=1$ và giới hạn bằng $5$.",
              "checks": [
                {
                  "expr": "limit((x**2+((6-4)/2)*x-6)/(x-2), x, 2)",
                  "expect": "5"
                }
              ],
              "why": "Tử phải triệt tiêu tại $x=2$ nên $4+2a-6=0$ và $a=1$; khi đó $x^2+x-6=(x-2)(x+3)$ và giới hạn bằng $2+3=5$."
            },
            {
              "prompt": "Một bạn tính $\\lim_{x\\to-\\infty}\\frac{\\sqrt{x^2+1}}{x}$ như sau: $\\sqrt{x^2+1}\\approx x$ khi $|x|$ lớn nên giới hạn bằng $1$. Kết quả đúng là bao nhiêu?",
              "answer": "Giới hạn bằng $-1$.",
              "checks": [
                {
                  "expr": "limit(sqrt(x**2+1)/x, x, -oo)",
                  "expect": "-1"
                }
              ],
              "why": "Với $x<0$ ta có $\\sqrt{x^2+1}\\approx|x|=-x$, nên tỉ số tiến tới $\\frac{-x}{x}=-1$. Căn bậc hai luôn không âm, không thể xấp xỉ $x$ khi $x$ âm.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$-1$",
                  "$1$",
                  "$0$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "One-sided limits and limits at infinity",
          "figure": undefined,
          "topicId": "limit",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "lien-tuc",
          "title": "Hàm số liên tục",
          "summary": "Hàm số liên tục tại $x_0$ khi giới hạn tại $x_0$ tồn tại, hữu hạn và bằng giá trị hàm tại $x_0$. Đa thức liên tục tại mọi điểm.",
          "examples": [
            {
              "prompt": "Hàm $f(x)=x^2$ có liên tục tại $x=3$ không?",
              "steps": [
                {
                  "claim": "Giới hạn của $x^2$ khi $x$ tiến tới $3$ bằng $9$.",
                  "why": "Đa thức có giới hạn tại mọi điểm hữu hạn bằng giá trị thay vào."
                },
                {
                  "claim": "Giá trị $f(3)$ cũng bằng $9$, nên hàm liên tục tại $3$.",
                  "why": "Điều kiện đủ là giới hạn bằng đúng giá trị hàm. Cả hai vế đều bằng $9$."
                }
              ],
              "ket": "Hàm liên tục tại $x=3$.",
              "checks": [
                {
                  "expr": "limit(x**2, x, 3)",
                  "expect": "9"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $f(2)$ với $f(x)=x+1$, rồi so với giới hạn tại $2$.",
              "answer": "Cả giá trị hàm và giới hạn đều bằng $3$, nên hàm liên tục tại $2$.",
              "checks": [
                {
                  "expr": "limit(x+1, x, 2)",
                  "expect": "3"
                }
              ],
              "why": "Giới hạn của đa thức bậc nhất bằng giá trị thay vào điểm đó."
            },
            {
              "prompt": "Giới hạn của $\\frac{x^2-1}{x-1}$ khi $x$ tiến tới $1$ bằng bao nhiêu?",
              "answer": "Giới hạn bằng $2$.",
              "checks": [
                {
                  "expr": "limit((x**2-1)/(x-1), x, 1)",
                  "expect": "2"
                }
              ],
              "why": "Rút nhân tử $x-1$ khi $x$ khác $1$. Hàm $x+1$ cho giới hạn $2$."
            },
            {
              "prompt": "Hàm hằng $f(x)=4$ có liên tục tại $0$ không?",
              "answer": "Có, vì giới hạn và giá trị hàm đều bằng $4$.",
              "checks": [
                {
                  "expr": "limit(4, x, 0)",
                  "expect": "4"
                }
              ],
              "why": "Hằng số không đổi khi $x$ tiến tới $0$, nên giới hạn bằng chính hằng số đó."
            },
            {
              "prompt": "Hàm số $f(x)=\\frac{x^2-x-6}{x-3}$ khi $x\\ne3$ và $f(3)=2m+1$. Tìm $m$ để $f$ liên tục tại $x=3$.",
              "answer": "Giá trị cần tìm là $m=2$.",
              "checks": [
                {
                  "expr": "Max(*solve(2*m+1-limit((x**2-x-6)/(x-3), x, 3), m))",
                  "expect": "2"
                }
              ],
              "why": "Với $x\\ne3$ ta có $f(x)=x+2$ nên giới hạn tại $3$ bằng $5$; liên tục khi $2m+1=5$, tức $m=2$."
            },
            {
              "prompt": "Hàm số $f(x)=\\frac{x^2-4}{x-2}$ khi $x\\ne2$ và $f(2)=m$. Một bạn tính $\\lim_{x\\to2}f(x)=\\lim(x-2)=0$ nên chọn $m=0$ để $f$ liên tục tại $2$. Giá trị đúng của $m$ là bao nhiêu?",
              "answer": "Giá trị cần tìm là $m=4$.",
              "checks": [
                {
                  "expr": "limit((x**2-4)/(x-2), x, 2)",
                  "expect": "4"
                }
              ],
              "why": "Ta có $x^2-4=(x-2)(x+2)$ nên $f(x)=x+2$ với $x\\ne2$ và giới hạn tại $2$ bằng $4$. Hàm liên tục khi $m=4$; bạn kia đã rút gọn sai thành $x-2$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$m=0$",
                  "$m=4$",
                  "$m=2$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Continuous functions",
          "figure": undefined,
          "topicId": "limit",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Limits"
    },
    {
      "id": "mu-log",
      "title": "Hàm số mũ và logarit",
      "lessons": [
        {
          "id": "phep-tinh-log",
          "title": "Phép tính mũ và logarit",
          "summary": "Với $a>0$, $a\\neq 1$ và $b>0$, $\\log_a b=\\frac{\\ln b}{\\ln a}$. Đặc biệt $\\log_a(a^n)=n$. Lũy thừa $a^m\\cdot a^n=a^{m+n}$.",
          "examples": [
            {
              "prompt": "Tính $\\log_3 81$ và $2^5$.",
              "steps": [
                {
                  "claim": "Vì $81=3^4$, logarit bằng $4$.",
                  "why": "Định nghĩa: cơ số $3$ mũ $4$ ra đúng $81$."
                },
                {
                  "claim": "Lũy thừa $2^5$ bằng $32$.",
                  "why": "Năm thừa số $2$ nhân với nhau. Đây là phép tính mũ, chưa phải phương trình."
                }
              ],
              "ket": "Logarit bằng $4$ và lũy thừa bằng $32$.",
              "checks": [
                {
                  "expr": "log(81)/log(3)",
                  "expect": "4"
                },
                {
                  "expr": "2**5",
                  "expect": "32"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $\\log_2 32$.",
              "answer": "Logarit bằng $5$.",
              "checks": [
                {
                  "expr": "log(32)/log(2)",
                  "expect": "5"
                }
              ],
              "why": "Vì $32=2^5$, định nghĩa logarit trả lại đúng số mũ."
            },
            {
              "prompt": "Tính $3^2\\cdot 3^3$.",
              "answer": "Tích bằng $3^5=243$.",
              "checks": [
                {
                  "expr": "3**2*3**3",
                  "expect": "243"
                }
              ],
              "why": "Cùng cơ số thì cộng số mũ. Năm thừa số $3$ cho $243$."
            },
            {
              "prompt": "Tính $9^{\\frac{1}{2}}$.",
              "answer": "Căn bằng $3$.",
              "checks": [
                {
                  "expr": "9**Rational(1,2)",
                  "expect": "3"
                }
              ],
              "why": "Lũy thừa $\\frac{1}{2}$ là căn bậc hai số học, lấy giá trị không âm."
            },
            {
              "prompt": "Cho $a=\\log_23$. Biểu diễn $\\log_{12}18$ theo $a$.",
              "answer": "Ta có $\\log_{12}18=\\frac{1+2a}{2+a}$.",
              "checks": [
                {
                  "expr": "floor(10**6*log(18)/log(12))",
                  "expect": "floor(10**6*(1+2*log(3,2))/(2+log(3,2)))"
                }
              ],
              "why": "Đổi sang cơ số $2$: $\\log_218=1+2\\log_23=1+2a$ và $\\log_212=2+\\log_23=2+a$, nên thương là $\\frac{1+2a}{2+a}$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$\\frac{1+2a}{2+a}$",
                  "$\\frac{2+a}{1+2a}$",
                  "$\\frac{1+a}{2+a}$"
                ],
                "correct": 0
              }
            },
            {
              "prompt": "Một bạn tính $\\log_3 18-\\log_3 2$ như sau: $\\log_3 18-\\log_3 2=\\frac{\\log_3 18}{\\log_3 2}=\\log_2 18$. Giá trị đúng là bao nhiêu?",
              "answer": "Giá trị bằng $2$.",
              "checks": [
                {
                  "expr": "log(Rational(18,2), 3)",
                  "expect": "2"
                },
                {
                  "expr": "simplify(log(18,3)-log(2,3))",
                  "expect": "2"
                }
              ],
              "why": "Hiệu hai logarit cùng cơ số bằng logarit của thương: $\\log_3\\frac{18}{2}=\\log_39=2$. Công thức đổi cơ số dùng cho một logarit, không dùng cho hiệu của hai logarit.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$\\log_2 18$",
                  "$16$",
                  "$2$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Working with powers and logarithms",
          "figure": undefined,
          "topicId": "exp",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "ham-mu",
          "title": "Hàm số mũ và hàm số logarit",
          "summary": "Hàm $y=a^x$ với $a>1$ đồng biến trên $\\mathbb{R}$. Hàm $y=\\log_a x$ với $a>1$ xác định khi $x>0$ và cũng đồng biến. Hai hàm này đảo nhau trên miền tương ứng.",
          "examples": [
            {
              "prompt": "Tính $2^3$ và $\\log_2 8$.",
              "steps": [
                {
                  "claim": "Lũy thừa $2^3$ bằng $8$.",
                  "why": "Ba thừa số $2$ nhân lại. Điểm này nằm trên đồ thị hàm mũ."
                },
                {
                  "claim": "Logarit $\\log_2 8$ bằng $3$.",
                  "why": "Hàm logarit cơ số $2$ đảo hàm mũ cơ số $2$, nên trả lại đúng số mũ $3$."
                }
              ],
              "ket": "Hai giá trị là $8$ và $3$.",
              "checks": [
                {
                  "expr": "2**3",
                  "expect": "8"
                },
                {
                  "expr": "log(8)/log(2)",
                  "expect": "3"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Tính $5^0$.",
              "answer": "Giá trị bằng $1$.",
              "checks": [
                {
                  "expr": "5**0",
                  "expect": "1"
                }
              ],
              "why": "Mọi cơ số dương khác $0$ mũ $0$ bằng $1$."
            },
            {
              "prompt": "Số $\\log_2 \\frac{1}{2}$ bằng bao nhiêu?",
              "answer": "Logarit bằng $-1$.",
              "checks": [
                {
                  "expr": "log(Rational(1,2))/log(2)",
                  "expect": "-1"
                }
              ],
              "why": "Vì $2^{-1}$ bằng $\\frac{1}{2}$. Đối số vẫn dương nên logarit xác định."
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
              "why": "Hai thừa số $10$ cho một trăm. Điểm $(2;100)$ thuộc đồ thị hàm mũ cơ số $10$."
            },
            {
              "prompt": "Hàm số $y=\\log_3(x^2-2x+m)$ có tập xác định là $\\mathbb{R}$ khi và chỉ khi $m$ thỏa điều kiện nào?",
              "answer": "Điều kiện là $m>1$.",
              "checks": [
                {
                  "expr": "Max(*solve(2**2-4*m, m))",
                  "expect": "1"
                }
              ],
              "why": "Cần $x^2-2x+m>0$ với mọi $x$, tức $\\Delta'=1-m<0$; với $m=1$ biểu thức bằng $(x-1)^2$ vẫn bằng $0$ tại $x=1$ nên phải loại.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$m>1$",
                  "$m\\ge1$",
                  "$m<1$"
                ],
                "correct": 0
              }
            },
            {
              "prompt": "Một bạn tìm tập xác định của $y=\\log_2(x^2-4x+3)$: giải $x^2-4x+3>0$ rồi kết luận $1<x<3$. Tập xác định đúng là gì?",
              "answer": "Tập xác định là $(-\\infty;\\ 1)\\cup(3;\\ +\\infty)$.",
              "checks": [
                {
                  "expr": "Max(*solve(x**2-4*x+3, x))",
                  "expect": "3"
                },
                {
                  "expr": "2**2-4*2+3",
                  "expect": "-1"
                }
              ],
              "why": "Tam thức $x^2-4x+3=(x-1)(x-3)$ dương khi $x<1$ hoặc $x>3$, tức nằm ngoài khoảng hai nghiệm. Khoảng $(1;\\ 3)$ là nơi tam thức âm.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$(-\\infty;\\ 1)\\cup(3;\\ +\\infty)$",
                  "$(1;\\ 3)$",
                  "$(-\\infty;\\ 1]\\cup[3;\\ +\\infty)$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Exponential and logarithmic functions",
          "figure": undefined,
          "topicId": "exp",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "pt-log",
          "title": "Phương trình và bất phương trình mũ, logarit",
          "summary": "Với cơ số lớn hơn $1$, hàm mũ và hàm logarit đồng biến, nên bất phương trình giữ chiều khi đặt cùng một hàm ở hai vế. Phương trình $\\log_a x=b$ cần $x>0$ và có nghiệm $x=a^b$.",
          "examples": [
            {
              "prompt": "Giải $2^x=8$ và $\\log_2 x=3$.",
              "steps": [
                {
                  "claim": "Vì $8=2^3$, nghiệm của phương trình mũ là $x=3$.",
                  "why": "Hàm mũ cơ số $2$ đơn ánh, nên số mũ được xác định duy nhất."
                },
                {
                  "claim": "Nghiệm của phương trình logarit là $x=2^3=8$.",
                  "why": "Đối số phải dương. Giá trị $8$ dương và đúng là lũy thừa cơ số $2$ mũ $3$."
                }
              ],
              "ket": "Phương trình mũ có nghiệm $x=3$. Phương trình logarit có nghiệm $x=8$.",
              "checks": [
                {
                  "expr": "solve(2**x-8, x)[0]",
                  "expect": "3"
                },
                {
                  "expr": "solve(log(x)/log(2)-3, x)[0]",
                  "expect": "8"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Giải $2^x>4$.",
              "answer": "Tập nghiệm là $(2;+\\infty)$.",
              "checks": [
                {
                  "expr": "solve_univariate_inequality(2**x-4>0, x, relational=False)",
                  "expect": "Interval.open(2, oo)"
                }
              ],
              "why": "Cơ số lớn hơn $1$ nên hàm mũ đồng biến. Bất phương trình chặt loại nghiệm $x=2$."
            },
            {
              "prompt": "Giải $\\log_3 x=2$.",
              "answer": "Nghiệm là $x=9$.",
              "checks": [
                {
                  "expr": "solve(log(x)/log(3)-2, x)[0]",
                  "expect": "9"
                }
              ],
              "why": "Đối số $9$ dương. Cơ số $3$ mũ $2$ bằng $9$."
            },
            {
              "prompt": "Giải $3^x=1$.",
              "answer": "Nghiệm là $x=0$.",
              "checks": [
                {
                  "expr": "solve(3**x-1, x)[0]",
                  "expect": "0"
                }
              ],
              "why": "Mọi cơ số dương khác $1$ mũ $0$ bằng $1$, và đây là nghiệm duy nhất."
            },
            {
              "prompt": "Giải phương trình $\\log_2(x-1)+\\log_2(x+1)=3$.",
              "answer": "Nghiệm là $x=3$.",
              "checks": [
                {
                  "expr": "Max(*solve(x**2-1-2**3, x))",
                  "expect": "3"
                }
              ],
              "why": "Điều kiện $x>1$; gộp logarit được $x^2-1=8$ nên $x=3$ hoặc $x=-3$, và $x=-3$ không thỏa điều kiện."
            },
            {
              "prompt": "Một bạn giải $\\log_{\\frac12}x>1$ như sau: giữ nguyên chiều bất phương trình nên $x>\\frac12$. Tập nghiệm đúng là gì?",
              "answer": "Tập nghiệm là $\\left(0;\\ \\frac12\\right)$.",
              "checks": [
                {
                  "expr": "log(Rational(1,4), Rational(1,2))",
                  "expect": "2"
                },
                {
                  "expr": "log(1, Rational(1,2))",
                  "expect": "0"
                }
              ],
              "why": "Cơ số $\\frac12$ nằm giữa $0$ và $1$ nên hàm logarit nghịch biến và bất phương trình đổi chiều: $x<\\left(\\frac12\\right)^1=\\frac12$. Kết hợp điều kiện $x>0$ được $0<x<\\frac12$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$\\left(\\frac12;\\ +\\infty\\right)$",
                  "$\\left(0;\\ \\frac12\\right)$",
                  "$\\left(-\\infty;\\ \\frac12\\right)$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Exponential and logarithmic equations and inequalities",
          "figure": undefined,
          "topicId": "exp",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "hoc-may-tiep-11",
          "title": "Từ logarit đến trọng số Softmax",
          "titleEn": "From logarithms to softmax weights",
          "summary": "Với nhiệt độ 1, Softmax lấy hàm mũ cơ số e của từng điểm rồi chia cho tổng các giá trị mũ. Cộng cùng một hằng số vào mọi điểm không làm đổi tỉ lệ.",
          "dataNote": "Thử trên mô phỏng với bộ số riêng. Giữ q dương rồi tăng nhiệt độ. Theo dõi trọng số lớn nhất.",
          "examples": [
            {
              "prompt": "Hai điểm là ln(3) và ln(1). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số.",
              "steps": [
                {
                  "claim": "Hai giá trị mũ là 3 và 1, tổng bằng 4.",
                  "why": "Với số dương a, exp(ln(a)) = a."
                },
                {
                  "claim": "Ta tính được 100 × 3 ÷ (3+1) = 75.",
                  "why": "Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100."
                }
              ],
              "ket": "Kết quả là 75 %.",
              "checks": [
                {
                  "expr": "100*3/(3+1)",
                  "expect": "75"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai điểm là ln(1) và ln(1). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số.",
              "answer": "Kết quả là 50 %.",
              "why": "Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100. Ta tính được 100 × 1 ÷ (1+1) = 50.",
              "checks": [
                {
                  "expr": "100*1/(1+1)",
                  "expect": "50"
                }
              ],
              "stars": 1,
              "hints": [
                "Với số dương a, exp(ln(a)) = a."
              ],
              "ask": {
                "kind": "number",
                "value": 50
              }
            },
            {
              "prompt": "Hai điểm là ln(2) và ln(8). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số.",
              "answer": "Kết quả là 20 %.",
              "why": "Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100. Ta tính được 100 × 2 ÷ (2+8) = 20.",
              "checks": [
                {
                  "expr": "100*2/(2+8)",
                  "expect": "20"
                }
              ],
              "stars": 2,
              "hints": [
                "Với số dương a, exp(ln(a)) = a."
              ],
              "ask": {
                "kind": "number",
                "value": 20
              }
            },
            {
              "prompt": "Hai điểm là ln(7) và ln(13). Ở nhiệt độ 1, trọng số thứ nhất bằng bao nhiêu phần trăm? Nhập số.",
              "answer": "Kết quả là 35 %.",
              "why": "Chia giá trị mũ thứ nhất cho tổng cả hai rồi nhân 100. Ta tính được 100 × 7 ÷ (7+13) = 35.",
              "checks": [
                {
                  "expr": "100*7/(7+13)",
                  "expect": "35"
                }
              ],
              "stars": 3,
              "hints": [
                "Với số dương a, exp(ln(a)) = a."
              ],
              "ask": {
                "kind": "number",
                "value": 35
              }
            }
          ]
        }
      ],
      "titleEn": "Exponential and logarithmic functions"
    },
    {
      "id": "dao-ham",
      "title": "Đạo hàm",
      "lessons": [
        {
          "id": "dinh-nghia-dh",
          "title": "Định nghĩa đạo hàm",
          "summary": "Đạo hàm của $f$ tại $x_0$ là giới hạn của $\\frac{f(x_0+h)-f(x_0)}{h}$ khi $h$ tiến tới $0$, nếu giới hạn đó hữu hạn. Hằng số có đạo hàm bằng $0$.",
          "examples": [
            {
              "prompt": "Tính đạo hàm của $f(x)=x^2$ tại $x=3$ bằng định nghĩa.",
              "steps": [
                {
                  "claim": "Tỉ số là $\\frac{(3+h)^2-9}{h}=6+h$ khi $h\\neq 0$.",
                  "why": "Khai triển bình phương rồi rút $h$ ở tử và mẫu. Bước này đúng trước khi lấy giới hạn."
                },
                {
                  "claim": "Giới hạn khi $h$ tiến tới $0$ bằng $6$.",
                  "why": "Phần $h$ tiến tới $0$. Giới hạn hữu hạn này chính là đạo hàm tại $3$."
                }
              ],
              "ket": "Đạo hàm tại $3$ bằng $6$.",
              "checks": [
                {
                  "expr": "limit(((3+h)**2-9)/h, h, 0)",
                  "expect": "6"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đạo hàm của hằng số $5$ bằng bao nhiêu?",
              "answer": "Đạo hàm bằng $0$.",
              "checks": [
                {
                  "expr": "diff(5, x)",
                  "expect": "0"
                }
              ],
              "why": "Hằng số có đạo hàm bằng $0$, vì tỉ số gia không đổi khi biến tăng."
            },
            {
              "prompt": "Đạo hàm của $x^2$ tại $x=1$, tính bằng định nghĩa, bằng bao nhiêu?",
              "answer": "Đạo hàm bằng $2$.",
              "checks": [
                {
                  "expr": "limit(((1+h)**2-1)/h, h, 0)",
                  "expect": "2"
                }
              ],
              "why": "Cùng cách rút $h$ trong tỉ số gia, rồi cho $h$ tiến tới $0$."
            },
            {
              "prompt": "Đạo hàm của $x$ tại mọi điểm bằng bao nhiêu?",
              "answer": "Đạo hàm bằng $1$.",
              "checks": [
                {
                  "expr": "diff(x, x)",
                  "expect": "1"
                }
              ],
              "why": "Tỉ số gia của hàm đồng nhất bằng $1$ với mọi số gia khác $0$."
            },
            {
              "prompt": "Dùng định nghĩa, tính đạo hàm của $f(x)=\\frac1x$ tại $x=2$.",
              "answer": "Đạo hàm bằng $-\\frac14$.",
              "checks": [
                {
                  "expr": "limit((1/(2+h)-1/2)/h, h, 0)",
                  "expect": "Rational(-1,4)"
                }
              ],
              "why": "Ta có $\\frac{f(2+h)-f(2)}{h}=\\frac{\\frac{1}{2+h}-\\frac12}{h}=\\frac{-1}{2(2+h)}$, và khi $h\\to0$ giá trị này tiến tới $-\\frac14$."
            },
            {
              "prompt": "Một bạn tính đạo hàm của $f(x)=x^2$ tại $x=1$ bằng định nghĩa: $\\frac{(1+h)^2-1}{h}=\\frac{1+h^2-1}{h}=h$, tiến tới $0$ khi $h\\to0$. Kết quả đúng là bao nhiêu?",
              "answer": "Đạo hàm bằng $2$.",
              "checks": [
                {
                  "expr": "limit(((1+x)**2-1)/x, x, 0)",
                  "expect": "2"
                }
              ],
              "why": "Phải khai triển $(1+h)^2=1+2h+h^2$, nên tử số là $2h+h^2$ và thương bằng $2+h$, tiến tới $2$. Bạn kia đã bỏ mất số hạng $2h$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$2$",
                  "$0$",
                  "$1$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "Definition of the derivative",
          "figure": undefined,
          "topicId": "derivative",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "tich-thuong",
          "title": "Đạo hàm của tích, thương và hàm hợp",
          "summary": "Đạo hàm của tích $uv$ là $u'v+uv'$. Đạo hàm của thương $\\frac{u}{v}$ là $\\frac{u'v-uv'}{v^2}$ khi $v\\neq 0$. Hàm hợp $f(g(x))$ có đạo hàm $f'(g(x))g'(x)$.",
          "examples": [
            {
              "prompt": "Tính đạo hàm của $(2x+1)^2$ tại $x=1$.",
              "steps": [
                {
                  "claim": "Đạo hàm hàm hợp bằng $2(2x+1)\\cdot 2=4(2x+1)$.",
                  "why": "Đạo hàm phía ngoài theo hàm trong, rồi nhân với đạo hàm của hàm trong."
                },
                {
                  "claim": "Tại $x=1$, đạo hàm bằng $4\\cdot 3=12$.",
                  "why": "Thay hoành độ sau khi đã có công thức đạo hàm. Không thay số trước khi đạo hàm."
                }
              ],
              "ket": "Đạo hàm tại $1$ bằng $12$.",
              "checks": [
                {
                  "expr": "diff((2*x+1)**2, x).subs(x,1)",
                  "expect": "12"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đạo hàm của $x\\cdot x$ tại $x=2$ bằng bao nhiêu?",
              "answer": "Đạo hàm bằng $4$.",
              "checks": [
                {
                  "expr": "diff(x*x, x).subs(x,2)",
                  "expect": "4"
                }
              ],
              "why": "Quy tắc tích cho $1\\cdot x+x\\cdot 1=2x$. Tại $2$, giá trị bằng $4$."
            },
            {
              "prompt": "Đạo hàm của $\\frac{x}{x+1}$ tại $x=1$ bằng bao nhiêu?",
              "answer": "Đạo hàm bằng $\\frac{1}{4}$.",
              "checks": [
                {
                  "expr": "diff(x/(x+1), x).subs(x,1)",
                  "expect": "Rational(1,4)"
                }
              ],
              "why": "Quy tắc thương. Mẫu $x+1$ tại $x=1$ khác $0$ nên đạo hàm tồn tại."
            },
            {
              "prompt": "Đạo hàm của $(x^2+1)^3$ tại $x=0$ bằng bao nhiêu?",
              "answer": "Đạo hàm bằng $0$.",
              "checks": [
                {
                  "expr": "diff((x**2+1)**3, x).subs(x,0)",
                  "expect": "0"
                }
              ],
              "why": "Hàm hợp có thừa số $2x$ từ đạo hàm hàm trong. Thừa số này bằng $0$ tại $x=0$."
            },
            {
              "prompt": "Cho $f(x)=\\frac{ax+1}{x-1}$. Tìm $a$ để $f'(2)=-4$.",
              "answer": "Giá trị cần tìm là $a=3$.",
              "checks": [
                {
                  "expr": "Max(*solve(diff((a*x+1)/(x-1), x).subs(x, 2)+4, a))",
                  "expect": "3"
                }
              ],
              "why": "Đạo hàm của thương cho $f'(x)=\\frac{a(x-1)-(ax+1)}{(x-1)^2}=\\frac{-a-1}{(x-1)^2}$, nên $f'(2)=-a-1=-4$ và $a=3$."
            },
            {
              "prompt": "Một bạn tính $y'(1)$ của $y=\\frac{x^2}{x+1}$ như sau: $y'=\\frac{2x(x+1)-x^2}{x+1}$ nên $y'(1)=\\frac{4-1}{2}=\\frac32$. Kết quả đúng là bao nhiêu?",
              "answer": "Đạo hàm bằng $\\frac34$.",
              "checks": [
                {
                  "expr": "diff(x**2/(x+1), x).subs(x, 1)",
                  "expect": "Rational(3,4)"
                }
              ],
              "why": "Mẫu của đạo hàm thương phải là $v^2=(x+1)^2$, nên $y'(1)=\\frac{4-1}{2^2}=\\frac34$. Bạn kia đã quên bình phương mẫu.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$\\frac32$",
                  "$\\frac34$",
                  "$\\frac54$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Derivatives of products, quotients and composite functions",
          "figure": undefined,
          "topicId": "derivative",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "dh-lg-mu",
          "title": "Đạo hàm lượng giác, mũ và logarit",
          "summary": "Đạo hàm của $\\sin x$ là $\\cos x$, của $\\cos x$ là $-\\sin x$. Đạo hàm của $e^x$ là $e^x$. Đạo hàm của $\\ln x$ trên $(0;+\\infty)$ là $\\frac{1}{x}$.",
          "examples": [
            {
              "prompt": "Tính đạo hàm của $\\sin x$ tại $0$ và đạo hàm của $\\ln x$ tại $1$.",
              "steps": [
                {
                  "claim": "Đạo hàm của $\\sin x$ tại $0$ bằng $\\cos 0=1$.",
                  "why": "Công thức đạo hàm sin là côsin. Côsin của $0$ bằng $1$."
                },
                {
                  "claim": "Đạo hàm của $\\ln x$ tại $1$ bằng $\\frac{1}{1}=1$.",
                  "why": "Điểm $1$ thuộc miền $(0;+\\infty)$. Đạo hàm là nghịch đảo của đối số."
                }
              ],
              "ket": "Cả hai đạo hàm đều bằng $1$.",
              "checks": [
                {
                  "expr": "diff(sin(x), x).subs(x,0)",
                  "expect": "1"
                },
                {
                  "expr": "diff(log(x), x).subs(x,1)",
                  "expect": "1"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đạo hàm của $\\cos x$ tại $0$ bằng bao nhiêu?",
              "answer": "Đạo hàm bằng $0$.",
              "checks": [
                {
                  "expr": "diff(cos(x), x).subs(x,0)",
                  "expect": "0"
                }
              ],
              "why": "Đạo hàm của côsin là trừ sin. Sin của $0$ bằng $0$."
            },
            {
              "prompt": "Đạo hàm của $e^x$ tại $0$ bằng bao nhiêu?",
              "answer": "Đạo hàm bằng $1$.",
              "checks": [
                {
                  "expr": "diff(exp(x), x).subs(x,0)",
                  "expect": "1"
                }
              ],
              "why": "Hàm mũ cơ số $e$ có đạo hàm trùng chính nó. Giá trị tại $0$ bằng $1$."
            },
            {
              "prompt": "Đạo hàm của $\\ln x$ tại $e$ bằng bao nhiêu?",
              "answer": "Đạo hàm bằng $\\frac{1}{e}$.",
              "checks": [
                {
                  "expr": "diff(log(x), x).subs(x, E)",
                  "expect": "1/E"
                }
              ],
              "why": "Đối số $e$ dương. Đạo hàm là nghịch đảo của đối số đó."
            },
            {
              "prompt": "Tính đạo hàm của $y=\\ln(\\sin x)$ tại $x=\\frac{\\pi}{6}$.",
              "answer": "Đạo hàm bằng $\\sqrt3$.",
              "checks": [
                {
                  "expr": "diff(log(sin(x)), x).subs(x, pi/6)",
                  "expect": "sqrt(3)"
                }
              ],
              "why": "Đạo hàm hàm hợp cho $y'=\\frac{\\cos x}{\\sin x}=\\cot x$, và $\\cot\\frac{\\pi}{6}=\\sqrt3$."
            },
            {
              "prompt": "Một bạn tính đạo hàm của $y=\\sin 3x$ là $y'=\\cos 3x$. Giá trị đúng của $y'(0)$ là bao nhiêu?",
              "answer": "Đạo hàm tại $0$ bằng $3$.",
              "checks": [
                {
                  "expr": "diff(sin(3*x), x).subs(x, 0)",
                  "expect": "3"
                }
              ],
              "why": "Hàm hợp có $y'=\\cos 3x\\cdot(3x)'=3\\cos 3x$, nên $y'(0)=3$. Bạn kia đã quên nhân với đạo hàm của $3x$ nên ra $1$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$1$",
                  "$-3$",
                  "$3$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Derivatives of trigonometric, exponential and logarithmic functions",
          "figure": undefined,
          "topicId": "derivative",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "cap-hai",
          "title": "Đạo hàm cấp hai và tiếp tuyến",
          "summary": "Đạo hàm cấp hai là đạo hàm của đạo hàm cấp một. Tiếp tuyến của đồ thị tại điểm có hoành độ $x_0$ là $y=f(x_0)+f'(x_0)(x-x_0)$, khi $f'(x_0)$ tồn tại.",
          "examples": [
            {
              "prompt": "Cho $f(x)=x^2$. Viết tiếp tuyến tại $x=1$.",
              "steps": [
                {
                  "claim": "Ta có $f(1)=1$ và $f'(1)=2$.",
                  "why": "Đạo hàm của $x^2$ là $2x$. Thay hoành độ $1$ vào cả hàm và đạo hàm."
                },
                {
                  "claim": "Tiếp tuyến là $y=1+2(x-1)$, tức $y=2x-1$.",
                  "why": "Công thức tiếp tuyến dùng đúng giá trị hàm và đúng hệ số góc tại điểm đó."
                }
              ],
              "ket": "Tiếp tuyến là $y=2x-1$.",
              "checks": [
                {
                  "expr": "diff(x**2, x).subs(x,1)",
                  "expect": "2"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Đạo hàm cấp hai của $x^3-3x$ tại $x=1$ bằng bao nhiêu?",
              "answer": "Đạo hàm cấp hai bằng $6$.",
              "checks": [
                {
                  "expr": "diff(x**3-3*x, x, 2).subs(x,1)",
                  "expect": "6"
                }
              ],
              "why": "Đạo hàm cấp một là $3x^2-3$. Đạo hàm tiếp của $3x^2$ là $6x$, và tại $1$ bằng $6$."
            },
            {
              "prompt": "Tiếp tuyến của $y=x^2$ tại $x=1$ có hệ số góc bao nhiêu?",
              "answer": "Hệ số góc bằng $2$.",
              "checks": [
                {
                  "expr": "diff(x**2, x).subs(x,1)",
                  "expect": "2"
                }
              ],
              "why": "Hệ số góc của tiếp tuyến là đạo hàm tại hoành độ của tiếp điểm."
            },
            {
              "prompt": "Thay $x=1$ vào tiếp tuyến $y=2x-1$. Tung độ bằng bao nhiêu?",
              "answer": "Tung độ bằng $1$, trùng tung độ của đồ thị tại tiếp điểm.",
              "checks": [
                {
                  "expr": "2*1-1",
                  "expect": "1"
                }
              ],
              "why": "Tiếp tuyến và đồ thị cắt nhau tại tiếp điểm, nên cùng một tung độ tại hoành độ đó."
            },
            {
              "prompt": "Cho $y=x^3-3x^2+2$. Tính hệ số góc của tiếp tuyến tại điểm có $y''=0$.",
              "answer": "Hệ số góc bằng $-3$.",
              "checks": [
                {
                  "expr": "diff(x**3-3*x**2+2, x).subs(x, Max(*solve(diff(x**3-3*x**2+2, x, 2), x)))",
                  "expect": "-3"
                }
              ],
              "why": "Ta có $y''=6x-6=0$ tại $x=1$, và $y'=3x^2-6x$ cho $y'(1)=-3$."
            },
            {
              "prompt": "Một bạn viết tiếp tuyến của $y=x^3-3x$ tại $x=2$ là $y=9(x-2)$, tức $y=9x-18$. Phương trình đúng là gì?",
              "answer": "Tiếp tuyến là $y=9x-16$.",
              "checks": [
                {
                  "expr": "diff(x**3-3*x, x).subs(x, 2)",
                  "expect": "9"
                },
                {
                  "expr": "2**3-3*2",
                  "expect": "2"
                }
              ],
              "why": "Tiếp tuyến là $y=f(2)+f'(2)(x-2)$ với $f(2)=8-6=2$ và $f'(2)=3\\cdot4-3=9$, nên $y=9(x-2)+2=9x-16$. Bạn kia đã bỏ số hạng $f(2)$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$y=9x-18$",
                  "$y=9x-16$",
                  "$y=3x-4$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Second derivatives and tangent lines",
          "figure": undefined,
          "topicId": "derivative",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Derivatives"
    },
    {
      "id": "khong-gian",
      "title": "Quan hệ song song và vuông góc trong không gian",
      "lessons": [
        {
          "id": "song-song",
          "title": "Quan hệ song song",
          "summary": "Nếu mặt phẳng $(P)$ chứa một đường thẳng song song với đường thẳng $d$ và $d$ không nằm trong $(P)$ thì $d$ song song với $(P)$. Hai mặt phẳng phân biệt không có điểm chung thì song song. Trong tam giác, đường trung bình song song với cạnh thứ ba và bằng nửa cạnh ấy.",
          "examples": [
            {
              "prompt": "Trên các cạnh $SA$ và $SB$ của tam giác $SAB$, lấy $M$ và $N$ lần lượt là trung điểm. Biết $AB=8$. Tính $MN$ và nêu quan hệ của $MN$ với $AB$.",
              "steps": [
                {
                  "claim": "Đoạn $MN$ là đường trung bình của tam giác $SAB$.",
                  "why": "Hai đầu mút là trung điểm của hai cạnh. Đường trung bình nằm trong mặt phẳng của tam giác."
                },
                {
                  "claim": "Vậy $MN$ song song với $AB$ và $MN=\\frac{8}{2}=4$.",
                  "why": "Đường trung bình song song với cạnh thứ ba và có độ dài bằng nửa cạnh đó."
                }
              ],
              "ket": "Đoạn $MN$ song song với $AB$ và dài $4$.",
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
              "prompt": "Đường trung bình của tam giác có cạnh đáy $10$. Đường đó dài bao nhiêu?",
              "answer": "Đường trung bình dài $5$ và song song với đáy.",
              "checks": [
                {
                  "expr": "10/2",
                  "expect": "5"
                }
              ],
              "why": "Độ dài đường trung bình bằng nửa cạnh thứ ba. Quan hệ song song đi cùng hệ thức độ dài này."
            },
            {
              "prompt": "Mặt phẳng $(P)$ chứa đường $a$. Đường $d$ song song với $a$ và không nằm trong $(P)$. Đường $d$ và mặt phẳng $(P)$ song song hay cắt nhau?",
              "answer": "Đường $d$ song song với $(P)$.",
              "checks": [
                {
                  "expr": "8/2",
                  "expect": "4"
                }
              ],
              "why": "Một đường song song với một đường nằm trong mặt phẳng, và không nằm trong mặt phẳng đó, thì song song với mặt phẳng. Số $4$ là độ dài đường trung bình ứng với cạnh $8$."
            },
            {
              "prompt": "Cho $AB=12$ và $M, N$ là trung điểm của $SA, SB$. Tính $MN$.",
              "answer": "Đoạn $MN$ dài $6$.",
              "checks": [
                {
                  "expr": "12/2",
                  "expect": "6"
                }
              ],
              "why": "Cùng định lí đường trung bình trong mặt phẳng của tam giác $SAB$."
            }
          ],
          "titleEn": "Parallel lines and planes",
          "figure": "prism",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "vuong-goc",
          "title": "Quan hệ vuông góc",
          "summary": "Đường thẳng vuông góc với mặt phẳng khi nó vuông góc với hai đường cắt nhau nằm trong mặt phẳng. Định lí ba đường vuông góc: nếu $AH$ vuông góc với mặt phẳng, $H$ thuộc mặt phẳng, và một đường $d$ của mặt phẳng đi qua $B$ thì $d$ vuông góc với $AB$ khi và chỉ khi $d$ vuông góc với hình chiếu $HB$.",
          "examples": [
            {
              "prompt": "Đường $AH$ vuông góc với mặt phẳng tại $H$, $HB$ nằm trong mặt phẳng, $AH=6$ và $HB=8$. Tính $AB$. Nếu đường $d$ trong mặt phẳng đi qua $B$ và vuông góc với $HB$, $d$ quan hệ thế nào với $AB$?",
              "steps": [
                {
                  "claim": "Tam giác $AHB$ vuông tại $H$, nên $AB=\\sqrt{6^2+8^2}=10$.",
                  "why": "Đường vuông góc với mặt phẳng thì vuông góc với mọi đường của mặt phẳng đi qua chân đường vuông góc, trong đó có $HB$."
                },
                {
                  "claim": "Đường $d$ vuông góc với $AB$.",
                  "why": "Định lí ba đường vuông góc: $d$ vuông góc với hình chiếu $HB$ nên $d$ vuông góc với đường xiên $AB$."
                }
              ],
              "ket": "Độ dài $AB$ bằng $10$, và $d$ vuông góc với $AB$.",
              "checks": [
                {
                  "expr": "sqrt(6**2+8**2)",
                  "expect": "10"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cho $AH$ vuông góc với mặt phẳng, $AH=5$ và $HB=12$. Tính $AB$.",
              "answer": "Độ dài $AB$ bằng $13$.",
              "checks": [
                {
                  "expr": "sqrt(5**2+12**2)",
                  "expect": "13"
                }
              ],
              "why": "Tam giác $AHB$ vuông tại chân đường vuông góc. Cạnh xiên là cạnh huyền."
            },
            {
              "prompt": "Nếu $AH=9$ và $AB=15$, với $AH$ vuông góc mặt phẳng, hình chiếu $HB$ dài bao nhiêu?",
              "answer": "Hình chiếu $HB$ dài $12$.",
              "checks": [
                {
                  "expr": "sqrt(15**2-9**2)",
                  "expect": "12"
                }
              ],
              "why": "Từ tam giác vuông tại $H$, bình phương hình chiếu bằng hiệu hai bình phương còn lại."
            },
            {
              "prompt": "Đường $d$ trong mặt đáy vuông góc với hình chiếu $HB$. Theo định lí ba đường vuông góc, $d$ có vuông góc với $AB$ không?",
              "answer": "Có. Điều kiện vuông góc với hình chiếu là điều kiện cần và đủ.",
              "checks": [
                {
                  "expr": "sqrt(8**2+15**2)",
                  "expect": "17"
                }
              ],
              "why": "Một bộ số $8$, $15$, $17$ chỉ xác nhận tam giác vuông của đường xiên. Kết luận vuông góc giữa $d$ và $AB$ là nội dung định lí."
            }
          ],
          "titleEn": "Perpendicular lines and planes",
          "figure": "cube",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "goc-kc",
          "title": "Góc nhị diện và khoảng cách",
          "summary": "Góc phẳng của góc nhị diện là góc tạo bởi hai đường thẳng cùng vuông góc với giao tuyến tại một điểm trên giao tuyến, mỗi đường nằm trong một mặt. Khoảng cách giữa hai mặt đáy song song của một lăng trụ bằng chiều cao của lăng trụ.",
          "examples": [
            {
              "prompt": "Hình chóp đều có đáy là hình vuông cạnh $4$, chân đường cao $O$ là tâm đáy và $SO=2$. Gọi $M$ là trung điểm của một cạnh đáy, nên $OM=2$. Tính tang của góc phẳng của nhị diện giữa mặt bên và mặt đáy, biết góc phẳng đó là góc $\\widehat{SMO}$.",
              "steps": [
                {
                  "claim": "Vì $SO$ vuông góc với đáy và $OM$ vuông góc với cạnh đáy tại $M$, góc $\\widehat{SMO}$ là một góc phẳng của nhị diện.",
                  "why": "Đường $OM$ và đường $SM$ cùng vuông góc với giao tuyến tại $M$, mỗi đường nằm trong một mặt."
                },
                {
                  "claim": "Tam giác $SOM$ vuông tại $O$, nên $\\tan\\widehat{SMO}=\\frac{SO}{OM}=\\frac{2}{2}=1$. Góc bằng $45^\\circ$.",
                  "why": "Cạnh đối của góc tại $M$ là $SO$, cạnh kề là $OM$. Tang bằng $1$ cho góc $45^\\circ$."
                }
              ],
              "ket": "Tang của góc phẳng bằng $1$, nên góc nhị diện bằng $45^\\circ$.",
              "checks": [
                {
                  "expr": "atan(2/2)",
                  "expect": "pi/4"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cùng hình chóp, nếu $SO=6$ và $OM=3$, tang của góc phẳng bằng bao nhiêu?",
              "answer": "Tang bằng $2$.",
              "checks": [
                {
                  "expr": "6/3",
                  "expect": "2"
                }
              ],
              "why": "Tang của góc phẳng bằng chiều cao chia cho khoảng cách từ tâm đáy đến cạnh đáy."
            },
            {
              "prompt": "Lăng trụ có hai đáy song song và chiều cao $9$. Khoảng cách giữa hai mặt đáy bằng bao nhiêu?",
              "answer": "Khoảng cách bằng $9$.",
              "checks": [
                {
                  "expr": "Abs(9)",
                  "expect": "9"
                }
              ],
              "why": "Khoảng cách giữa hai mặt phẳng song song của hai đáy chính là chiều cao hạ vuông góc xuống đáy kia."
            },
            {
              "prompt": "Nếu $SO=OM=5$, góc phẳng $\\widehat{SMO}$ bằng bao nhiêu độ?",
              "answer": "Góc bằng $45^\\circ$.",
              "checks": [
                {
                  "expr": "atan(5/5)",
                  "expect": "pi/4"
                }
              ],
              "why": "Tang bằng $1$ khi hai cạnh góc vuông của tam giác phẳng bằng nhau."
            },
            {
              "prompt": "Mặt phẳng $(P)$ song song với $(Q)$ và hai mặt phẳng cách nhau $6$. Điểm $A$ thuộc $(P)$ cách $(Q)$ bao nhiêu?",
              "answer": "Khoảng cách bằng $6$.",
              "why": "Mọi điểm trên một mặt phẳng đều cách mặt phẳng song song kia cùng một khoảng.",
              "checks": [
                {
                  "expr": "Abs(6)",
                  "expect": "6"
                }
              ]
            },
            {
              "prompt": "Hình chóp tứ giác đều $S.ABCD$ có cạnh đáy $2$ và chiều cao $SO=1$ với $O$ là tâm đáy. Một bạn tính tang góc giữa mặt bên $(SCD)$ và đáy bằng $\\frac{SO}{OA}=\\frac{1}{\\sqrt2}$. Giá trị đúng là bao nhiêu?",
              "answer": "Tang bằng $1$.",
              "checks": [
                {
                  "expr": "Integer(1)/(Integer(2)/2)",
                  "expect": "1"
                }
              ],
              "why": "Góc phẳng của nhị diện là góc $\\widehat{SMO}$ với $M$ là trung điểm của $CD$, nên $\\tan=\\frac{SO}{OM}=\\frac11=1$ vì $OM$ bằng nửa cạnh đáy. Đoạn $OA$ không vuông góc với giao tuyến $CD$ nên bạn kia dùng sai.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$\\frac{\\sqrt2}{2}$",
                  "$1$",
                  "$\\sqrt2$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Dihedral angles and distances",
          "figure": "pyramid",
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "the-tich-11",
          "title": "Thể tích lăng trụ và hình chóp",
          "summary": "Bài này xét lăng trụ và hình chóp có đáy là đa giác. Thể tích lăng trụ bằng diện tích đáy nhân chiều cao. Thể tích hình chóp bằng một phần ba tích đó. Chiều cao vuông góc với mặt đáy. Khối có đáy là hình tròn không phải hình chóp.",
          "examples": [
            {
              "prompt": "Lăng trụ đứng có đáy là tam giác vuông các cạnh góc vuông $3$ và $4$, chiều cao $6$. Tính thể tích lăng trụ và thể tích hình chóp cùng đáy cùng chiều cao.",
              "steps": [
                {
                  "claim": "Diện tích đáy bằng $\\frac{1}{2}\\cdot 3\\cdot 4=6$. Thể tích lăng trụ bằng $6\\cdot 6=36$.",
                  "why": "Đáy là đa giác, ở đây là tam giác vuông. Lăng trụ lấy đủ tích của diện tích đáy với chiều cao."
                },
                {
                  "claim": "Thể tích hình chóp bằng $\\frac{1}{3}\\cdot 6\\cdot 6=12$.",
                  "why": "Cùng đáy đa giác và cùng chiều cao, hình chóp bằng một phần ba lăng trụ."
                }
              ],
              "ket": "Lăng trụ có thể tích $36$ và hình chóp có thể tích $12$.",
              "checks": [
                {
                  "expr": "(Rational(1,2)*3*4)*6",
                  "expect": "36"
                },
                {
                  "expr": "Rational(1,3)*6*6",
                  "expect": "12"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Lăng trụ có đáy là tam giác diện tích $10$ và chiều cao $4$. Thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $40$.",
              "checks": [
                {
                  "expr": "10*4",
                  "expect": "40"
                }
              ],
              "why": "Đáy đa giác. Lăng trụ không chia ba."
            },
            {
              "prompt": "Hình chóp có cùng đáy diện tích $10$ và cùng chiều cao $4$. Thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $\\frac{40}{3}$.",
              "checks": [
                {
                  "expr": "Rational(1,3)*10*4",
                  "expect": "Rational(40,3)"
                }
              ],
              "why": "Hình chóp đáy đa giác lấy một phần ba tích đáy với chiều cao."
            },
            {
              "prompt": "Hình chóp có đáy hình vuông cạnh $6$ và chiều cao $5$. Thể tích bằng bao nhiêu?",
              "answer": "Thể tích bằng $60$.",
              "checks": [
                {
                  "expr": "Rational(1,3)*6*6*5",
                  "expect": "60"
                }
              ],
              "why": "Diện tích đáy đa giác bằng $36$. Một phần ba của $36\\cdot 5$ bằng $60$."
            }
          ],
          "titleEn": "Volumes of prisms and pyramids",
          "figure": "prism",
          "topicId": "triangle",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Parallel and perpendicular lines and planes in space"
    },
    {
      "id": "tk-11",
      "title": "Thống kê mẫu ghép nhóm",
      "lessons": [
        {
          "id": "tb-nhom",
          "title": "Số trung bình và trung vị của mẫu ghép nhóm",
          "summary": "Số trung bình của mẫu ghép nhóm dùng giá trị đại diện của mỗi nhóm nhân với tần số, rồi chia cho cỡ mẫu. Nhóm chứa trung vị là nhóm mà tần số tích lũy lần đầu đạt ít nhất một nửa cỡ mẫu.",
          "examples": [
            {
              "prompt": "Ba nhóm có giá trị đại diện $5, 15, 25$ và tần số $2, 3, 5$. Tính số trung bình và chỉ nhóm chứa trung vị.",
              "steps": [
                {
                  "claim": "Số trung bình bằng $\\frac{2\\cdot 5+3\\cdot 15+5\\cdot 25}{10}=18$.",
                  "why": "Cỡ mẫu là $2+3+5=10$. Mỗi giá trị đại diện được nhân với tần số của nhóm."
                },
                {
                  "claim": "Một nửa cỡ mẫu là $5$. Tần số tích lũy $2$ rồi $2+3=5$, nên nhóm chứa trung vị là nhóm thứ hai.",
                  "why": "Tần số tích lũy lần đầu đạt $5$ tại nhóm có giá trị đại diện $15$."
                }
              ],
              "ket": "Số trung bình bằng $18$. Nhóm chứa trung vị là nhóm thứ hai.",
              "checks": [
                {
                  "expr": "Rational(2*5+3*15+5*25,10)",
                  "expect": "18"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Với cùng bảng tần số, tần số tích lũy sau hai nhóm đầu bằng bao nhiêu?",
              "answer": "Tần số tích lũy bằng $5$.",
              "checks": [
                {
                  "expr": "2+3",
                  "expect": "5"
                }
              ],
              "why": "Cộng lần lượt các tần số. Mốc này vừa bằng một nửa cỡ mẫu."
            },
            {
              "prompt": "Cỡ mẫu của các tần số $2, 3, 5$ bằng bao nhiêu?",
              "answer": "Cỡ mẫu bằng $10$.",
              "checks": [
                {
                  "expr": "2+3+5",
                  "expect": "10"
                }
              ],
              "why": "Cỡ mẫu là tổng tần số, dùng làm mẫu số của số trung bình."
            },
            {
              "prompt": "Giá trị đại diện $25$ đóng góp bao nhiêu vào tử của số trung bình, với tần số $5$?",
              "answer": "Đóng góp bằng $125$.",
              "checks": [
                {
                  "expr": "5*25",
                  "expect": "125"
                }
              ],
              "why": "Mỗi nhóm đóng góp tích của giá trị đại diện với tần số."
            },
            {
              "prompt": "Mẫu ghép nhóm có các nhóm $[0;\\ 10)$, $[10;\\ 20)$, $[20;\\ 30)$ với tần số $3$, $x$, $5$. Biết số trung bình là $17$, tìm $x$.",
              "answer": "Giá trị cần tìm là $x=2$.",
              "checks": [
                {
                  "expr": "Max(*solve((5*3+15*x+25*5)/(3+x+5)-17, x))",
                  "expect": "2"
                }
              ],
              "why": "Giá trị đại diện là $5$, $15$, $25$ nên trung bình là $\\frac{15+15x+125}{8+x}=17$, suy ra $140+15x=136+17x$ và $x=2$."
            }
          ],
          "titleEn": "Mean and median of grouped data",
          "figure": "bar",
          "topicId": "combo",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "tu-phan-vi-11",
          "title": "Tứ phân vị và mốt của mẫu ghép nhóm",
          "summary": "Nhóm chứa mốt là nhóm có tần số lớn nhất. Nhóm chứa tứ phân vị thứ nhất là nhóm mà tần số tích lũy lần đầu đạt ít nhất một phần tư cỡ mẫu. Nhóm chứa tứ phân vị thứ ba ứng với ba phần tư cỡ mẫu.",
          "examples": [
            {
              "prompt": "Cỡ mẫu $10$, các tần số $2, 3, 5$. Nhóm nào chứa mốt, và tần số tích lũy nào chạm mốc một phần tư?",
              "steps": [
                {
                  "claim": "Tần số lớn nhất là $5$, nên nhóm thứ ba chứa mốt.",
                  "why": "Mốt của mẫu ghép nhóm nằm ở nhóm có tần số cao nhất. Có đúng một nhóm đạt tần số $5$."
                },
                {
                  "claim": "Một phần tư của $10$ là $2{,}5$. Tần số tích lũy nhóm đầu bằng $2$, chưa đủ, nên mốc nằm ở nhóm thứ hai.",
                  "why": "Tần số tích lũy phải đạt ít nhất $2{,}5$. Nhóm đầu chỉ mới $2$."
                }
              ],
              "ket": "Nhóm chứa mốt là nhóm thứ ba. Nhóm chứa tứ phân vị thứ nhất là nhóm thứ hai.",
              "checks": [
                {
                  "expr": "Max(2,3,5)",
                  "expect": "5"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Ba phần tư của cỡ mẫu $10$ bằng bao nhiêu?",
              "answer": "Mốc bằng $7{,}5$.",
              "checks": [
                {
                  "expr": "Rational(3,4)*10",
                  "expect": "Rational(15,2)"
                }
              ],
              "why": "Tứ phân vị thứ ba dùng mốc ba phần tư cỡ mẫu."
            },
            {
              "prompt": "Tần số tích lũy $2+3+5$ có đạt mốc $7{,}5$ không?",
              "answer": "Có, vì tổng bằng $10$, lớn hơn $7{,}5$.",
              "checks": [
                {
                  "expr": "2+3+5",
                  "expect": "10"
                }
              ],
              "why": "Tần số tích lũy cuối cùng phải bằng cả cỡ mẫu."
            },
            {
              "prompt": "Trong các tần số $4, 4, 1$, có một nhóm tần số lớn nhất duy nhất không?",
              "answer": "Không, có hai nhóm cùng tần số $4$.",
              "checks": [
                {
                  "expr": "Max(4,4,1)",
                  "expect": "4"
                }
              ],
              "why": "Khi hai nhóm cùng tần số lớn nhất, không có một nhóm chứa mốt duy nhất."
            },
            {
              "prompt": "Mẫu ghép nhóm gồm các nhóm $[0;\\ 10)$, $[10;\\ 20)$, $[20;\\ 30)$ với tần số $4$, $8$, $8$. Tính tứ phân vị thứ nhất.",
              "answer": "Tứ phân vị thứ nhất bằng $11{,}25$.",
              "checks": [
                {
                  "expr": "10+(Rational(20,4)-4)/8*10",
                  "expect": "Rational(45,4)"
                }
              ],
              "why": "Cỡ mẫu là $20$ nên $\\frac{20}{4}=5$ nằm trong nhóm $[10;\\ 20)$, và $Q_1=10+\\frac{5-4}{8}\\cdot10=11{,}25$."
            }
          ],
          "titleEn": "Quartiles and mode of grouped data",
          "figure": undefined,
          "topicId": "combo",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Statistics for grouped data"
    },
    {
      "id": "xs-11",
      "title": "Xác suất",
      "lessons": [
        {
          "id": "hop-giao",
          "title": "Biến cố hợp và biến cố giao",
          "summary": "Biến cố hợp $A\\cup B$ xảy ra khi ít nhất một trong hai biến cố xảy ra. Biến cố giao $A\\cap B$ xảy ra khi cả hai cùng xảy ra. Nếu $A$ và $B$ xung khắc thì giao là biến cố rỗng.",
          "examples": [
            {
              "prompt": "Cho $P(A)=0{,}3$, $P(B)=0{,}4$ và $P(A\\cap B)=0{,}1$. Tính $P(A\\cup B)$.",
              "steps": [
                {
                  "claim": "Dùng $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.",
                  "why": "Phần giao bị tính hai lần nếu chỉ cộng hai xác suất, nên phải trừ một lần."
                },
                {
                  "claim": "Kết quả bằng $0{,}3+0{,}4-0{,}1=0{,}6$.",
                  "why": "Ba số đã cho đủ cho công thức. Xác suất hợp nằm trong $[0;1]$."
                }
              ],
              "ket": "Xác suất hợp bằng $0{,}6$.",
              "checks": [
                {
                  "expr": "Rational(3,10)+Rational(4,10)-Rational(1,10)",
                  "expect": "Rational(3,5)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai biến cố xung khắc có $P(A)=0{,}3$ và $P(B)=0{,}4$. Xác suất hợp bằng bao nhiêu?",
              "answer": "Xác suất hợp bằng $0{,}7$.",
              "checks": [
                {
                  "expr": "Rational(3,10)+Rational(4,10)",
                  "expect": "Rational(7,10)"
                }
              ],
              "why": "Giao rỗng nên không trừ phần giao. Quy tắc cộng của hai biến cố xung khắc chỉ còn phép cộng."
            },
            {
              "prompt": "Cho $P(A)=0{,}2$ và $P(B)=0{,}5$, hai biến cố xung khắc. Xác suất hợp bằng bao nhiêu?",
              "answer": "Xác suất hợp bằng $0{,}7$.",
              "checks": [
                {
                  "expr": "Rational(2,10)+Rational(5,10)",
                  "expect": "Rational(7,10)"
                }
              ],
              "why": "Giao có xác suất $0$ khi hai biến cố xung khắc, nên quy tắc cộng không trừ thêm."
            },
            {
              "prompt": "Cho $P(A\\cup B)=0{,}6$, $P(A)=0{,}3$ và $P(B)=0{,}4$. Tính $P(A\\cap B)$.",
              "answer": "Xác suất giao bằng $0{,}1$.",
              "checks": [
                {
                  "expr": "Rational(3,10)+Rational(4,10)-Rational(6,10)",
                  "expect": "Rational(1,10)"
                }
              ],
              "why": "Đảo công thức hợp để tìm giao. Kết quả không âm và không vượt quá mỗi xác suất thành phần."
            },
            {
              "prompt": "Gieo một con xúc xắc cân đối. Gọi $A$ là biến cố số chấm chẵn và $B$ là biến cố số chấm chia hết cho $3$. Tính $P(A\\cup B)$.",
              "answer": "Xác suất bằng $\\frac23$.",
              "checks": [
                {
                  "expr": "Rational(3,6)+Rational(2,6)-Rational(1,6)",
                  "expect": "Rational(2,3)"
                }
              ],
              "why": "Ta có $P(A)=\\frac36$, $P(B)=\\frac26$ và $A\\cap B=\\{6\\}$ nên $P(A\\cap B)=\\frac16$, do đó $P(A\\cup B)=\\frac36+\\frac26-\\frac16=\\frac23$."
            },
            {
              "prompt": "Rút ngẫu nhiên một thẻ trong $10$ thẻ đánh số từ $1$ đến $10$. Gọi $A$ là biến cố số chia hết cho $2$ và $B$ là biến cố số chia hết cho $5$. Một bạn nói hai biến cố xung khắc nên $P(A\\cup B)=\\frac{5}{10}+\\frac{2}{10}=\\frac{7}{10}$. Giá trị đúng là bao nhiêu?",
              "answer": "Xác suất bằng $\\frac35$.",
              "checks": [
                {
                  "expr": "Rational(5,10)+Rational(2,10)-Rational(1,10)",
                  "expect": "Rational(3,5)"
                }
              ],
              "why": "Thẻ số $10$ vừa chia hết cho $2$ vừa chia hết cho $5$ nên $A$ và $B$ không xung khắc. Do đó $P(A\\cup B)=\\frac{5}{10}+\\frac{2}{10}-\\frac{1}{10}=\\frac35$, ứng với các thẻ $2;\\ 4;\\ 5;\\ 6;\\ 8;\\ 10$.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$\\frac{7}{10}$",
                  "$\\frac35$",
                  "$\\frac{1}{10}$"
                ],
                "correct": 1
              }
            }
          ],
          "titleEn": "Union and intersection of events",
          "figure": undefined,
          "topicId": undefined,
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "quy-tac-cong",
          "title": "Quy tắc cộng xác suất",
          "summary": "Với hai biến cố bất kì, $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$. Nếu chúng xung khắc thì $P(A\\cup B)=P(A)+P(B)$. Quy tắc này là công thức, không phải ước lượng.",
          "examples": [
            {
              "prompt": "Một biến cố có xác suất $\\frac{1}{4}$, biến cố xung khắc với nó có xác suất $\\frac{1}{2}$. Xác suất hợp bằng bao nhiêu?",
              "steps": [
                {
                  "claim": "Hai biến cố xung khắc nên cộng trực tiếp hai xác suất.",
                  "why": "Giao không đóng góp phần trừ. Quy tắc cộng rút gọn thành một tổng."
                },
                {
                  "claim": "Tổng bằng $\\frac{1}{4}+\\frac{1}{2}=\\frac{3}{4}$.",
                  "why": "Quy đồng mẫu $4$. Xác suất hợp vẫn không vượt quá $1$."
                }
              ],
              "ket": "Xác suất hợp bằng $\\frac{3}{4}$.",
              "checks": [
                {
                  "expr": "Rational(1,4)+Rational(1,2)",
                  "expect": "Rational(3,4)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Cộng $\\frac{1}{5}$ và $\\frac{2}{5}$ cho hai biến cố xung khắc.",
              "answer": "Xác suất hợp bằng $\\frac{3}{5}$.",
              "checks": [
                {
                  "expr": "Rational(1,5)+Rational(2,5)",
                  "expect": "Rational(3,5)"
                }
              ],
              "why": "Cùng mẫu thì cộng tử. Hai biến cố xung khắc không bị trừ giao."
            },
            {
              "prompt": "Nếu $P(A)=0{,}2$, $P(B)=0{,}5$ và $P(A\\cap B)=0{,}1$, tính $P(A\\cup B)$.",
              "answer": "Xác suất hợp bằng $0{,}6$.",
              "checks": [
                {
                  "expr": "Rational(2,10)+Rational(5,10)-Rational(1,10)",
                  "expect": "Rational(6,10)"
                }
              ],
              "why": "Chưa xung khắc nên phải trừ xác suất giao."
            },
            {
              "prompt": "Tính $P(A)+P(\\overline A)$ khi hai xác suất là $\\frac{2}{5}$ và $\\frac{3}{5}$.",
              "answer": "Tổng bằng $1$.",
              "checks": [
                {
                  "expr": "Rational(2,5)+Rational(3,5)",
                  "expect": "1"
                }
              ],
              "why": "Một biến cố và biến cố đối của nó xung khắc và có hợp là toàn bộ không gian mẫu."
            },
            {
              "prompt": "Một hộp có $5$ bi đỏ, $3$ bi xanh và $2$ bi vàng. Lấy ngẫu nhiên $2$ bi cùng lúc. Tính xác suất có ít nhất một bi đỏ.",
              "answer": "Xác suất bằng $\\frac79$.",
              "checks": [
                {
                  "expr": "1-binomial(5,2)/binomial(10,2)",
                  "expect": "Rational(7,9)"
                }
              ],
              "why": "Biến cố đối là không có bi đỏ, tức chọn $2$ bi trong $5$ bi còn lại, có xác suất $\\frac{\\binom52}{\\binom{10}{2}}=\\frac{10}{45}=\\frac29$, nên đáp số là $1-\\frac29=\\frac79$."
            },
            {
              "prompt": "Hai biến cố độc lập $A$ và $B$ có $P(A)=0{,}5$ và $P(B)=0{,}6$. Một bạn tính $P(A\\cup B)=0{,}5+0{,}6=1{,}1$. Giá trị đúng là bao nhiêu?",
              "answer": "Xác suất bằng $0{,}8$.",
              "checks": [
                {
                  "expr": "Rational(5,10)+Rational(6,10)-Rational(5,10)*Rational(6,10)",
                  "expect": "Rational(4,5)"
                }
              ],
              "why": "Hai biến cố độc lập không xung khắc nên phải trừ phần giao $P(A\\cap B)=0{,}5\\cdot0{,}6=0{,}3$, được $P(A\\cup B)=1{,}1-0{,}3=0{,}8$. Xác suất không thể lớn hơn $1$, nên kết quả $1{,}1$ chắc chắn sai.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$0{,}8$",
                  "$1{,}1$",
                  "$0{,}3$"
                ],
                "correct": 0
              }
            }
          ],
          "titleEn": "The addition rule for probability",
          "figure": undefined,
          "topicId": "probability",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        },
        {
          "id": "doc-lap",
          "title": "Biến cố độc lập và quy tắc nhân",
          "summary": "Nếu $A$ và $B$ độc lập thì $P(A\\cap B)=P(A)P(B)$. Quy tắc nhân này là điều kiện được dùng khi đề đã cho sự độc lập. Không suy độc lập chỉ từ một tích số tình cờ.",
          "examples": [
            {
              "prompt": "Hai biến cố độc lập có $P(A)=\\frac{1}{2}$ và $P(B)=\\frac{1}{5}$. Tính $P(A\\cap B)$.",
              "steps": [
                {
                  "claim": "Vì độc lập, giao có xác suất bằng tích hai xác suất.",
                  "why": "Định nghĩa đang dùng lấy tích làm xác suất giao. Điều kiện độc lập phải có trong đề."
                },
                {
                  "claim": "Tích bằng $\\frac{1}{2}\\cdot\\frac{1}{5}=\\frac{1}{10}$.",
                  "why": "Nhân tử với tử và mẫu với mẫu. Kết quả là xác suất của giao."
                }
              ],
              "ket": "Xác suất giao bằng $\\frac{1}{10}$.",
              "checks": [
                {
                  "expr": "Rational(1,2)*Rational(1,5)",
                  "expect": "Rational(1,10)"
                }
              ]
            }
          ],
          "drills": [
            {
              "prompt": "Hai lần rút có hoàn lại được xem là độc lập, xác suất mỗi lần được bi đỏ là $\\frac{3}{5}$. Xác suất cả hai lần đều đỏ bằng bao nhiêu?",
              "answer": "Xác suất bằng $\\frac{9}{25}$.",
              "checks": [
                {
                  "expr": "Rational(3,5)**2",
                  "expect": "Rational(9,25)"
                }
              ],
              "why": "Có hoàn lại và độc lập nên nhân hai xác suất. Không liệt kê lại toàn bộ không gian mẫu."
            },
            {
              "prompt": "Nếu $P(A)=\\frac{1}{4}$ và $A$ độc lập với một biến cố có xác suất $\\frac{1}{2}$, xác suất để cả hai cùng xảy ra bằng bao nhiêu?",
              "answer": "Tích bằng $\\frac{1}{8}$.",
              "checks": [
                {
                  "expr": "Rational(1,4)*Rational(1,2)",
                  "expect": "Rational(1,8)"
                }
              ],
              "why": "Quy tắc nhân của hai biến cố độc lập là tích hai xác suất."
            },
            {
              "prompt": "Xác suất giao $\\frac{1}{10}$ và $P(B)=\\frac{1}{5}$. Nếu độc lập thì $P(A)$ bằng bao nhiêu?",
              "answer": "Xác suất $P(A)$ bằng $\\frac{1}{2}$.",
              "checks": [
                {
                  "expr": "Rational(1,10)/Rational(1,5)",
                  "expect": "Rational(1,2)"
                }
              ],
              "why": "Từ tích đã biết, chia cho xác suất khác $0$ để tìm thừa số còn lại."
            },
            {
              "prompt": "Hai xạ thủ bắn độc lập, xác suất trúng đích lần lượt là $0{,}8$ và $0{,}7$. Tính xác suất để có đúng một xạ thủ bắn trúng.",
              "answer": "Xác suất bằng $0{,}38$.",
              "checks": [
                {
                  "expr": "Rational(8,10)*Rational(3,10)+Rational(2,10)*Rational(7,10)",
                  "expect": "Rational(19,50)"
                }
              ],
              "why": "Có hai trường hợp xung khắc: người thứ nhất trúng và người thứ hai trượt, hoặc ngược lại, nên xác suất là $0{,}8\\cdot0{,}3+0{,}2\\cdot0{,}7=0{,}38$."
            },
            {
              "prompt": "Gieo một con xúc xắc cân đối. Gọi $A$ là biến cố số chấm chẵn và $B$ là biến cố số chấm lẻ. Một bạn tính $P(A\\cap B)=P(A)P(B)=\\frac12\\cdot\\frac12=\\frac14$. Giá trị đúng của $P(A\\cap B)$ là bao nhiêu?",
              "answer": "Xác suất bằng $0$.",
              "checks": [
                {
                  "expr": "Rational(0,6)",
                  "expect": "0"
                },
                {
                  "expr": "Rational(3,6)*Rational(3,6)",
                  "expect": "Rational(1,4)"
                }
              ],
              "why": "Một mặt không thể vừa chẵn vừa lẻ nên $A\\cap B$ là biến cố rỗng và $P(A\\cap B)=0$. Vì $0\\ne\\frac14=P(A)P(B)$ nên $A$ và $B$ không độc lập, không được dùng quy tắc nhân.",
              "ask": {
                "kind": "choice",
                "options": [
                  "$\\frac14$",
                  "$\\frac12$",
                  "$0$"
                ],
                "correct": 2
              }
            }
          ],
          "titleEn": "Independent events and the multiplication rule",
          "figure": undefined,
          "topicId": "probability",
          "whyTrue": undefined,
          "pitfalls": undefined,
          "dataNote": undefined,
          "widget": undefined
        }
      ],
      "titleEn": "Probability"
    }
  ]
};
