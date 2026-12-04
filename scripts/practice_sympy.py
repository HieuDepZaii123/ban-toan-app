"""Đối chiếu đáp số luyện tập. JSON trên stdin: [{where, lhs, rhs}]."""
import json
import sys

import sympy as sp

x, y = sp.symbols("x y")
ns = {
    "integrate": sp.integrate,
    "diff": sp.diff,
    "solve": sp.solve,
    "prod": sp.prod,
    "sqrt": sp.sqrt,
    "log": sp.log,
    "exp": sp.exp,
    "sin": sp.sin,
    "cos": sp.cos,
    "Abs": sp.Abs,
    "pi": sp.pi,
    "Rational": sp.Rational,
    "x": x,
    "n": sp.Symbol("n", integer=True, positive=True),
    "Intersection": sp.Intersection,
    "FiniteSet": sp.FiniteSet,
    "y": y,
    "expand": sp.expand,
    "limit": sp.limit,
    "oo": sp.oo,
    "floor": sp.floor,
    "Mod": sp.Mod,
    "gcd": sp.gcd,
    "lcm": sp.lcm,
    "binomial": sp.binomial,
    "factorial": sp.factorial,
    "Min": sp.Min,
    "tan": sp.tan,
    "len": len,
    "solveset": sp.solveset,
    "Interval": sp.Interval,
    "expand_log": sp.expand_log,
    "maximum": sp.maximum,
    "Max": sp.Max,
    "sum": sum,
}


def main() -> None:
    rows = json.load(sys.stdin)
    fails = []
    for row in rows:
        lhs = eval(row["lhs"], {"__builtins__": {}}, ns)
        rhs = eval(row["rhs"], {"__builtins__": {}}, ns)
        equal = lhs == rhs if isinstance(lhs, sp.Set) or isinstance(rhs, sp.Set) else sp.simplify(sp.nsimplify(lhs) - sp.nsimplify(rhs)) == 0
        if not equal:
            fails.append(f"{row['where']}: {lhs} != {rhs}")
    if fails:
        print("\n".join(fails), file=sys.stderr)
        sys.exit(1)
    print(f"practice sympy ok: {len(rows)} checks")


if __name__ == "__main__":
    main()
