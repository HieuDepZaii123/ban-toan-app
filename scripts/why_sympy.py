"""Kiểm đẳng thức (phải bằng) và bẫy (phải khác) cho Vì sao đúng và Vòng không máy tính. JSON trên stdin."""
import json
import sys

import sympy as sp


def equal(expr, expect) -> bool:
    try:
        if sp.simplify(expr - expect) == 0:
            return True
    except Exception:
        pass
    try:
        return abs(complex(sp.N(expr - expect, 30))) < 1e-20
    except Exception:
        return False


def main() -> None:
    rows = json.load(sys.stdin)
    fails = []
    for row in rows:
        expr = sp.sympify(row["expr"])
        expect = sp.sympify(row["expect"])
        same = equal(expr, expect)
        if row.get("differ"):
            # Một bẫy phải sai ở ít nhất một bộ số: thay số ngẫu nhiên cố định rồi so.
            free = sorted((expr - expect).free_symbols, key=str)
            values = {s: sp.Rational(7 + 3 * i, 5 + i) for i, s in enumerate(free)}
            diff = sp.N((expr - expect).subs(values), 30)
            if same or abs(complex(diff)) < 1e-12:
                fails.append(f"{row['where']}: bẫy lại đúng: {row['expr']} = {row['expect']}")
        elif not same:
            fails.append(f"{row['where']}: {row['expr']} != {row['expect']} ({expr} vs {expect})")
    if fails:
        print("\n".join(fails), file=sys.stderr)
        sys.exit(1)
    print(f"sympy ok: {len(rows)} checks")


if __name__ == "__main__":
    main()
