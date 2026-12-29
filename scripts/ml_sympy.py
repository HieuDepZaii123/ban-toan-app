"""Đối chiếu đáp số 16 thuật toán học máy bằng sympy. Nhận đường dẫn tệp JSON các dòng verify."""
import json
import sys

import sympy as sp

ns = {
    "sqrt": sp.sqrt,
    "log": sp.log,
    "exp": sp.exp,
    "Abs": sp.Abs,
    "Max": sp.Max,
    "Rational": sp.Rational,
}


def main() -> None:
    rows = json.load(open(sys.argv[1], encoding="utf-8"))
    fails = []
    for row in rows:
        lhs = sp.sympify(eval(row["lhs"], {"__builtins__": {}}, ns))
        rhs = sp.sympify(eval(row["rhs"], {"__builtins__": {}}, ns))
        if row.get("op") == ">":
            ok = bool(sp.N(lhs - rhs, 30) > 0)
        else:
            ok = sp.simplify(lhs - rhs) == 0
        if not ok:
            fails.append(f"{row['where']}: {row['lhs']} {row.get('op', '=')} {row['rhs']}")
    if fails:
        print("\n".join(fails), file=sys.stderr)
        sys.exit(1)
    print(f"ml sympy ok: {len(rows)} checks")


if __name__ == "__main__":
    main()
