"""Kiểm độc lập Xưởng sáng tạo. Nhận JSON trên stdin:
{"games": [{id, digits, targets, join, samples}], "findAll": [{id, total, found: [[...], ...]}],
 "art": {"rose": [[k, petals]], "spiro": [[R, r, turns, lobes]]}}.
Lời giải mẫu được tính lại bằng SymPy, đề "tạo số" được vét cạn bằng phân số để chắc chắn giải được,
số đáp án "tìm cho hết" được đếm lại bằng vét cạn, và quy luật đếm của các hình được thử bằng số."""
import itertools
import json
import math
import re
import sys
from fractions import Fraction

import sympy as sp


def reachable(nums):
    """Mọi giá trị tạo được từ các số (mỗi số một lần) bằng + − × ÷ và dấu ngoặc."""
    if len(nums) == 1:
        return {nums[0]}
    out = set()
    n = len(nums)
    for mask in range(1, (1 << n) - 1):
        left = [nums[i] for i in range(n) if mask >> i & 1]
        right = [nums[i] for i in range(n) if not mask >> i & 1]
        for a in reachable(tuple(left)):
            for b in reachable(tuple(right)):
                out |= {a + b, a - b, a * b}
                if b != 0:
                    out.add(a / b)
    return out


def splits_with_join(digits):
    """Các cách ghép chữ số liền kề thành số nhiều chữ số (cho bài Bốn số 4)."""
    digits = list(digits)
    res = []
    for cuts in itertools.product([0, 1], repeat=len(digits) - 1):
        parts, cur = [], str(digits[0])
        for d, cut in zip(digits[1:], cuts):
            if cut:
                parts.append(int(cur))
                cur = str(d)
            else:
                cur += str(d)
        parts.append(int(cur))
        res.append(tuple(Fraction(p) for p in parts))
    return res


def literals(expr):
    return [int(m) for m in re.findall(r"\d+", expr)]


def main():
    data = json.load(sys.stdin)
    fails = []
    for g in data["games"]:
        gid = g["id"]
        if len(g["samples"]) != len(g["targets"]):
            fails.append(f"{gid}: số lời giải mẫu khác số mục tiêu")
        for target, sample in zip(g["targets"], g["samples"]):
            value = sp.sympify(sample, rational=True)
            if value != target:
                fails.append(f"{gid}: {sample} = {value}, không phải {target}")
            used = literals(sample)
            if g["join"]:
                used = [int(c) for n in used for c in str(n)]
            if sorted(used) != sorted(g["digits"]):
                fails.append(f"{gid}: {sample} dùng sai các số")
        pools = splits_with_join(g["digits"]) if g["join"] else [tuple(Fraction(d) for d in g["digits"])]
        values = set()
        for pool in pools:
            for perm in set(itertools.permutations(pool)):
                values |= reachable(perm)
        for target in g["targets"]:
            if Fraction(target) not in values:
                fails.append(f"{gid}: vét cạn không tạo được {target}")
        # Câu khó: không thể làm bằng phép cộng, trừ, nhân (không chia).
        if gid.startswith("kho-"):
            def no_div(nums):
                if len(nums) == 1:
                    return {nums[0]}
                out = set()
                n = len(nums)
                for mask in range(1, (1 << n) - 1):
                    l = tuple(nums[i] for i in range(n) if mask >> i & 1)
                    r = tuple(nums[i] for i in range(n) if not mask >> i & 1)
                    for a in no_div(l):
                        for b in no_div(r):
                            out |= {a + b, a - b, a * b}
                return out
            if any(Fraction(t) in no_div(tuple(Fraction(d) for d in g["digits"])) for t in g["targets"]):
                fails.append(f"{gid}: không cần phân số cũng làm được, câu gợi ý sai")

    brute = {
        "chu-nhat-36": {(a, 36 // a) for a in range(1, 37) if 36 % a == 0 and a <= 36 // a},
        "tam-giac-12": {
            (a, b, c)
            for a in range(1, 12)
            for b in range(a, 12)
            for c in range(b, 12)
            if a + b + c == 12 and a + b > c
        },
        "phan-so-ai-cap": {
            (a, b) for a in range(1, 100) for b in range(a, 1000) if sp.Rational(1, a) + sp.Rational(1, b) == sp.Rational(1, 4)
        },
    }
    for f in data["findAll"]:
        expect = brute.get(f["id"])
        if expect is None:
            fails.append(f"{f['id']}: chưa có phép vét cạn")
            continue
        if len(expect) != f["total"]:
            fails.append(f"{f['id']}: app ghi {f['total']} đáp án, vét cạn ra {len(expect)}")
        got = {tuple(sorted(v)) for v in f["found"]}
        if got != expect:
            fails.append(f"{f['id']}: app nhận {sorted(got)}, vét cạn ra {sorted(expect)}")
    # Biến đổi trong lời giải phân số Ai Cập.
    a, b = sp.symbols("a b", positive=True)
    if sp.expand((a - 4) * (b - 4) - 16 - (a * b - 4 * a - 4 * b)) != 0:
        fails.append("phan-so-ai-cap: (a − 4)(b − 4) = 16 sai")
    if len(sp.divisors(36)) != 9:
        fails.append("chu-nhat-36: 36 không có 9 ước")

    # Hoa hồng: đếm số đầu cánh khác nhau của r = cos(kθ) trên [0, 2π).
    for k, petals in data["art"]["rose"]:
        tips = set()
        for j in range(2 * k):
            th = j * math.pi / k
            r = math.cos(k * th)
            tips.add((round(r * math.cos(th), 6) + 0.0, round(r * math.sin(th), 6) + 0.0))
        if len(tips) != petals:
            fails.append(f"hoa hồng k = {k}: app ghi {petals} cánh, đếm được {len(tips)}")

    # Spirograph: hình khép lại đúng sau `turns` vòng và không sớm hơn.
    def spiro(R, r, d, t):
        return ((R - r) * math.cos(t) + d * math.cos((R - r) / r * t), (R - r) * math.sin(t) - d * math.sin((R - r) / r * t))

    for R, r, turns, lobes in data["art"]["spiro"]:
        d = r / 2 + 0.37
        start = spiro(R, r, d, 0)
        closes = [m for m in range(1, r + 1) if math.dist(spiro(R, r, d, 2 * math.pi * m), start) < 1e-6]
        if not closes or closes[0] != turns:
            fails.append(f"spirograph R = {R}, r = {r}: app ghi khép sau {turns} vòng, thử ra {closes[:1]}")
        if lobes != R // math.gcd(R, r):
            fails.append(f"spirograph R = {R}, r = {r}: số múi {lobes}")
        # Số múi: số lần khoảng cách tới tâm đạt cực đại trong một chu kỳ.
        n = 20000
        T = 2 * math.pi * turns
        dist = [math.hypot(*spiro(R, r, d, T * i / n)) for i in range(n)]
        peaks = sum(1 for i in range(n) if dist[i] > dist[i - 1] and dist[i] >= dist[(i + 1) % n])
        if R - r != 0 and peaks != lobes:
            fails.append(f"spirograph R = {R}, r = {r}: đếm được {peaks} múi, app ghi {lobes}")

    if fails:
        print("\n".join(fails))
        sys.exit(1)
    print(
        f"create_sympy: {len(data['games'])} đề tạo số, {len(data['findAll'])} bài tìm hết, "
        f"{len(data['art']['rose'])} hoa hồng, {len(data['art']['spiro'])} spirograph đều khớp"
    )


if __name__ == "__main__":
    main()
