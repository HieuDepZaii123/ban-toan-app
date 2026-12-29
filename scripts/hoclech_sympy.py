"""Đối chiếu đáp số trang Toán cho người học lệch. Nhận đường dẫn paths.json."""
import json
import sys

import sympy as sp

a, b, t, x = sp.symbols("a b t x", real=True)
ns = {
    "Rational": sp.Rational,
    "diff": sp.diff,
    "divisor_count": sp.divisor_count,
    "expand": sp.expand,
    "floor": sp.floor,
    "solve": sp.solve,
    "sorted": sorted,
    "a": a,
    "b": b,
    "t": t,
    "x": x,
}


def main() -> None:
    data = json.load(open(sys.argv[1], encoding="utf-8"))
    fails = []
    count = 0
    for path in data["paths"]:
        for bridge in path["bridges"]:
            for row in bridge["verify"]:
                count += 1
                lhs = sp.sympify(eval(row["lhs"], {"__builtins__": {}}, ns))
                rhs = sp.sympify(eval(row["rhs"], {"__builtins__": {}}, ns))
                if sp.simplify(lhs - rhs) != 0:
                    fails.append(f"{path['id']}/{row['where']}: {lhs} != {rhs}")
    if fails:
        print("\n".join(fails), file=sys.stderr)
        sys.exit(1)
    print(f"hoclech sympy ok: {count} checks")


if __name__ == "__main__":
    main()
