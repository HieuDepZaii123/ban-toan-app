import { comb } from "../lib/math.ts";
import { Axes, Dot, LabelAt, Line } from "./Marks.tsx";
import { DEFAULT_PARAMS, DISTRIBUTIONS } from "../labs/simulation.ts";
import { dice, distributionRun, groupedSpread, sampleMeans } from "./math.ts";
import { choices, experiment, slider, type Point } from "./model.ts";
import { chart, clay, ink, paper, series, soft, teal } from "./plot.ts";

const combo = experiment({
  question: ["Hệ số của xᵏ trong (1 + x)ⁿ nằm ở đâu trong tam giác Pascal?", "Where is the coefficient of xᵏ in (1 + x)ⁿ in Pascal’s triangle?"],
  goal: ["Tìm hệ số lớn nhất trên hàng n = 8.", "Find the largest coefficient in row n = 8."],
  hint: ["Hai đầu hàng đều bằng 1. So sánh các số gần giữa hàng.", "Both ends are 1. Compare the numbers near the middle."],
  controls: {
    n: slider("Hàng n", "Row n", 5, 1, 8),
    k: { ...slider("Số mũ k", "Power k", 2, 0, 8), atMost: values => values.n! },
  },
  sweep: "k",
  examples: [{ label: ["Hệ số đầu", "First term"], values: { k: 0 } }, { label: ["Hàng 6 ở giữa", "Middle of row 6"], values: { n: 6, k: 3 } }],
  frame: ({ get, t }) => {
    const n = get("n"), k = get("k"), c = comb(n, k), edge = k === 0 || k === n;
    const at = (i: number, j: number): Point => [200 + (j - i / 2) * 39, 17 + i * 26.5];
    const left = comb(n - 1, k - 1), right = comb(n - 1, k);
    return {
      art: <>
        {[k - 1, k].filter(j => j >= 0 && j < n).map(j => <Line key={j} from={at(n - 1, j)} to={at(n, k)} color={clay} width={3}/>)}
        {series(9).map(i => <g key={i}>
          {series(i + 1).map(j => {
            const [x, y] = at(i, j);
            const chosen = i === n && j === k;
            const parent = i === n - 1 && (j === k - 1 || j === k);
            return <g key={j}>
              {chosen && <rect x={x - 17} y={y - 12} width="34" height="24" rx="6" fill={teal}/>}
              {parent && <rect x={x - 16} y={y - 11} width="32" height="22" rx="11" fill={paper} stroke={clay} strokeWidth="2"/>}
              <text x={x} y={y} fontSize="15" fontWeight={i === n || parent ? 700 : 500} dominantBaseline="central" textAnchor="middle"
                fill={chosen ? "var(--on-accent)" : parent ? clay : i === n ? teal : soft}>{comb(i, j)}</text>
            </g>;
          })}
        </g>)}
      </>,
      description: t(`Hàng ${n}, vị trí k = ${k} tính từ 0. Hệ số ${c} là tổng ${left} và ${right}.`, `Row ${n}, index ${k} starting at zero. Coefficient ${c} is the sum of ${left} and ${right}.`),
      equation: edge ? `C(${n}, ${k}) = 1` : `C(${n}, ${k}) = ${left} + ${right} = ${c}`,
      metrics: [[t("Số hạng thứ", "Term number"), String(k + 1)], [t("Hệ số", "Coefficient"), String(c)], [t("Tổng cả hàng", "Row sum"), String(2 ** n)]],
      insight: edge ? t("Hàng và vị trí đều đếm từ 0. Chỉ có một cách chọn tất cả hoặc không chọn phần tử nào.", "Rows and positions start at zero. Choosing all items or no items can be done in just one way.")
        : t(`Chọn ${k} trong ${n} thừa số để lấy x. Nếu lấy x ở thừa số cuối có ${left} cách, nếu lấy 1 có ${right} cách. Hai ô viền đỏ đếm hai trường hợp đó.`, `Choose ${k} of the ${n} factors to supply x. Taking x from the last factor gives ${left} ways, taking 1 gives ${right}. The outlined entries count those cases.`),
      reached: n === 8 && k === 4,
    };
  },
});

const probability = experiment({
  question: ["Biết ít nhất một xúc xắc ra 6 khác gì biết xúc xắc thứ nhất ra 6?", "How does ‘at least one six’ differ from ‘the first die shows six’?"],
  goal: ["Chọn điều kiện để tổng 12 có xác suất 1/11 rồi gieo ít nhất 100 lượt.", "Make a sum of 12 have probability 1/11, then roll at least 100 times."],
  hint: ["Mỗi hàng và cột có 6 ô. Hàng 6 và cột 6 có chung đúng một ô.", "Row 6 and column 6 contain six cells each and share one cell."],
  controls: {
    condition: choices("Giữ lại lượt nào?", "Which rolls count?", [["Tất cả", "All"], ["Ít nhất một mặt 6", "At least one six"], ["Viên thứ nhất ra 6", "First die is six"]]),
    sum: slider("Tổng cần tìm", "Target sum", 12, 2, 12),
    rolls: slider("Số lượt gieo", "Rolls", 36, 0, 1000),
  },
  sweep: "rolls", random: true,
  examples: [{ label: ["Chưa gieo", "Before rolling"], values: { rolls: 0 } }, { label: ["Tổng 7", "Sum of 7"], values: { sum: 7, rolls: 500 } }],
  frame: ({ get, t, seed, approx }) => {
    const sum = get("sum"), rolls = get("rolls");
    const { cells, kept, hits, last, estimate, possible, favourable } = dice(get("condition"), sum, rolls, seed);
    const coordinate = (v: number) => 21 + v * 32;
    return {
      art: <>
        {series(6).map(i => <g key={i}>
          <LabelAt at={[coordinate(i + 1), 20]} size={15}>{i + 1}</LabelAt>
          <LabelAt at={[21, coordinate(i + 1)]} size={15}>{i + 1}</LabelAt>
        </g>)}
        {cells.map(({ x, y, eligible, match, count }, i) => {
          const cx = coordinate(x), cy = coordinate(y);
          return <g key={i}>
            <rect x={cx - 14} y={cy - 14} width="28" height="28" rx="4" fill={match ? teal : eligible ? "var(--accent-soft)" : paper}
              stroke={last === i ? clay : eligible ? teal : "var(--plot-grid)"} strokeWidth={last === i ? 3.3 : 1}/>
            {eligible ? <text x={cx} y={cy} dominantBaseline="central" textAnchor="middle" fontWeight={match ? 700 : 500} fontSize="14"
              fill={match ? "var(--on-accent)" : ink}>{count}</text>
              : <Line from={[cx - 7, cy + 7]} to={[cx + 7, cy - 7]} color={soft} width={1.3}/>}
          </g>;
        })}
        <LabelAt at={[250, 43]} size={15} anchor="start">{t("Số ô được giữ", "Eligible cells")}</LabelAt>
        <LabelAt at={[250, 72]} size={25} anchor="start">{possible} / 36</LabelAt>
        <LabelAt at={[250, 111]} size={15} color={teal} anchor="start">{t("Ô có tổng", "Cells totalling")} {sum}</LabelAt>
        <LabelAt at={[250, 139]} size={25} color={teal} anchor="start">{favourable}</LabelAt>
        <LabelAt at={[250, 179]} size={15} color={clay} anchor="start">{t("Lượt cuối", "Last roll")}</LabelAt>
        <LabelAt at={[250, 205]} size={21} color={clay} anchor="start">{last < 0 ? "—" : `(${cells[last]!.x}, ${cells[last]!.y})`}</LabelAt>
      </>,
      description: t(`Cột là viên thứ nhất, hàng là viên thứ hai. Trong ${rolls} lượt, giữ ${kept} lượt, trúng tổng ${sum} được ${hits} lượt.`, `Columns show the first die, rows the second. Of ${rolls} rolls, ${kept} qualify and ${hits} have sum ${sum}.`),
      equation: `P = ${favourable}/${possible}   ·   ${t("Tần suất", "Frequency")} ${kept ? `= ${hits}/${kept}` : t("chưa xác định", "undefined")}`,
      metrics: [[t("Lý thuyết", "Theoretical"), `${approx(100 * favourable / possible)}%`], [t("Lượt giữ lại", "Kept rolls"), String(kept)],
        [t("Thực nghiệm", "Observed"), estimate === null ? "—" : `${approx(100 * estimate)}%`]],
      insight: t(`Hai xúc xắc công bằng, độc lập. Cột chỉ viên thứ nhất, hàng chỉ viên thứ hai. Số trong ô đếm lượt gieo. Bỏ các ô gạch chéo, ta còn ${possible} kết quả đồng khả năng. Tần suất chỉ tính trên các lượt giữ lại.`, `The dice are fair and independent. Columns show die one, rows die two. Cells count rolls. After removing crossed cells, ${possible} equally likely outcomes remain. The observed rate uses kept rolls only.`),
      reached: sum === 12 && possible === 11 && rolls >= 100,
    };
  },
});

const spread = experiment({
  question: ["Nếu chuyển hai quan sát từ giữa ra hai đầu, trung bình và độ lệch chuẩn sẽ đổi ra sao?", "Move two observations from the middle to opposite ends. What happens to the mean and standard deviation?"],
  goal: ["Giữ trung bình 5 và làm phương sai bằng 10.", "Keep the mean at 5 and make the variance 10."],
  hint: ["Mỗi cặp chuyển ra hai đầu tăng tổng bình phương độ lệch thêm 2 × 4². Chia cho 20 để tìm mức tăng phương sai.", "Each pair increases the sum of squared deviations by 2 × 4². Divide by 20 to find the variance increase."],
  controls: { tail: slider("Số cặp chuyển ra hai đầu", "Pairs moved to the ends", 2, 0, 8) },
  sweep: "tail",
  examples: [{ label: ["Tập trung", "Clustered"], values: { tail: 0 } }, { label: ["Phân tán", "Spread out"], values: { tail: 8 } }],
  frame: ({ t, get, f, approx }) => {
    const { frequencies, size, mean, variance, deviation } = groupedSpread(get("tail"));
    const g = chart(0, 10, 0, 18);
    return {
      art: <Axes g={g} xs={[0, 2, 4, 6, 8, 10]} ys={[0, 4, 8, 12, 16]} xLabel="x" yLabel="nᵢ">
        {frequencies.map((n, i) => <g key={i}>
          <rect x={g.x(2 * i)} width={g.sx * 2} y={g.y(n)} height={n * g.sy}
            fill={teal} fillOpacity=".23" stroke={teal} strokeWidth="1.8"/>
          <LabelAt at={g.at(2 * i + 1, n + .93)} size={15}>{n}</LabelAt>
        </g>)}
        <Line from={g.at(5, 0)} to={g.at(5, 16.2)} color={clay} width={2} dash="5 4"/>
        <LabelAt at={g.at(5, frequencies[2]! + .93)} size={15}>{frequencies[2]}</LabelAt>
      </Axes>,
      description: t(`Tần số lần lượt là ${frequencies.join(", ")}. Trung bình nhóm bằng 5.`, `Frequencies are ${frequencies.join(", ")}. The grouped mean is 5.`),
      equation: `s² = Σ nᵢ(mᵢ − 5)² / ${size} = ${f(variance)}`,
      metrics: [[t("Trung bình", "Mean"), f(mean)], [t("Phương sai", "Variance"), f(variance)], [t("Độ lệch chuẩn", "Std. deviation"), approx(deviation, 3)]],
      insight: t("Thay mỗi quan sát bằng trung điểm lớp mᵢ = 1, 3, 5, 7, 9 và chia cho n = 20. Cặp đối xứng giữ trung bình ở 5 nhưng càng xa 5 thì bình phương độ lệch càng lớn. Đây là ước tính từ dữ liệu ghép nhóm.", "Use class midpoints 1, 3, 5, 7, 9 and divide by n = 20. Symmetric pairs keep the mean at 5 while larger distances raise squared deviations. These are estimates from grouped data."),
      reached: get("tail") === 6,
    };
  },
});

const sampling = experiment({
  question: ["Lấy nhiều mẫu độc lập gồm n phép thử 0–1. Vì sao trung bình mẫu ít dao động hơn khi n tăng?", "Draw many independent samples of n binary trials. Why do larger samples have less variable means?"],
  goal: ["Với p = 50%, tìm cỡ mẫu nhỏ nhất để sai số chuẩn lý thuyết không quá 0,1.", "At p = 50%, find the smallest sample size with theoretical standard error at most 0.1."],
  hint: ["Bình phương hai vế của √(0,25/n) ≤ 0,1 với n dương. Thay đổi cỡ mẫu, không cần tăng số lần lặp.", "Square both sides of √(0.25/n) ≤ 0.1 for n positive. Change the sample size, keeping repeats fixed."],
  controls: {
    n: slider("Cỡ mỗi mẫu n", "Sample size n", 8, 1, 30),
    percent: slider("Xác suất thành công p", "Success probability p", 50, 0, 100, 5, "%"),
    repeats: slider("Số mẫu lặp lại", "Repeated samples", 500, 100, 2000, 100),
  },
  random: true, sweep: "n",
  examples: [{ label: ["Mẫu đơn", "One trial"], values: { n: 1 } }, { label: ["Hiếm gặp", "Rare successes"], values: { n: 20, percent: 5 } }],
  frame: ({ get, t, seed, f, approx }) => {
    const n = get("n"), p = get("percent") / 100, repeats = get("repeats");
    const { counts, probabilities, mean, deviation, theory } = sampleMeans(n, p, repeats, seed);
    const top = Math.ceil(10 * Math.max(...probabilities, Math.max(...counts) / repeats)) / 10;
    const g = chart(-.55 / n, 1 + .55 / n, 0, top * 1.1);
    const barWidth = Math.min(40, g.sx * .78 / n);
    return {
      art: <Axes g={g} xs={[0, [.25, f(.25)], [.5, f(.5)], [.75, f(.75)], 1]}
        ys={[0, [top / 2, f(top * 50)], [top, f(top * 100)]]} xLabel="x̄" yLabel="P (%)">
        {counts.map((count, i) => <rect key={i} x={g.x(i / n) - barWidth / 2} width={barWidth} y={g.y(count / repeats)}
          height={g.sy * count / repeats} fill={teal} fillOpacity=".72" />)}
        {probabilities.map((v, i) => <Dot key={i} at={g.at(i / n, v)} color={clay} r={3.6}/>)}
      </Axes>,
      description: t(`Cột là tần suất của trung bình mẫu trong ${repeats} lần lặp. Chấm là xác suất lý thuyết của k/n. Kỳ vọng ${f(p)}.`, `Bars show the frequency of sample means over ${repeats} samples. Dots show the theoretical probability at k/n. Expectation ${f(p)}.`),
      equation: "E(X̄) = p    ·    SD(X̄) = √(p(1 − p)/n)",
      metrics: [[t("TB các mẫu", "Mean of means"), approx(mean, 3)], [t("Độ lệch chuẩn", "Observed SD"), approx(deviation, 3)], [t("Sai số chuẩn", "Theoretical SE"), approx(theory, 3)]],
      insight: p === 0 || p === 1
        ? t(`Tất cả các phép thử đều cho ${f(p)}. Trung bình mẫu luôn bằng ${f(p)}, nên độ lệch chuẩn bằng 0.`, `Every trial gives ${f(p)}. All sample means equal ${f(p)}, so their standard deviation is zero.`)
        : t("Cột biểu diễn tần suất, chấm biểu diễn xác suất nhị thức tại k/n. Mỗi mẫu gồm n phép thử Bernoulli độc lập cùng p. Tăng n làm giảm sai số chuẩn. Thêm mẫu lặp chỉ giúp ước tính phân phối, không đổi sai số chuẩn lý thuyết.", "Bars show frequencies, dots the binomial probabilities at k/n. Each sample uses n independent Bernoulli trials with the same p. Increasing n reduces standard error. More repeats help estimate the distribution but leave its theoretical standard error unchanged."),
      reached: p === .5 && n === 25,
    };
  },
});

const distributions = experiment({
  question: ["Mô phỏng các phân phối thường gặp cho thấy gì về kỳ vọng và phương sai?", "What does simulating common distributions reveal about expectation and variance?"],
  goal: ["Chạy ít nhất 500 lượt và so sánh trung bình mẫu với kỳ vọng lý thuyết.", "Run at least 500 trials and compare the sample mean with the theoretical expectation."],
  hint: ["Tăng số lượt lặp để tần suất tiến gần xác suất. Giữ hạt giống để lặp lại kết quả.", "Increase repeats to bring frequencies closer to probabilities. Keep the seed to reproduce results."],
  controls: {
    dist: choices("Phân phối", "Distribution", DISTRIBUTIONS.map(item => [item.vi, item.en] as [string, string])),
    n: slider("Số phép thử n", "Trials n", DEFAULT_PARAMS.n, 1, 100),
    p: slider("Xác suất p (%)", "Probability p (%)", 50, 0, 100, 5, "%"),
    lambda: slider("λ", "λ", 4, 1, 20),
    mu: slider("μ", "μ", 0, -10, 10),
    sigma: slider("σ", "σ", 1, 1, 5),
    a: slider("a", "a", 0, -10, 10),
    b: slider("b", "b", 10, 0, 20),
    rate: slider("Tỷ lệ rate", "Rate", 1, 1, 10),
    repeats: slider("Số lượt lặp", "Repeats", 200, 50, 2000, 50),
  },
  random: true, sweep: "repeats",
  examples: [{ label: ["500 lượt", "500 runs"], values: {} }],
  frame: ({ get, t, seed, f, approx }) => {
    const dist = get("dist") as 0 | 1 | 2 | 3 | 4;
    const id = DISTRIBUTIONS[dist]!.id;
    const overrides: Partial<typeof DEFAULT_PARAMS> = {
      n: get("n"), p: get("p") / 100, lambda: get("lambda"),
      mu: get("mu"), sigma: get("sigma"), a: get("a"), b: get("b"), rate: get("rate"),
    };
    const repeats = get("repeats");
    const run = distributionRun(id, repeats, seed, overrides);
    const lo = Math.min(...run.values), hi = Math.max(...run.values);
    const bins = Math.min(20, Math.max(5, Math.ceil(Math.sqrt(repeats))));
    const width = (hi - lo) / bins || 1;
    const counts = Array<number>(bins).fill(0);
    run.values.forEach(value => {
      const index = Math.min(bins - 1, Math.floor((value - lo) / width));
      counts[index]!++;
    });
    const top = Math.max(...counts);
    const g = chart(lo - width, hi + width, 0, top * 1.1);
    const bar = g.sx * width;
    return {
      art: <Axes g={g} xs={[lo, (lo + hi) / 2, hi]} ys={[0, top]} xLabel="x" yLabel={t("tần số", "frequency")}>
        {counts.map((count, i) => <rect key={i} x={g.x(lo + i * width) - bar / 2} width={bar}
          y={g.y(count)} height={g.sy * count} fill={teal} fillOpacity=".72"/>)}
        <Line from={g.at(run.theory.mean, 0)} to={g.at(run.theory.mean, top * 1.05)} color={clay} width={2} dash="5 4"/>
      </Axes>,
      description: t(`Histogram của ${repeats} giá trị ngẫu nhiên. Đường đỏ là kỳ vọng lý thuyết.`, `Histogram of ${repeats} random values. The red line is the theoretical expectation.`),
      equation: `E(X) = ${f(run.theory.mean)}   ·   Var(X) = ${f(run.theory.variance)}`,
      metrics: [[t("TB mẫu", "Sample mean"), approx(run.mean, 3)], [t("Kỳ vọng", "Expectation"), f(run.theory.mean)],
        [t("Phương sai mẫu", "Sample variance"), approx(run.variance, 3)], [t("Phương sai LT", "Theory variance"), f(run.theory.variance)]],
      insight: t("Mỗi lượt dùng cùng trình sinh ngẫu nhiên có hạt giống, nên cùng hạt giống cho cùng kết quả. Khi số lượt tăng, tần suất tiến gần phân phối lý thuyết; phương sai mẫu tiến gần phương sai lý thuyết.", "Every run uses the same seeded generator, so the same seed reproduces results. As repeats grow, frequencies approach the theoretical distribution and the sample variance approaches the theoretical variance."),
      reached: repeats >= 500,
    };
  },
});

export const chance = { combo, probability, "thong-ke": spread, "probability-advanced": sampling, distributions };
