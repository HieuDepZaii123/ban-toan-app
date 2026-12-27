import type { BasicId } from "./catalog.ts";
import { concepts } from "./concepts.tsx";
import { slices } from "./slices.tsx";
<<<<<<< HEAD
import { views } from "./views.tsx";
=======
>>>>>>> origin/main
import { extensions } from "./extensions.tsx";
import { commonTile } from "./math.ts";
import { choices, experiment, slider, type Experiment, type Point } from "./model.ts";
import { Dot, LabelAt, Line } from "./Marks.tsx";
import { clay, ink, paper, path, polar, rad, series, soft, teal } from "./plot.ts";

function tenFrame(take: boolean) {
  return experiment({
    question: take ? ["Gạch đi một số chấm. Còn lại mấy chấm?", "Cross out some dots. How many are left?"]
      : ["Thêm các hình vuông vào khung. Còn mấy ô trống?", "Add squares to the frame. How many spaces are empty?"],
    goal: take ? ["Bắt đầu với 9 chấm và để lại 5 chấm.", "Start with 9 dots and leave 5."]
      : ["Giữ 4 chấm tròn và lấp đầy khung.", "Keep 4 circles and fill the frame."],
    hint: take ? ["Đếm các chấm sau chấm thứ năm.", "Count the dots after the fifth one."]
      : ["Khung có hai hàng, mỗi hàng 5 ô.", "The frame has two rows of 5."],
    controls: {
      a: take ? slider("Có lúc đầu", "Start with", 7, 0, 10) : slider("Chấm tròn", "Circles", 3, 0, 10),
      b: { ...(take ? slider("Bớt đi", "Take away", 3, 0, 10) : slider("Hình vuông", "Squares", 2, 0, 10)),
        atMost: v => take ? v.a! : 10 - v.a! },
    },
    sweep: "b",
    examples: take
      ? [{ label: ["Bớt hết", "Take all"], values: { a: 7, b: 7 } }, { label: ["Bớt 0", "Take zero"], values: { a: 9, b: 0 } }]
      : [{ label: ["Hai nhóm bằng nhau", "Equal groups"], values: { a: 4, b: 4 } }, { label: ["Thêm 0", "Add zero"], values: { a: 6, b: 0 } }],
    frame: ({ get, t }) => {
      const a = get("a"), b = get("b");
      const result = take ? a - b : a + b;
      const equation = `${a} ${take ? "−" : "+"} ${b} = ${result}`;
      const last = take ? a : result;
      return {
        art: <>
          {series(10).map(i => {
            const x = 68 + (i % 5) * 66, y = 83 + Math.floor(i / 5) * 66;
            const crossed = take && i >= result && i < a;
            return <g key={i}>
              <rect x={x - 31} y={y - 31} width="62" height="62" rx="7" fill={paper} stroke={soft} strokeWidth="1.3" />
              {i < a && <circle cx={x} cy={y} r="19" fill={crossed ? "none" : teal} stroke={crossed ? soft : teal} strokeWidth="2" />}
              {!take && i >= a && i < result && <rect x={x - 17} y={y - 17} width="34" height="34" fill={clay} rx="4"/>}
              {crossed && <Line from={[x - 19, y + 19]} to={[x + 19, y - 19]} color={clay} width={4}/>}
            </g>;
          })}
          <LabelAt at={[200, 216]} size={21}>{equation}</LabelAt>
        </>,
        description: take ? t(`${a} chấm, gạch đi ${b}, còn ${result}.`, `${a} dots, ${b} crossed out, ${result} left.`)
          : t(`${a} chấm và ${b} hình vuông trong khung 10 ô.`, `${a} dots and ${b} squares in a ten-frame.`),
        equation,
        metrics: [[take ? t("Còn lại", "Left") : t("Tất cả", "Total"), String(result)],
          [take ? t("Đã bớt", "Taken away") : t("Ô trống", "Empty spaces"), String(take ? b : 10 - last)]],
        insight: take ? t(`Gộp ${result} chấm còn lại với ${b} chấm đã gạch, ta lại có ${a} chấm.`, `Put the ${b} crossed-out dots back with the remaining ${result} to get ${a}.`)
          : t(`Đếm từ nhóm nào trước cũng được. ${b} + ${a} cũng bằng ${result}.`, `Count either group first. ${b} + ${a} also gives ${result}.`),
        reached: take ? a === 9 && result === 5 : a === 4 && result === 10,
      };
    },
  });
}

const multiply = experiment({
  question: ["Mỗi hàng có cùng số chấm. Thêm một hàng thì tổng tăng bao nhiêu?", "Each row has the same number of dots. How much does one new row add?"],
  goal: ["Xếp đúng 30 chấm thành các hàng 5 chấm.", "Make 30 dots in rows of 5."],
  hint: ["Đếm thêm 5 cho mỗi hàng mới.", "Count up in fives, once for each row."],
  controls: {
    size: choices("Số chấm mỗi hàng", "Dots per row", [["2", "2"], ["5", "5"]], 1),
    rows: slider("Số hàng", "Rows", 4, 1, 10),
  },
  sweep: "rows",
  examples: [{ label: ["Bảng nhân 2", "Twos"], values: { size: 0, rows: 5 } }, { label: ["Mười hàng", "Ten rows"], values: { size: 1, rows: 10 } }],
  frame: ({ get, t }) => {
    const size = get("size") ? 5 : 2, rows = get("rows");
    const width = size * 34;
    return {
      art: <>
        {series(rows).map(i => {
          const y = 24 + i * 22, last = i === rows - 1;
          return <g key={i}>
            <rect x={166 - width / 2} y={y - 10} width={width} height="20" fill={last ? clay : teal} opacity=".09" rx="8" />
            {series(size).map(j => <Dot key={j} at={[183 - width / 2 + j * 34, y]} r={8.5} color={last ? clay : teal} />)}
            <LabelAt at={[291, y]} size={15} color={last ? clay : soft}>{(i + 1) * size}</LabelAt>
          </g>;
        })}
      </>,
      description: t(`${rows} hàng, mỗi hàng ${size} chấm. Tổng cộng ${size * rows} chấm.`, `${rows} rows of ${size} dots. ${size * rows} dots in total.`),
      equation: `${size} × ${rows} = ${size * rows}`,
      metrics: [[t("Thêm mỗi hàng", "Per new row"), `+${size}`], [t("Tổng số chấm", "Total dots"), String(size * rows)]],
      insight: t(`Đọc các số bên phải từ trên xuống. Mỗi lần xuống một hàng, ta cộng thêm ${size}.`, `Read the numbers on the right from top to bottom. Each new row adds ${size}.`),
      reached: size === 5 && rows === 6,
    };
  },
});

const divide = experiment({
  question: ["Chia hết các viên bi vào những túi bằng nhau được không?", "Can all the marbles be shared equally among the bags?"],
  goal: ["Chia 23 viên bi vào 5 túi, mỗi túi nhiều nhất có thể.", "Share 23 marbles as evenly as possible among 5 bags."],
  hint: ["Đổi cả số bi và số túi. Số dư luôn nhỏ hơn số túi.", "Adjust both the marbles and the bags. The remainder is smaller than the number of bags."],
  controls: { total: slider("Số viên bi", "Marbles", 17, 0, 36), groups: slider("Số túi", "Bags", 4, 2, 6) },
  sweep: "total",
  examples: [{ label: ["Chia hết", "No remainder"], values: { total: 24, groups: 6 } }, { label: ["Chưa đủ một lượt", "Too few for one round"], values: { total: 3, groups: 5 } }],
  frame: ({ get, t }) => {
    const total = get("total"), groups = get("groups");
    const q = Math.floor(total / groups), r = total % groups;
    const w = 348 / groups;
    return {
      art: <>
        {series(groups).map(i => {
          const left = 26 + i * w, cx = left + w / 2;
          return <g key={i}>
            <rect x={left + 4} y="42" width={w - 8} height="130" rx="11" fill="var(--accent-soft)" stroke={teal} strokeWidth="1.6"/>
            <LabelAt at={[cx, 23]} color={teal}>{q}</LabelAt>
            {series(q).map(j => <Dot key={j} at={[cx + (j % 3 - 1) * 14, 153 - Math.floor(j / 3) * 19]} r={7} />)}
          </g>;
        })}
        <Line from={[28, 193]} to={[372, 193]} dash="4 5" width={1} color={soft} />
        <LabelAt at={[30, 219]} color={clay} anchor="start">{t(`Dư ${r}`, `Left over  ${r}`)}</LabelAt>
        {series(r).map(i => <Dot key={i} at={[172 + i * 28, 219]} color={clay} r={10} />)}
      </>,
      description: t(`${groups} túi, mỗi túi ${q} viên, dư ${r} viên.`, `${groups} bags with ${q} marbles each and ${r} left over.`),
      equation: `${total} = ${q} × ${groups} + ${r}`,
      metrics: [[t("Mỗi túi", "Per bag"), String(q)], [t("Số dư", "Remainder"), String(r)]],
      insight: r === 0 ? t("Không còn viên nào bên ngoài. Phép chia này chia hết.", "No marbles remain outside. The division is exact.")
        : t(`Còn ${r} viên. Cần thêm ${groups - r} viên để mỗi túi nhận thêm một viên.`, `${r} left over. Another ${groups - r} marbles would give each bag one more.`),
      reached: total === 23 && groups === 5,
    };
  },
});

const mean = experiment({
  question: ["Chuyển từng khối từ C sang A. Mức trung bình có đổi không?", "Move blocks from C to A. Does the mean change?"],
  goal: ["Chia đều 15 khối cho ba cột.", "Share 15 blocks equally across three columns."],
  hint: ["Dừng khi cả ba cột vừa chạm nét đứt.", "Stop when all three columns reach the dashed line."],
  controls: { shift: slider("Số khối chuyển từ C sang A", "Blocks moved from C to A", 0, 0, 8) },
  sweep: "shift",
  examples: [{ label: ["Chuyển một nửa", "Move half"], values: { shift: 4 } }, { label: ["Chuyển hết", "Move all"], values: { shift: 8 } }],
  frame: ({ get, t }) => {
    const k = get("shift"), heights = [2 + k, 5, 8 - k];
    return {
      art: <>
        {heights.map((height, i) => <g key={i}>
          {series(height).map(j => <rect key={j} x={65 + i * 96} y={190 - j * 18} width="66" height="16" rx="2"
            fill={i === 0 && j >= 2 ? clay : teal} />)}
          <LabelAt at={[98 + i * 96, 227]}>{`${"ABC"[i]} = ${height}`}</LabelAt>
        </g>)}
        <Line from={[36, 117]} to={[348, 117]} color={ink} dash="5 5" width={2} />
        <LabelAt at={[365, 117]}>5</LabelAt>
      </>,
      description: t(`Ba cột cao ${heights.join(", ")}. Đường trung bình ở mức 5.`, `Heights ${heights.join(", ")}. The dashed line marks the mean of 5.`),
      equation: `(${heights.join(" + ")}) ÷ 3 = 5`,
      metrics: [[t("Tổng", "Sum"), "15"], [t("Trung bình", "Mean"), "5"]],
      insight: t("Mỗi lần A thêm một khối, C mất đúng một khối. Tổng và số cột đều giữ nguyên nên trung bình vẫn là 5.", "For each block A gains, C loses one. Both the total and the number of columns stay fixed, so the mean stays at 5."),
      reached: k === 3,
    };
  },
});

const discount = experiment({
  question: ["Một ô bằng 1% giá gốc. Khi giảm giá, bạn phải trả cho bao nhiêu ô?", "One tile is 1% of the original price. How many tiles do you pay for?"],
  goal: ["Từ giá 200 nghìn đồng, tìm mức giảm để còn 150 nghìn đồng.", "Start at 200 thousand VND and get the price down to 150 thousand."],
  hint: ["Tính phần tiền bớt đi rồi chia cho giá ban đầu.", "Divide the saving by the original price."],
  controls: { price: slider("Giá gốc (nghìn đồng)", "Original price (thousand VND)", 200, 100, 500, 50), off: slider("Mức giảm", "Discount", 20, 0, 100, 1, "%") },
  sweep: "off",
  examples: [{ label: ["Giảm một nửa", "Half price"], values: { off: 50 } }, { label: ["Giảm toàn bộ", "Free"], values: { off: 100 } }],
  frame: ({ get, f, t }) => {
    const price = get("price"), off = get("off"), saving = price * off / 100;
    return {
      art: <>
        {series(100).map(i => <rect key={i} x={18 + (i % 10) * 21} y={20 + Math.floor(i / 10) * 21} width="18" height="18" rx="2"
          stroke={i < 100 - off ? teal : clay} fill={i < 100 - off ? teal : paper} strokeWidth="1.5" />)}
        <LabelAt at={[306, 60]} size={15}>{t("Phải trả", "You pay")}</LabelAt>
        <LabelAt at={[306, 91]} size={28} color={teal}>{100 - off}%</LabelAt>
        <LabelAt at={[306, 151]} size={15}>{t("Được giảm", "You save")}</LabelAt>
        <LabelAt at={[306, 182]} size={28} color={clay}>{off}%</LabelAt>
      </>,
      description: t(`${100 - off} ô tô kín là phần phải trả, ${off} ô trống là phần được giảm.`, `${100 - off} filled tiles for the price paid, ${off} empty tiles for the discount.`),
      equation: `${price} × (${100 - off} ÷ 100) = ${f(price - saving)}`,
      metrics: [[t("Giảm (nghìn đồng)", "Saved (thousand VND)"), f(saving)], [t("Trả (nghìn đồng)", "Paid (thousand VND)"), f(price - saving)]],
      insight: t(`Mỗi ô tương ứng ${f(price / 100)} nghìn đồng. Cùng tỉ lệ giảm, giá gốc càng cao thì số tiền được giảm càng nhiều nếu tỉ lệ dương.`,
        `Each tile represents ${f(price / 100)} thousand VND. The same positive discount rate saves more money on a higher price.`),
      reached: price === 200 && price - saving === 150,
    };
  },
});

const gcd = experiment({
  question: ["Viên gạch vuông lớn nhất nào lát kín nền mà không cần cắt?", "What is the largest square tile that covers the floor without cuts?"],
  goal: ["Lát kín nền đang chọn bằng loại gạch vuông lớn nhất.", "Find the largest tile that fits this floor exactly."],
  hint: ["Chiều dài và chiều rộng của nền đều phải chia hết cho cạnh gạch.", "The tile side must divide both floor dimensions."],
  controls: {
    w: slider("Chiều dài", "Length", 18, 8, 24),
    h: slider("Chiều rộng", "Width", 12, 6, 16),
    k: { ...slider("Cạnh gạch", "Tile side", 4, 1, 16), atMost: v => Math.min(v.w!, v.h!) },
  },
  sweep: "k",
  examples: [{ label: ["Hai cạnh 15 và 10", "15 by 10"], values: { w: 15, h: 10, k: 3 } },
    { label: ["Hai cạnh 11 và 7", "11 by 7"], values: { w: 11, h: 7, k: 2 } }],
  frame: ({ get, t }) => {
    const w = get("w"), h = get("h"), k = get("k"), largest = commonTile(w, h);
    const nx = Math.floor(w / k), ny = Math.floor(h / k), gap = w * h - nx * ny * k * k;
    const scale = Math.min(300 / w, 188 / h), x = 211 - w * scale / 2, y = 136 - h * scale / 2;
    return {
      art: <>
        <rect x={x} y={y} width={w * scale} height={h * scale} fill="var(--clay-soft)" stroke={clay} strokeWidth="2" />
        <rect x={x} y={y} width={nx * k * scale} height={ny * k * scale} fill="var(--accent-soft)"/>
        {series(nx + 1).map(i => <Line key={i} from={[x + k * i * scale, y]} to={[x + k * i * scale, y + ny * k * scale]} width={1.4} />)}
        {series(ny + 1).map(j => <Line key={j} from={[x, y + k * j * scale]} to={[x + nx * k * scale, y + k * j * scale]} width={1.4}/>)}
        <LabelAt at={[211, y - 19]}>{w}</LabelAt>
        <LabelAt at={[x - 22, 136]}>{h}</LabelAt>
      </>,
      description: t(`Nền ${w} × ${h} lát được ${nx} cột và ${ny} hàng gạch cạnh ${k}.`, `A ${w} by ${h} floor fits ${nx} columns and ${ny} rows of tiles of side ${k}.`),
      equation: `${w} = ${nx} × ${k} + ${w % k}  ·  ${h} = ${ny} × ${k} + ${h % k}`,
      metrics: [[t("Gạch nguyên", "Whole tiles"), String(nx * ny)], [t("Diện tích còn trống", "Uncovered area"), String(gap)]],
      insight: gap ? t("Phần viền đỏ chưa lát được bằng gạch nguyên. Thử đổi cạnh gạch để cả hai số dư bằng 0.", "The outlined strip cannot fit a whole tile. Change the tile size until both remainders are zero.")
        : t(`Lát vừa khít. Ước chung lớn nhất của ${w} và ${h} là ${largest}, cũng là cạnh gạch nguyên lớn nhất.`, `An exact fit. The greatest common divisor of ${w} and ${h} is ${largest}, the largest integral tile side.`),
      reached: k === largest,
    };
  },
});

function sector(at: Point, radius: number, start: number, span: number, color: string) {
  return <path d={path([at, ...series(26).map(i => polar(...at, radius, (start + i * span / 25) * rad))], true)} fill={color} fillOpacity=".27" stroke={color} strokeWidth="1.5"/>;
}

const angles = experiment({
  question: ["Thay đổi hai góc ở đáy. Góc còn lại bù vào thế nào?", "Change the base angles. How does the third angle compensate?"],
  goal: ["Làm cho góc C vuông.", "Make C a right angle."],
  hint: ["Hai góc ở đáy cần cộng lại thành 90°.", "The two base angles need to add up to 90°."],
  controls: { a: slider("Góc A", "Angle A", 55, 20, 75, 1, "°"), b: slider("Góc B", "Angle B", 65, 20, 75, 1, "°") },
  sweep: "a",
  examples: [{ label: ["Tam giác đều", "Equilateral"], values: { a: 60, b: 60 } }, { label: ["Góc C tù", "Obtuse C"], values: { a: 25, b: 40 } }],
  frame: ({ get, t }) => {
    const a = get("a"), b = get("b"), c = 180 - a - b;
    const left = 1 / Math.tan(a * rad), right = 1 / Math.tan(b * rad);
    const height = Math.min(174, 314 / (left + right)), width = height * (left + right);
    const A: Point = [200 - width / 2, 208], B: Point = [200 + width / 2, 208], C: Point = [A[0] + height * left, 208 - height];
    const r = Math.min(31, width / 3, height * .42);
    return {
      art: <>
        <path d={path([A, B, C], true)} fill="var(--accent-soft)" fillOpacity=".4" stroke={ink} strokeWidth="2"/>
        <Line from={[12, C[1]]} to={[388, C[1]]} color={soft} width={1.5} dash="6 4"/>
        {sector(A, r, 0, a, teal)}
        {sector(B, r, 180 - b, b, clay)}
        {sector(C, r, 180, a, teal)}
        {sector(C, r, 180 + a, c, soft)}
        {sector(C, r, 360 - b, b, clay)}
        <LabelAt at={[A[0], 230]} color={teal}>A {a}°</LabelAt>
        <LabelAt at={[B[0], 230]} color={clay}>B {b}°</LabelAt>
        <LabelAt at={[C[0], C[1] - 16]}>C {c}°</LabelAt>
      </>,
      description: t("Qua C kẻ đường thẳng song song với AB. Ba góc kề nhau tại C tạo thành góc bẹt.", "A line through C parallel to AB makes three adjacent angles forming a straight angle."),
      equation: `${a}° + ${b}° + ${c}° = 180°`,
      metrics: [["A + B", `${a + b}°`], [t("Góc C", "Angle C"), `${c}°`]],
      insight: t("Nét đứt song song với AB. Hai góc so le trong bằng A và B nằm sát góc C, vừa đủ một góc bẹt.", "The dashed line is parallel to AB. Alternate interior angles equal to A and B sit on either side of C and complete a straight angle."),
      reached: c === 90,
    };
  },
});

<<<<<<< HEAD
export const basics = { ...extensions, ...concepts, ...slices, ...views, add: tenFrame(false), subtract: tenFrame(true), multiply, divide, mean, discount, gcd, angles } satisfies Record<BasicId, Experiment>;
=======
export const basics = { ...extensions, ...concepts, ...slices, add: tenFrame(false), subtract: tenFrame(true), multiply, divide, mean, discount, gcd, angles } satisfies Record<BasicId, Experiment>;
>>>>>>> origin/main
