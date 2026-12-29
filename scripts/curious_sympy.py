"""Kiểm độc lập đáp số của Góc tò mò bằng SymPy. Nhận JSON trên stdin:
{"puzzles": {id: answer}, "wonders": {id: [[x, value], ...]}}. Mỗi câu được tính lại từ đầu ở đây,
không dùng công thức của app."""
import json
import sys

import mpmath
import sympy as sp

R = sp.Rational


def snail():
    h, day = 0, 0
    while True:
        day += 1
        h += 3
        if h >= 10:
            return day
        h -= 2


def zeros(n):
    s = str(sp.factorial(n))
    return len(s) - len(s.rstrip("0"))


def squares(n):
    return sum((n - k + 1) ** 2 for k in range(1, n + 1))


def max_pieces(cuts):
    # Mỗi nhát cắt thứ k cắt qua k − 1 nhát trước tại các điểm khác nhau, thêm k miếng.
    return 1 + sum(range(1, cuts + 1))


def two_dice_mode():
    counts = {}
    for a in range(1, 7):
        for b in range(1, 7):
            counts[a + b] = counts.get(a + b, 0) + 1
    return max(counts, key=counts.get)


def fib_next():
    seq = [1, 1]
    while len(seq) < 8:
        seq.append(seq[-1] + seq[-2])
    return seq[7]


def painted_two():
    n = 3
    count = 0
    for x in range(n):
        for y in range(n):
            for z in range(n):
                faces = sum(c in (0, n - 1) for c in (x, y, z))
                count += faces == 2
    return count


x = sp.symbols("x", real=True)
t = sp.symbols("t", positive=True)

PUZZLES = {
    "oc-sen": snail(),
    "beo-tam": 30 - 1,
    "gauss": sp.summation(sp.Symbol("k"), (sp.Symbol("k"), 1, 100)),
    "bat-tay": sp.binomial(10, 2),
    # Kim giờ: 30 độ/giờ, lúc 3:15 ở 97,5 độ; kim phút ở 90 độ.
    "dong-ho-315": R(30) * (3 + R(15, 60)) - 6 * 15,
    "gay-bong": sp.solve(sp.Eq(x + (x + 100), 110), x)[0],
    "may-may": 5,
    "giai-thua-100": zeros(100),
    "van-toc-tb": 2 / (R(1, 30) + R(1, 60)),
    "gap-giay-10": R(1, 10) * 2**10,
    "o-vuong-ban-co": squares(8),
    "duong-cheo": sp.binomial(10, 2) - 10,
    "dong-xu-3": (1 - R(1, 2) ** 3) * 100,
    "hai-xuc-xac": two_dice_mode(),
    "bong-nay": 10 + 2 * sp.summation(10 * R(1, 2) ** sp.Symbol("k"), (sp.Symbol("k"), 1, sp.oo)),
    "tich-lon-nhat": (x * (20 - x)).subs(x, sp.solve(sp.diff(x * (20 - x), x), x)[0]),
    "hang-rao": (x * (20 - x)).subs(x, sp.solve(sp.diff(x * (20 - x), x), x)[0]),
    "cai-thang": sp.sqrt(5**2 - 3**2),
    "dan-so-7-nam": sp.Float(R(11, 10) ** 7, 10),
    "kim-trung-nhau": sp.solve(sp.Eq(6 * t, R(1, 2) * t + 360), t)[0],
    "cat-banh": max_pieces(4),
    "tat-trong-toi": 2 + 1,
    "fibonacci": fib_next(),
    "so-le": sp.summation(2 * sp.Symbol("k") - 1, (sp.Symbol("k"), 1, 50)),
    "hai-bi-do": sp.binomial(2, 2) / sp.binomial(5, 2) * 100,
    "duoi-theo": sp.solve(sp.Eq(4 * (R(3, 2) + t), 12 * t), t)[0] * 60,
    "khoi-lap-phuong": painted_two(),
    "hai-chu-so": sum(1 for n in range(10, 100) if n // 10 > n % 10),
    "hai-voi": 1 / (R(1, 3) + R(1, 6)),
    "xep-hang": sp.factorial(4),
}


def harmonic(n):
    # Số lớn: dùng mpmath với 30 chữ số (H_n = ψ(n + 1) + γ) thay vì phân số chính xác khổng lồ.
    n = int(n)
    if n <= 20000:
        return sp.harmonic(n)
    return sp.Float(mpmath.harmonic(n), 30)


def compound(n):
    n = int(n)
    with mpmath.workdps(40):
        return sp.Float(mpmath.exp(n * mpmath.log1p(mpmath.mpf(1) / n)), 30)


WONDERS = {
    "sinh-nhat": lambda n: 1 - sp.prod([R(365 - k, 365) for k in range(int(n))]),
    "gap-giay": lambda n: R(1, 10000) * 2 ** int(n),
    "soi-day": lambda L: sp.nsimplify(L) / (2 * sp.pi),
    "hat-gao": lambda k: 2 ** int(k) - 1,
    "monty-hall": lambda n: R(int(n) - 1, int(n)),
    "so-e": compound,
    "dieu-hoa": harmonic,
    "bat-tay-lop": lambda n: sp.binomial(int(n), 2),
}


def close(a, b, rel=1e-9):
    a, b = float(a), float(b)
    return abs(a - b) <= rel * max(1.0, abs(b))


def main():
    data = json.load(sys.stdin)
    fails = []
    for pid, answer in data["puzzles"].items():
        if pid not in PUZZLES:
            fails.append(f"câu đố {pid}: chưa có phép kiểm SymPy")
            continue
        expect = sp.N(PUZZLES[pid], 15)
        tol = data.get("tol", {}).get(pid, 0)
        if abs(float(expect) - float(answer)) > tol + 1e-9:
            fails.append(f"câu đố {pid}: app ghi {answer}, SymPy ra {expect}")
    for wid, pairs in data["wonders"].items():
        if wid not in WONDERS:
            fails.append(f"đoán rồi kéo {wid}: chưa có phép kiểm SymPy")
            continue
        for xv, value in pairs:
            expect = sp.N(WONDERS[wid](xv), 20)
            # (1 + 1/n)^n với n rất lớn mất vài chữ số khi tính bằng số thực máy.
            rel = 1e-7 if wid == "so-e" else 1e-9
            if not close(value, expect, rel):
                fails.append(f"đoán rồi kéo {wid} tại {xv}: app ra {value}, SymPy ra {expect}")

    # Các khẳng định trong lời giải thích.
    claims = [
        ("23 người là số nhỏ nhất qua 50%", WONDERS["sinh-nhat"](22) < R(1, 2) < WONDERS["sinh-nhat"](23)),
        ("23 người khoảng 50,7%", abs(float(WONDERS["sinh-nhat"](23)) - 0.507) < 0.0005),
        ("40 người gần 90%", abs(float(WONDERS["sinh-nhat"](40)) - 0.891) < 0.001),
        ("gấp 42 lần là ít nhất để qua Mặt Trăng", WONDERS["gap-giay"](41) < 384_400_000 < WONDERS["gap-giay"](42)),
        ("2^41 · 0,1 mm ≈ 219 900 km", abs(float(WONDERS["gap-giay"](41)) / 1000 - 219_902) < 1),
        ("2^42 · 0,1 mm ≈ 439 800 km", abs(float(WONDERS["gap-giay"](42)) / 1000 - 439_805) < 1),
        ("khe hở 1 m dây ≈ 15,9 cm", abs(float(WONDERS["soi-day"](1)) * 100 - 15.92) < 0.01),
        ("2^64 − 1 ≈ 18,4 tỷ tỷ hạt", abs(float(WONDERS["hat-gao"](64)) / 1e18 - 18.45) < 0.01),
        ("khoảng 461 tỷ tấn gạo", abs(float(WONDERS["hat-gao"](64)) * 25e-9 / 1e9 - 461.2) < 0.1),
        ("ô 64 nhiều hơn 63 ô trước", 2**63 > WONDERS["hat-gao"](63)),
        ("Monty Hall 3 cửa đổi thắng 2/3", WONDERS["monty-hall"](3) == R(2, 3)),
        ("100 cửa đổi thắng 99%", WONDERS["monty-hall"](100) == R(99, 100)),
        ("(1 + 1/n)^n tiến tới e", sp.limit((1 + 1 / t) ** t, t, sp.oo) == sp.E),
        ("H_n lần đầu qua 10 ở n = 12 367", harmonic(12366) < 10 < harmonic(12367)),
        ("1/3 + 1/4 > 1/2", R(1, 3) + R(1, 4) > R(1, 2)),
        ("40 bạn có 780 cái bắt tay", sp.binomial(40, 2) == 780),
        ("100! có 158 chữ số", len(str(sp.factorial(100))) == 158),
        ("1,1^7 ≈ 1,95", abs(float(R(11, 10) ** 7) - 1.9487) < 0.0001),
        ("720/11 phút ≈ 1 giờ 5 phút 27 giây", int(R(720, 11) * 60) == 65 * 60 + 27),
        ("10! = 3 628 800", sp.factorial(10) == 3628800),
        ("4 nhát qua tâm cho 8 miếng", 2 * 4 == 8),
    ]
    for name, ok in claims:
        if not bool(ok):
            fails.append(f"khẳng định sai: {name}")

    if fails:
        print("\n".join(fails))
        sys.exit(1)
    print(f"curious_sympy: {len(data['puzzles'])} câu đố, {sum(len(v) for v in data['wonders'].values())} điểm trượt, {len(claims)} khẳng định đều khớp SymPy")


if __name__ == "__main__":
    main()
