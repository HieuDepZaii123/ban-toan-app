/**
 * Bài học về các thư viện Python cho toán: math, NumPy, SymPy, pandas, Matplotlib, SciPy.
 * Kết quả in ra của từng ví dụ nằm trong outputs.json. CI chạy lại mọi đoạn mã bằng Pyodide
 * (đúng môi trường trình duyệt dùng) và so từng ký tự: npm run test:pylibs.
 */
import type { PyLibId } from "./pyLibIndex.ts";

export type Pair = readonly [vi: string, en: string];
export type PyExample = {
  id: string;
  title: Pair;
  /** Giải thích ngắn: dòng nào làm gì, đọc kết quả thế nào. */
  note: Pair;
  code: string;
  /** Bài trong app có cùng nội dung toán. */
  lesson: { href: string; label: Pair };
};
export type PyDrill = {
  id: string;
  q: string; qEn: string;
  steps: string[]; stepsEn: string[];
  /** Một số hoặc phân số. Ô trả lời so sánh chính xác. */
  answer: string;
  /** Đoạn mã in đúng đáp số. CI chạy và so với answer. */
  check: string;
};
export type PyLibrary = {
  id: PyLibId;
  name: string;
  /** Gói Pyodide cần nạp. Rỗng nghĩa là chỉ dùng thư viện chuẩn. */
  packages: readonly string[];
  install: string;
  purpose: Pair;
  when: Pair;
  avoid: Pair;
  examples: PyExample[];
  drills: PyDrill[];
};

const code = (text: string) => text.replace(/^\n/, "").replace(/\s+$/, "");

export const pyLibraries: PyLibrary[] = [
  {
    id: "math",
    name: "math, fractions",
    packages: [],
    install: "# Có sẵn trong Python, không cần cài",
    purpose: [
      "Thư viện chuẩn của Python. math có căn, lượng giác, logarit, giai thừa, tổ hợp; fractions tính phân số chính xác, không làm tròn.",
      "Python's standard library. math has roots, trigonometry, logarithms, factorials and combinations; fractions does exact arithmetic with no rounding.",
    ],
    when: [
      "Tính với vài số lẻ, đếm tổ hợp, đổi độ sang radian, cần phân số đúng tuyệt đối.",
      "Working with a few numbers, counting combinations, converting degrees to radians, or when a fraction must be exact.",
    ],
    avoid: [
      "Tính trên cả bảng số (dùng NumPy) hoặc biến đổi biểu thức chứa x (dùng SymPy).",
      "Whole arrays of numbers (use NumPy) or expressions that contain x (use SymPy).",
    ],
    examples: [
      {
        id: "math-trig",
        title: ["Lượng giác và sai số số thực", "Trigonometry and floating-point error"],
        note: [
          "math.sin nhận góc theo radian nên phải đổi 30° bằng math.radians. Kết quả 0.49999999999999994 lệch 0,5 một chút vì $\\pi$ chỉ được lưu gần đúng. So sánh hai số thực bằng math.isclose, đừng dùng ==.",
          "math.sin takes radians, so 30° goes through math.radians first. The result 0.49999999999999994 is a hair below 0.5 because $\\pi$ is stored approximately. Compare floats with math.isclose, not ==.",
        ],
        code: code(String.raw`
import math

x = math.sin(math.radians(30))
print(x)
print(x == 0.5)
print(math.isclose(x, 0.5))
print(math.degrees(math.atan(1)))
print(math.hypot(3, 4))
`),
        lesson: { href: "/t/trig", label: ["Lượng giác", "Trigonometry"] },
      },
      {
        id: "math-combo",
        title: ["Giai thừa, chỉnh hợp và tổ hợp", "Factorials, permutations and combinations"],
        note: [
          "math.perm(n, k) $= A_n^k = \\dfrac{n!}{(n-k)!}$ và math.comb(n, k) $= C_n^k = \\dfrac{n!}{k!\\,(n-k)!}$. Kết quả là số nguyên chính xác dù rất lớn, như $30!$.",
          "math.perm(n, k) $= \\dfrac{n!}{(n-k)!}$ and math.comb(n, k) $= \\binom{n}{k} = \\dfrac{n!}{k!\\,(n-k)!}$. Results are exact integers, even huge ones such as $30!$.",
        ],
        code: code(String.raw`
import math

print(math.factorial(5))
print(math.perm(10, 3))
print(math.comb(10, 3))
print(math.comb(10, 3) * math.factorial(3) == math.perm(10, 3))
print(math.factorial(30))
`),
        lesson: { href: "/t/combo", label: ["Tổ hợp và xác suất", "Combinatorics"] },
      },
      {
        id: "math-fraction",
        title: ["Phân số chính xác với fractions", "Exact fractions with fractions"],
        note: [
          "Cộng 0.1 mười lần không ra đúng 1 vì 0,1 không viết gọn được trong hệ nhị phân. Fraction giữ tử và mẫu là số nguyên nên $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$ đúng tuyệt đối.",
          "Adding 0.1 ten times does not give exactly 1 because 0.1 has no finite binary form. Fraction keeps an integer numerator and denominator, so $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$ exactly.",
        ],
        code: code(String.raw`
from fractions import Fraction

print(sum([0.1] * 10))
print(sum([Fraction(1, 10)] * 10))
print(Fraction(1, 3) + Fraction(1, 6))
q = Fraction(3, 4) ** 2 - Fraction(1, 8)
print(q, float(q))
`),
        lesson: { href: "/khoa-hoc/python?bai=precision", label: ["Sai số khi tính số thực", "Floating-point error"] },
      },
    ],
    drills: [
      {
        id: "math-drill-comb",
        q: "Một lớp có 12 bạn. Có bao nhiêu cách chọn 4 bạn đi trực nhật? Viết lệnh math tương ứng rồi nhập kết quả.",
        qEn: "A class has 12 students. In how many ways can 4 be chosen for cleaning duty? Write the math call and enter its result.",
        steps: ["Chọn không xếp thứ tự nên là tổ hợp: math.comb(12, 4).", "$C_{12}^4 = \\dfrac{12 \\cdot 11 \\cdot 10 \\cdot 9}{4!} = \\dfrac{11880}{24} = 495$."],
        stepsEn: ["The order does not matter, so it is a combination: math.comb(12, 4).", "$\\binom{12}{4} = \\dfrac{12 \\cdot 11 \\cdot 10 \\cdot 9}{4!} = \\dfrac{11880}{24} = 495$."],
        answer: "495",
        check: "import math\nprint(math.comb(12, 4))",
      },
      {
        id: "math-drill-fraction",
        q: "Fraction(2, 3) - Fraction(1, 4) + Fraction(1, 12) in ra phân số tối giản nào?",
        qEn: "Which reduced fraction does Fraction(2, 3) - Fraction(1, 4) + Fraction(1, 12) print?",
        steps: ["Quy đồng mẫu 12: $\\frac{8}{12} - \\frac{3}{12} + \\frac{1}{12}$.", "$= \\frac{6}{12} = \\frac{1}{2}$. Fraction tự rút gọn."],
        stepsEn: ["Use the common denominator 12: $\\frac{8}{12} - \\frac{3}{12} + \\frac{1}{12}$.", "$= \\frac{6}{12} = \\frac{1}{2}$. Fraction reduces it automatically."],
        answer: "1/2",
        check: "from fractions import Fraction\nprint(Fraction(2, 3) - Fraction(1, 4) + Fraction(1, 12))",
      },
    ],
  },
  {
    id: "numpy",
    name: "NumPy",
    packages: ["numpy"],
    install: "pip install numpy",
    purpose: [
      "Mảng số và đại số tuyến tính. Một phép tính áp lên cả mảng cùng lúc, nhanh hơn vòng lặp for rất nhiều.",
      "Arrays and linear algebra. One operation acts on a whole array at once, far faster than a for loop.",
    ],
    when: [
      "Tính trên nhiều số cùng lúc, nhân ma trận, giải hệ phương trình tuyến tính, mô phỏng ngẫu nhiên.",
      "Many numbers at once, matrix products, linear systems, random simulation.",
    ],
    avoid: [
      "Cần kết quả chính xác dạng phân số hay căn thức: NumPy luôn tính gần đúng bằng số thực.",
      "Exact fractions or surds: NumPy always works with approximate floats.",
    ],
    examples: [
      {
        id: "numpy-vector",
        title: ["Tính trên cả mảng", "Operations on a whole array"],
        note: [
          "np.arange(1, 11) là mảng 1, 2, …, 10. Phép ** 2 bình phương từng phần tử, .sum() cộng lại: $1^2 + 2^2 + \\dots + 10^2 = 385$, đúng với công thức $\\frac{n(n+1)(2n+1)}{6}$. np.dot tính tích vô hướng.",
          "np.arange(1, 11) is the array 1, 2, …, 10. ** 2 squares each entry and .sum() adds them: $1^2 + 2^2 + \\dots + 10^2 = 385$, matching $\\frac{n(n+1)(2n+1)}{6}$. np.dot gives the dot product.",
        ],
        code: code(String.raw`
import numpy as np

n = np.arange(1, 11)
print(n)
print(n ** 2)
print((n ** 2).sum(), 10 * 11 * 21 // 6)
u = np.array([1, 2, 3])
v = np.array([4, -5, 6])
print(np.dot(u, v))
`),
        lesson: { href: "/khoa-hoc/python?bai=sum", label: ["Vòng lặp và tổng", "Loops and sums"] },
      },
      {
        id: "numpy-solve",
        title: ["Giải hệ phương trình tuyến tính", "Solving a linear system"],
        note: [
          "Hệ $2x + y = 5$, $x + 3y = 10$ viết thành $AX = B$. np.linalg.solve trả về $x = 1$, $y = 3$. np.linalg.det cho định thức $2 \\cdot 3 - 1 \\cdot 1 = 5$; số 5.000000000000001 là sai số làm tròn.",
          "The system $2x + y = 5$, $x + 3y = 10$ becomes $AX = B$. np.linalg.solve returns $x = 1$, $y = 3$. np.linalg.det gives the determinant $2 \\cdot 3 - 1 \\cdot 1 = 5$; 5.000000000000001 is rounding error.",
        ],
        code: code(String.raw`
import numpy as np

A = np.array([[2, 1], [1, 3]])
B = np.array([5, 10])
X = np.linalg.solve(A, B)
print(X)
print(np.linalg.det(A))
print(np.allclose(A @ X, B))
`),
        lesson: { href: "/t/linear-algebra", label: ["Đại số tuyến tính", "Linear algebra"] },
      },
      {
        id: "numpy-rotate",
        title: ["Ma trận quay", "Rotation matrix"],
        note: [
          "Quay một góc $\\theta$ quanh gốc tọa độ là nhân với ma trận $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$. Quay $(1, 0)$ một góc 90° được $(0, 1)$. np.round bỏ phần sai số rất nhỏ cỡ $10^{-17}$.",
          "Rotating by $\\theta$ about the origin multiplies by $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$. Turning $(1, 0)$ by 90° gives $(0, 1)$. np.round removes the tiny error near $10^{-17}$.",
        ],
        code: code(String.raw`
import numpy as np

t = np.radians(90)
R = np.array([[np.cos(t), -np.sin(t)],
              [np.sin(t),  np.cos(t)]])
p = np.array([1, 0])
print(np.round(R @ p, 6))
print(np.round(R @ R @ p, 6))
print(np.round(np.linalg.det(R), 6))
`),
        lesson: { href: "/khoa-hoc/python?bai=rotation", label: ["Ma trận và phép quay", "Rotation matrices"] },
      },
      {
        id: "numpy-dice",
        title: ["Mô phỏng 100 000 lần gieo hai xúc xắc", "Simulating 100,000 rolls of two dice"],
        note: [
          "default_rng(2026) là bộ sinh số ngẫu nhiên có hạt giống cố định nên lần nào chạy cũng ra cùng kết quả. Tần suất tổng bằng 7 gần với xác suất lý thuyết $\\frac{6}{36} = \\frac{1}{6} \\approx 0{,}1667$.",
          "default_rng(2026) is a random generator with a fixed seed, so every run gives the same numbers. The frequency of a total of 7 is close to the theoretical $\\frac{6}{36} = \\frac{1}{6} \\approx 0.1667$.",
        ],
        code: code(String.raw`
import numpy as np

rng = np.random.default_rng(2026)
rolls = rng.integers(1, 7, size=(100_000, 2))
total = rolls.sum(axis=1)
print(rolls[:3])
print(round((total == 7).mean(), 4))
print(round(1 / 6, 4))
`),
        lesson: { href: "/khoa-hoc/python?bai=dice", label: ["Xác suất có điều kiện", "Conditional probability"] },
      },
    ],
    drills: [
      {
        id: "numpy-drill-dot",
        q: "np.dot(np.array([2, -1, 3]), np.array([4, 5, -2])) in ra số nào?",
        qEn: "What does np.dot(np.array([2, -1, 3]), np.array([4, 5, -2])) print?",
        steps: ["Tích vô hướng là tổng các tích từng cặp: $2 \\cdot 4 + (-1) \\cdot 5 + 3 \\cdot (-2)$.", "$= 8 - 5 - 6 = -3$."],
        stepsEn: ["The dot product adds the pairwise products: $2 \\cdot 4 + (-1) \\cdot 5 + 3 \\cdot (-2)$.", "$= 8 - 5 - 6 = -3$."],
        answer: "-3",
        check: "import numpy as np\nprint(np.dot(np.array([2, -1, 3]), np.array([4, 5, -2])))",
      },
      {
        id: "numpy-drill-solve",
        q: "Dùng np.linalg.solve giải hệ $x + y = 7$, $2x - y = 2$. Nhập giá trị của $x$.",
        qEn: "Use np.linalg.solve on $x + y = 7$, $2x - y = 2$. Enter the value of $x$.",
        steps: ["A = [[1, 1], [2, -1]], B = [7, 2].", "Cộng hai phương trình: $3x = 9$ nên $x = 3$, $y = 4$."],
        stepsEn: ["A = [[1, 1], [2, -1]], B = [7, 2].", "Adding the equations gives $3x = 9$, so $x = 3$ and $y = 4$."],
        answer: "3",
        check: "import numpy as np\nx, y = np.linalg.solve([[1, 1], [2, -1]], [7, 2])\nprint(round(x, 9))",
      },
    ],
  },
  {
    id: "sympy",
    name: "SymPy",
    packages: ["sympy"],
    install: "pip install sympy",
    purpose: [
      "Tính toán ký hiệu: biến đổi, rút gọn, đạo hàm, nguyên hàm, giới hạn, giải phương trình với kết quả chính xác như $\\sqrt{2}$ hay $\\frac{\\pi}{4}$.",
      "Symbolic maths: expanding, simplifying, derivatives, integrals, limits and equations, with exact answers such as $\\sqrt{2}$ or $\\frac{\\pi}{4}$.",
    ],
    when: [
      "Kiểm tra lời giải bài tập đại số và giải tích, tìm đáp số dạng chính xác, xem các bước biến đổi.",
      "Checking algebra and calculus homework, finding exact answers, exploring a transformation step by step.",
    ],
    avoid: [
      "Tính trên hàng triệu số: SymPy chậm hơn NumPy nhiều. Đổi biểu thức thành hàm số bằng lambdify khi cần tính nhanh.",
      "Millions of numbers: SymPy is much slower than NumPy. Turn an expression into a fast function with lambdify.",
    ],
    examples: [
      {
        id: "sympy-calculus",
        title: ["Đạo hàm, nguyên hàm và tích phân", "Derivatives, antiderivatives and integrals"],
        note: [
          "symbols('x') khai báo $x$ là ký hiệu. $(x^3 - 3x)' = 3x^2 - 3$, bằng 0 tại $x = \\pm 1$: đó là hai điểm cực trị. integrate không ghi hằng số $C$. $\\int_0^3 x^2\\,dx = 9$.",
          "symbols('x') declares $x$ as a symbol. $(x^3 - 3x)' = 3x^2 - 3$, which vanishes at $x = \\pm 1$: the two turning points. integrate omits the constant $C$. $\\int_0^3 x^2\\,dx = 9$.",
        ],
        code: code(String.raw`
from sympy import symbols, diff, integrate, solve, sin

x = symbols("x")
f = x**3 - 3*x
print(diff(f, x))
print(solve(diff(f, x), x))
print(integrate(x**2, x))
print(integrate(x**2, (x, 0, 3)))
print(diff(sin(x)**2, x))
`),
        lesson: { href: "/t/derivative", label: ["Đạo hàm", "Derivatives"] },
      },
      {
        id: "sympy-solve",
        title: ["Giải phương trình, kể cả nghiệm vô tỉ", "Solving equations, irrational roots included"],
        note: [
          "solve trả về mọi nghiệm ở dạng chính xác: $x^2 - 2x - 1 = 0$ có $x = 1 \\pm \\sqrt{2}$, SymPy viết sqrt(2). factor phân tích đa thức thành nhân tử. N(…) đổi ra số thập phân khi cần.",
          "solve gives every root exactly: $x^2 - 2x - 1 = 0$ has $x = 1 \\pm \\sqrt{2}$, written sqrt(2). factor splits a polynomial into factors. N(…) converts to a decimal when you need one.",
        ],
        code: code(String.raw`
from sympy import symbols, solve, factor, expand, N

x = symbols("x")
print(solve(x**2 - 5*x + 6, x))
roots = solve(x**2 - 2*x - 1, x)
print(roots)
print([N(r, 6) for r in roots])
print(factor(x**3 - 1))
print(expand((x + 2)**3))
`),
        lesson: { href: "/t/quadratic", label: ["Phương trình bậc hai", "Quadratic equations"] },
      },
      {
        id: "sympy-limit",
        title: ["Giới hạn và khai triển Taylor", "Limits and Taylor series"],
        note: [
          "$\\lim\\limits_{x \\to 0} \\frac{\\sin x}{x} = 1$ và $\\lim\\limits_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$, SymPy viết số $e$ là E. Ký hiệu oo là vô cực. series viết $e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + O(x^4)$, phần $O(x^4)$ là các số hạng bậc cao bị bỏ.",
          "$\\lim\\limits_{x \\to 0} \\frac{\\sin x}{x} = 1$ and $\\lim\\limits_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$, which SymPy prints as E. oo means infinity. series writes $e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + O(x^4)$, where $O(x^4)$ collects the dropped higher terms.",
        ],
        code: code(String.raw`
from sympy import symbols, limit, series, sin, exp, oo, simplify, cos

x = symbols("x")
print(limit(sin(x) / x, x, 0))
print(limit((1 + 1/x)**x, x, oo))
print(limit((x**2 - 4) / (x - 2), x, 2))
print(series(exp(x), x, 0, 4))
print(simplify(sin(x)**2 + cos(x)**2))
`),
        lesson: { href: "/t/limit", label: ["Giới hạn", "Limits"] },
      },
    ],
    drills: [
      {
        id: "sympy-drill-integral",
        q: "integrate(2*x + 1, (x, 1, 3)) in ra số nào?",
        qEn: "What does integrate(2*x + 1, (x, 1, 3)) print?",
        steps: ["Một nguyên hàm của $2x + 1$ là $x^2 + x$.", "$(9 + 3) - (1 + 1) = 10$."],
        stepsEn: ["An antiderivative of $2x + 1$ is $x^2 + x$.", "$(9 + 3) - (1 + 1) = 10$."],
        answer: "10",
        check: "from sympy import symbols, integrate\nx = symbols('x')\nprint(integrate(2*x + 1, (x, 1, 3)))",
      },
      {
        id: "sympy-drill-derivative",
        q: "Với f = x**4 - 2*x, lệnh diff(f, x).subs(x, 2) in ra số nào?",
        qEn: "For f = x**4 - 2*x, what does diff(f, x).subs(x, 2) print?",
        steps: ["$f'(x) = 4x^3 - 2$.", "$f'(2) = 4 \\cdot 8 - 2 = 30$."],
        stepsEn: ["$f'(x) = 4x^3 - 2$.", "$f'(2) = 4 \\cdot 8 - 2 = 30$."],
        answer: "30",
        check: "from sympy import symbols, diff\nx = symbols('x')\nprint(diff(x**4 - 2*x, x).subs(x, 2))",
      },
      {
        id: "sympy-drill-limit",
        q: "limit((x**2 - 9) / (x - 3), x, 3) in ra số nào?",
        qEn: "What does limit((x**2 - 9) / (x - 3), x, 3) print?",
        steps: ["$\\frac{x^2 - 9}{x - 3} = x + 3$ khi $x \\ne 3$.", "Cho $x \\to 3$ được $6$."],
        stepsEn: ["$\\frac{x^2 - 9}{x - 3} = x + 3$ for $x \\ne 3$.", "Letting $x \\to 3$ gives $6$."],
        answer: "6",
        check: "from sympy import symbols, limit\nx = symbols('x')\nprint(limit((x**2 - 9) / (x - 3), x, 3))",
      },
    ],
  },
  {
    id: "pandas",
    name: "pandas",
    packages: ["pandas"],
    install: "pip install pandas",
    purpose: [
      "Bảng dữ liệu có tên cột, giống một trang tính. Lọc, sắp xếp, nhóm và tính thống kê chỉ bằng vài lệnh.",
      "Tables with named columns, like a spreadsheet. Filter, sort, group and summarise in a few lines.",
    ],
    when: [
      "Xử lý bảng điểm, số liệu khảo sát, tệp CSV; tính trung bình, trung vị, độ lệch chuẩn theo nhóm.",
      "Mark sheets, survey data, CSV files; means, medians and standard deviations by group.",
    ],
    avoid: [
      "Phép tính thuần số trên ma trận (NumPy gọn hơn) hoặc bảng quá lớn so với bộ nhớ máy.",
      "Pure matrix arithmetic (NumPy is leaner) or tables larger than the computer's memory.",
    ],
    examples: [
      {
        id: "pandas-table",
        title: ["Bảng điểm và số liệu thống kê", "A mark sheet and its statistics"],
        note: [
          "DataFrame dựng bảng từ các cột. mean, median cho trung bình và trung vị. std() mặc định chia cho $n - 1$ (độ lệch chuẩn mẫu); muốn chia cho $n$ như trong sách giáo khoa thì viết std(ddof=0).",
          "DataFrame builds a table from columns. mean and median give the average and the median. std() divides by $n - 1$ by default (sample deviation); write std(ddof=0) to divide by $n$ as many textbooks do.",
        ],
        code: code(String.raw`
import pandas as pd

df = pd.DataFrame({
    "ten": ["An", "Binh", "Chi", "Dung", "Giang", "Hoa"],
    "lop": ["10A", "10A", "10A", "10B", "10B", "10B"],
    "toan": [8.5, 6.0, 9.0, 7.5, 5.5, 8.0],
})
print(df)
print(df["toan"].mean(), df["toan"].median())
print(round(df["toan"].std(ddof=0), 4))
`),
        lesson: { href: "/t/thong-ke", label: ["Thống kê", "Statistics"] },
      },
      {
        id: "pandas-group",
        title: ["Lọc, sắp xếp và nhóm", "Filter, sort and group"],
        note: [
          "df[df[\"toan\"] >= 8] giữ những dòng thỏa điều kiện. sort_values sắp xếp, ascending=False là giảm dần. groupby(\"lop\") tách bảng theo lớp rồi tính trung bình từng nhóm.",
          "df[df[\"toan\"] >= 8] keeps the rows that pass the test. sort_values sorts; ascending=False means largest first. groupby(\"lop\") splits by class and averages each group.",
        ],
        code: code(String.raw`
import pandas as pd

df = pd.DataFrame({
    "ten": ["An", "Binh", "Chi", "Dung", "Giang", "Hoa"],
    "lop": ["10A", "10A", "10A", "10B", "10B", "10B"],
    "toan": [8.5, 6.0, 9.0, 7.5, 5.5, 8.0],
})
gioi = df[df["toan"] >= 8].sort_values("toan", ascending=False)
print(gioi)
print(len(gioi))
print(df.groupby("lop")["toan"].mean())
`),
        lesson: { href: "/khoa-hoc/du-lieu", label: ["Phân tích dữ liệu", "Data analysis"] },
      },
      {
        id: "pandas-corr",
        title: ["Tương quan giữa giờ tự học và điểm", "Correlating study hours with marks"],
        note: [
          "corr() tính hệ số tương quan Pearson $r$. $r$ gần 1 nghĩa là hai cột cùng tăng gần như theo một đường thẳng. Tương quan cao chưa chứng minh được giờ học là nguyên nhân làm điểm tăng.",
          "corr() computes Pearson's $r$. An $r$ close to 1 means the two columns rise together almost along a line. A strong correlation alone does not prove that the hours cause the higher marks.",
        ],
        code: code(String.raw`
import pandas as pd

df = pd.DataFrame({
    "gio": [1, 2, 3, 4, 5, 6],
    "diem": [5.0, 5.5, 6.5, 7.0, 8.0, 8.5],
})
r = df["gio"].corr(df["diem"])
print(round(r, 4))
print(df.describe().loc[["mean", "min", "max"]])
`),
        lesson: { href: "/khoa-hoc/thong-ke", label: ["Thống kê ứng dụng", "Applied statistics"] },
      },
    ],
    drills: [
      {
        id: "pandas-drill-median",
        q: "Với cột toan = [8.5, 6.0, 9.0, 7.5, 5.5, 8.0], lệnh df[\"toan\"].median() in ra số nào?",
        qEn: "With toan = [8.5, 6.0, 9.0, 7.5, 5.5, 8.0], what does df[\"toan\"].median() print?",
        steps: ["Sắp xếp: 5,5; 6,0; 7,5; 8,0; 8,5; 9,0.", "Có 6 số nên trung vị là trung bình hai số giữa: $\\frac{7{,}5 + 8{,}0}{2} = 7{,}75$."],
        stepsEn: ["Sorted: 5.5, 6.0, 7.5, 8.0, 8.5, 9.0.", "There are six values, so the median averages the middle two: $\\frac{7.5 + 8.0}{2} = 7.75$."],
        answer: "7.75",
        check: "import pandas as pd\nprint(pd.Series([8.5, 6.0, 9.0, 7.5, 5.5, 8.0]).median())",
      },
      {
        id: "pandas-drill-count",
        q: "Với cùng cột toan, len(df[df[\"toan\"] < 7]) in ra số nào?",
        qEn: "With the same toan column, what does len(df[df[\"toan\"] < 7]) print?",
        steps: ["Các điểm nhỏ hơn 7 là 6,0 và 5,5.", "Có 2 dòng."],
        stepsEn: ["The marks below 7 are 6.0 and 5.5.", "That is 2 rows."],
        answer: "2",
        check: "import pandas as pd\ns = pd.Series([8.5, 6.0, 9.0, 7.5, 5.5, 8.0])\nprint(len(s[s < 7]))",
      },
    ],
  },
  {
    id: "matplotlib",
    name: "Matplotlib",
    packages: ["matplotlib"],
    install: "pip install matplotlib",
    purpose: [
      "Vẽ đồ thị hàm số, biểu đồ cột, biểu đồ tần số và hình học từ dữ liệu số.",
      "Plots of functions, bar charts, histograms and figures drawn from numbers.",
    ],
    when: [
      "Muốn nhìn hình dạng đồ thị, kiểm tra nghiệm hay cực trị bằng mắt, trình bày số liệu.",
      "Seeing the shape of a graph, checking roots or turning points by eye, presenting data.",
    ],
    avoid: [
      "Đồ thị cần kéo thả trực tiếp trên trang: các trang mô phỏng của Bàn Toán làm việc đó tốt hơn.",
      "Graphs you want to drag around on the page: Bàn Toán's simulations do that better.",
    ],
    examples: [
      {
        id: "mpl-parabola",
        title: ["Vẽ parabol và đánh dấu đỉnh", "Plotting a parabola and its vertex"],
        note: [
          "np.linspace(-1, 5, 200) tạo 200 điểm cách đều để đường cong trông mượt. Đỉnh của $y = x^2 - 4x + 3$ ở $x = -\\frac{b}{2a} = 2$, $y = -1$; hai nghiệm là 1 và 3. Trên máy tính, plt.show() mở cửa sổ hình. Trong app, hình hiện bên dưới mã.",
          "np.linspace(-1, 5, 200) makes 200 evenly spaced points so the curve looks smooth. The vertex of $y = x^2 - 4x + 3$ is at $x = -\\frac{b}{2a} = 2$, $y = -1$; the roots are 1 and 3. On a computer plt.show() opens a window. In the app the figure appears below the code.",
        ],
        code: code(String.raw`
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-1, 5, 200)
y = x**2 - 4*x + 3
xv = -(-4) / (2 * 1)
yv = xv**2 - 4*xv + 3
print(xv, yv)

plt.figure(figsize=(5, 3.2))
plt.plot(x, y, label="y = x² − 4x + 3")
plt.scatter([xv, 1, 3], [yv, 0, 0], color="crimson", zorder=3)
plt.axhline(0, color="gray", linewidth=0.8)
plt.grid(alpha=0.3)
plt.legend()
plt.show()
`),
        lesson: { href: "/t/quadratic", label: ["Hàm số bậc hai", "Quadratic functions"] },
      },
      {
        id: "mpl-trig",
        title: ["Đồ thị sin và cos trên cùng một hình", "Sine and cosine on one figure"],
        note: [
          "Hai lệnh plt.plot vẽ hai đường trên cùng trục. Đồ thị cos là đồ thị sin dịch trái $\\frac{\\pi}{2}$ vì $\\cos x = \\sin\\left(x + \\frac{\\pi}{2}\\right)$. Dòng print kiểm tra đẳng thức đó tại 200 điểm.",
          "Two plt.plot calls draw two curves on the same axes. The cosine curve is the sine curve shifted left by $\\frac{\\pi}{2}$ because $\\cos x = \\sin\\left(x + \\frac{\\pi}{2}\\right)$. The print line checks that identity at 200 points.",
        ],
        code: code(String.raw`
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 2 * np.pi, 200)
print(np.allclose(np.cos(x), np.sin(x + np.pi / 2)))

plt.figure(figsize=(5, 3.2))
plt.plot(x, np.sin(x), label="sin x")
plt.plot(x, np.cos(x), label="cos x", linestyle="--")
plt.xticks([0, np.pi / 2, np.pi, 3 * np.pi / 2, 2 * np.pi],
           ["0", "π/2", "π", "3π/2", "2π"])
plt.grid(alpha=0.3)
plt.legend()
plt.show()
`),
        lesson: { href: "/t/trig", label: ["Hàm số lượng giác", "Trigonometric functions"] },
      },
      {
        id: "mpl-hist",
        title: ["Biểu đồ tần số tổng hai xúc xắc", "Histogram of two-dice totals"],
        note: [
          "bins=np.arange(1.5, 13.5) đặt mỗi cột quanh một tổng từ 2 đến 12, tức 11 cột. density=True chia cho số lần gieo nên chiều cao là tần suất. Hình tam giác đỉnh ở 7 giống bảng xác suất lý thuyết.",
          "bins=np.arange(1.5, 13.5) centres one bar on each total from 2 to 12, so there are 11 bars. density=True divides by the number of rolls, so heights are frequencies. The triangle peaking at 7 matches the theoretical table.",
        ],
        code: code(String.raw`
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(7)
total = rng.integers(1, 7, size=(20_000, 2)).sum(axis=1)
heights, edges = np.histogram(total, bins=np.arange(1.5, 13.5), density=True)
print(len(heights), round(heights.sum(), 6))

plt.figure(figsize=(5, 3.2))
plt.hist(total, bins=np.arange(1.5, 13.5), density=True, rwidth=0.85)
plt.xticks(range(2, 13))
plt.xlabel("tổng")
plt.show()
`),
        lesson: { href: "/t/probability", label: ["Xác suất", "Probability"] },
      },
    ],
    drills: [
      {
        id: "mpl-drill-linspace",
        q: "np.linspace(0, 2, 11) tạo 11 điểm cách đều. Khoảng cách giữa hai điểm liền nhau là bao nhiêu?",
        qEn: "np.linspace(0, 2, 11) makes 11 evenly spaced points. What is the gap between neighbours?",
        steps: ["11 điểm chia đoạn $[0, 2]$ thành 10 khoảng bằng nhau.", "Mỗi khoảng dài $\\frac{2}{10} = \\frac{1}{5}$."],
        stepsEn: ["11 points cut $[0, 2]$ into 10 equal gaps.", "Each gap is $\\frac{2}{10} = \\frac{1}{5}$."],
        answer: "1/5",
        check: "import numpy as np\nfrom fractions import Fraction\nx = np.linspace(0, 2, 11)\nprint(Fraction(float(x[1] - x[0])).limit_denominator(1000))",
      },
      {
        id: "mpl-drill-vertex",
        q: "Vẽ $y = -x^2 + 6x - 5$ bằng Matplotlib. Đồ thị cao nhất tại điểm có tung độ bao nhiêu?",
        qEn: "Plot $y = -x^2 + 6x - 5$ with Matplotlib. What is the greatest $y$ on the graph?",
        steps: ["Hệ số $a = -1 < 0$ nên parabol quay xuống, đỉnh là điểm cao nhất.", "$x = -\\frac{6}{2 \\cdot (-1)} = 3$, $y = -9 + 18 - 5 = 4$."],
        stepsEn: ["$a = -1 < 0$, so the parabola opens downward and its vertex is the highest point.", "$x = -\\frac{6}{2 \\cdot (-1)} = 3$, $y = -9 + 18 - 5 = 4$."],
        answer: "4",
        check: "import numpy as np\nx = np.linspace(0, 6, 601)\nprint(round(float((-x**2 + 6*x - 5).max()), 9))",
      },
    ],
  },
  {
    id: "scipy",
    name: "SciPy",
    packages: ["scipy"],
    install: "pip install scipy",
    purpose: [
      "Phương pháp số dựng trên NumPy: tích phân số, tìm nghiệm, tìm cực trị, phân phối xác suất.",
      "Numerical methods built on NumPy: numerical integration, root finding, optimisation, probability distributions.",
    ],
    when: [
      "Bài toán không có công thức nghiệm gọn, cần xác suất của phân phối nhị thức hay chuẩn, cần tối ưu.",
      "Problems with no tidy formula, binomial or normal probabilities, optimisation.",
    ],
    avoid: [
      "Cần đáp số chính xác: SciPy trả về số gần đúng kèm sai số. Khi đó dùng SymPy.",
      "Exact answers: SciPy returns approximations with an error estimate. Use SymPy instead.",
    ],
    examples: [
      {
        id: "scipy-quad",
        title: ["Tích phân số", "Numerical integration"],
        note: [
          "quad trả về hai số: giá trị tích phân và ước lượng sai số. $\\int_0^\\pi \\sin x\\,dx = 2$. Hàm $e^{-x^2}$ không có nguyên hàm sơ cấp nhưng quad vẫn tính được $\\int_{-\\infty}^{\\infty} e^{-x^2}dx = \\sqrt{\\pi}$.",
          "quad returns two numbers: the integral and an error estimate. $\\int_0^\\pi \\sin x\\,dx = 2$. $e^{-x^2}$ has no elementary antiderivative, yet quad still finds $\\int_{-\\infty}^{\\infty} e^{-x^2}dx = \\sqrt{\\pi}$.",
        ],
        code: code(String.raw`
import numpy as np
from scipy import integrate

value, error = integrate.quad(np.sin, 0, np.pi)
print(round(value, 10), error < 1e-10)
g, _ = integrate.quad(lambda x: np.exp(-x**2), -np.inf, np.inf)
print(round(g, 10), round(np.sqrt(np.pi), 10))
`),
        lesson: { href: "/khoa-hoc/python?bai=integral", label: ["Tích phân số", "Numerical integration"] },
      },
      {
        id: "scipy-root",
        title: ["Tìm nghiệm và cực tiểu", "Roots and minima"],
        note: [
          "brentq tìm nghiệm trong đoạn mà hàm đổi dấu, giống phương pháp chia đôi nhưng nhanh hơn: nghiệm dương của $x^2 = 2$ là $\\sqrt{2}$. minimize_scalar tìm điểm thấp nhất của $x^2 - 4x + 3$, tại $x = 2$.",
          "brentq finds a root in an interval where the function changes sign, like bisection but faster: the positive root of $x^2 = 2$ is $\\sqrt{2}$. minimize_scalar finds the lowest point of $x^2 - 4x + 3$, at $x = 2$.",
        ],
        code: code(String.raw`
from scipy import optimize

r = optimize.brentq(lambda x: x**2 - 2, 1, 2)
print(round(r, 12), round(2 ** 0.5, 12))
best = optimize.minimize_scalar(lambda x: x**2 - 4*x + 3)
print(round(best.x, 6), round(best.fun, 6))
`),
        lesson: { href: "/khoa-hoc/python?bai=bisect", label: ["Chia đôi tìm nghiệm", "Bisection method"] },
      },
      {
        id: "scipy-stats",
        title: ["Phân phối nhị thức và chuẩn", "Binomial and normal distributions"],
        note: [
          "binom.pmf(3, 10, 0.5) là $P(X = 3) = C_{10}^3 \\cdot 0{,}5^{10} = \\frac{120}{1024}$ khi tung 10 đồng xu. norm.cdf(1.96) ≈ 0,975 nên khoảng $\\pm 1{,}96$ quanh trung bình chứa khoảng 95% phân phối chuẩn.",
          "binom.pmf(3, 10, 0.5) is $P(X = 3) = \\binom{10}{3} \\cdot 0.5^{10} = \\frac{120}{1024}$ for 10 coin tosses. norm.cdf(1.96) ≈ 0.975, so $\\pm 1.96$ around the mean holds about 95% of a normal distribution.",
        ],
        code: code(String.raw`
from scipy import stats

print(round(stats.binom.pmf(3, 10, 0.5), 10), 120 / 1024)
print(round(stats.binom.cdf(3, 10, 0.5), 6))
print(round(stats.norm.cdf(1.96), 4))
print(round(stats.norm.cdf(1.96) - stats.norm.cdf(-1.96), 4))
`),
        lesson: { href: "/t/probability", label: ["Xác suất", "Probability"] },
      },
    ],
    drills: [
      {
        id: "scipy-drill-binom",
        q: "stats.binom.pmf(2, 4, 0.5) bằng bao nhiêu? Nhập dạng phân số hoặc số thập phân.",
        qEn: "What is stats.binom.pmf(2, 4, 0.5)? Enter a fraction or a decimal.",
        steps: ["$P(X = 2) = C_4^2 \\cdot 0{,}5^2 \\cdot 0{,}5^2$.", "$= 6 \\cdot \\frac{1}{16} = \\frac{3}{8} = 0{,}375$."],
        stepsEn: ["$P(X = 2) = \\binom{4}{2} \\cdot 0.5^2 \\cdot 0.5^2$.", "$= 6 \\cdot \\frac{1}{16} = \\frac{3}{8} = 0.375$."],
        answer: "3/8",
        check: "from scipy import stats\nfrom fractions import Fraction\nprint(Fraction(round(float(stats.binom.pmf(2, 4, 0.5)), 12)).limit_denominator(1000))",
      },
      {
        id: "scipy-drill-quad",
        q: "integrate.quad(lambda x: 3*x**2, 0, 2) cho giá trị tích phân gần bằng số nguyên nào?",
        qEn: "integrate.quad(lambda x: 3*x**2, 0, 2) gives an integral close to which whole number?",
        steps: ["Nguyên hàm của $3x^2$ là $x^3$.", "$2^3 - 0^3 = 8$."],
        stepsEn: ["An antiderivative of $3x^2$ is $x^3$.", "$2^3 - 0^3 = 8$."],
        answer: "8",
        check: "from scipy import integrate\nprint(round(integrate.quad(lambda x: 3*x**2, 0, 2)[0]))",
      },
    ],
  },
];
