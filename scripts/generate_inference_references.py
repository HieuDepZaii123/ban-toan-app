"""Run python scripts/generate_inference_references.py with scipy==1.17.0.

Each row contains the UI inputs in order, followed by the reference p-value.
The checked-in JSON lets Vitest run without Python or network access.
"""
import json
import random
from pathlib import Path

from scipy.stats import binomtest, chi2_contingency, chisquare, norm


def references():
    rng = random.Random(181)
    rows = {"independence": [], "fit": [], "coin": [], "mean": []}

    def independence(a, b, c, d):
        # Pearson's statistic in the lesson does not use Yates' correction.
        p = chi2_contingency([[a, b], [c, d]], correction=False).pvalue
        rows["independence"].append([a, b, c, d, float(p)])

    def fit(a, b, c):
        rows["fit"].append([a, b, c, float(chisquare([a, b, c]).pvalue)])

    def coin(heads, tails):
        p = binomtest(heads, heads + tails, p=0.5, alternative="two-sided").pvalue
        rows["coin"].append([heads, tails, float(p)])

    def mean(n, observed, target, sigma):
        sampling = norm(loc=target, scale=sigma / n**0.5)
        p = 2 * min(sampling.cdf(observed), sampling.sf(observed))
        rows["mean"].append([n, observed, target, sigma, float(p)])

    for _ in range(250):
        a, b, c, d = rng.choices(range(50, 201), k=4)
        independence(a, b, c, d)
        fit(a, b, c)
        coin(a, b)
        mean(1, b, c, d)

    for heads, tails in [(0, 1000), (500, 500), (499, 501), (0, 1), (1, 9)]:
        coin(heads, tails)
    independence(0, 10, 10, 0)  # all expected counts exactly five
    independence(30, 20, 10, 40)
    fit(5, 5, 5)
    fit(16, 8, 6)
    # Straddle each decision threshold with non-unit sample sizes and both signs.
    for alpha in (0.01, 0.05, 0.1):
        for delta in (-0.00001, 0.00001):
            offset = norm.isf((alpha + delta) / 2)
            mean(36, float(500 + offset), 500, 6)
            mean(64, float(500 - offset), 500, 8)
    return rows


if __name__ == "__main__":
    dest = Path(__file__).resolve().parents[1] / "src/pages/handbooks/inference.scipy.json"
    groups = []
    for name, rows in references().items():
        lines = ",\n".join("    " + json.dumps(row, allow_nan=False) for row in rows)
        groups.append(f'  "{name}": [\n{lines}\n  ]')
    dest.write_text("{\n" + ",\n".join(groups) + "\n}\n", encoding="utf-8")
