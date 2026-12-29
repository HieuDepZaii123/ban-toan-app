"""Luyện thích ứng chấm theo ask.value: kiểm đáp số đó bằng SymPy. Nhận JSON trên stdin.

Mỗi câu điền số phải có ít nhất một phép kiểm mà vế `expect` tính ra đúng ask.value (trong sai số
cho phép). Câu trong PROPERTY kiểm tính chất của đáp số (chia hết, vượt ngưỡng) nên được đối chiếu riêng.
"""
import json
import sys

import sympy as sp

# Câu chọn một số thỏa tính chất: phép kiểm cho biết số đó thỏa (Mod = 0) và số khác không thỏa.
PROPERTY = {
    "chia-het-2-5#0": "Mod(345,5)",
    "chia-het-2-5#2": "Mod(995,5)",
    "chia-het-9-3#1": "Mod(231,3)",
    "chia-het-9-3#2": "Mod(738,9)",
    "day-so-thuc-te-11#3": "500*Rational(4,5)**3 < 300 < 500*Rational(4,5)**2",
}


def main() -> None:
    rows = json.load(sys.stdin)
    fails = []
    for row in rows:
        where, value, tol = row["where"], row["value"], max(row["tol"], 1e-9)
        if where in PROPERTY:
            prop = sp.sympify(PROPERTY[where])
            if not (prop == 0 or prop is sp.true):
                fails.append(f"{where}: tính chất {PROPERTY[where]} sai")
            continue
        ok = False
        for expect in row["expects"]:
            try:
                got = complex(sp.N(sp.sympify(expect), 30))
            except Exception:
                continue
            if abs(got.imag) < 1e-12 and abs(got.real - value) <= tol + 1e-9:
                ok = True
                break
        if not ok:
            fails.append(f"{where}: không phép kiểm nào cho {value}")
    if fails:
        print("\n".join(fails), file=sys.stderr)
        sys.exit(1)
    print(f"adaptive sympy ok: {len(rows)} câu điền số")


main()
