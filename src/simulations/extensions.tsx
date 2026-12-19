import { experiment, slider } from "./model.ts";
import { Axes, Dot, LabelAt, Line } from "./Marks.tsx";
import { chart, clay, ink, paper, series, soft, teal } from "./plot.ts";

const fractions = experiment({
  question: ["Nếu cắt mỗi phần thành k miếng bằng nhau, lượng đã tô thay đổi thế nào?", "If each part is cut into k equal pieces, how much does the shaded amount change?"],
  goal: ["Biến 2/3 thành 8/12.", "Turn 2/3 into 8/12."],
  hint: ["Chia mỗi phần ba thành 4 miếng.", "Split each third into four pieces."],
  controls: {
    d: slider("Mẫu số", "Denominator", 4, 2, 8),
    n: { ...slider("Tử số", "Numerator", 3, 0, 8), atMost: v => v.d! },
    k: slider("Số miếng mỗi phần", "Pieces per part", 2, 1, 5),
  },
  sweep: "k",
  examples: [
    { label: ["Một nửa", "Half"], values: { n: 1, d: 2, k: 3 } },
    { label: ["Cả thanh", "Whole strip"], values: { n: 5, d: 5, k: 2 } },
  ],
  frame: ({ get, t }) => {
    const n = get("n"), d = get("d"), k = get("k");
    const equation = n + "/" + d + " = " + n*k + "/" + d*k;
    return {
      art: <>
        {[1, k].map((m, i) => <g key={i} transform={`translate(32 ${48 + i*110})`}>
          <LabelAt at={[168, -20]}>{n*m}/{d*m}</LabelAt>
          <rect width={336*n/d} height="55" fill={i ? clay : teal}/>
          {series(d*m).map(j => <rect key={j} x={336*j/(d*m)} width={336/(d*m)} height="55" fill="none" stroke={paper}/>)}
          {series(d).map(j => <rect key={j} x={336*j/d} width={336/d} height="55" fill="none" stroke={ink}/>)}
        </g>)}
        <path d={`M${32+336*n/d} 103v55`} stroke={ink} strokeDasharray="4 4"/>
      </>,
      description: t("Hai đoạn tô dài bằng nhau. ", "Both shaded lengths match. ") + equation,
      equation, metrics: [[t("Miếng đã tô", "Shaded pieces"), String(n*k)], [t("Tổng số miếng", "Total pieces"), String(d*k)]],
      insight: t(`Mỗi miếng mới bằng 1/${k} phần cũ. Cả tử và mẫu cùng nhân với ${k} nên tỉ lệ giữ nguyên.`, `Each new piece is 1/${k} of an old part. Multiplying both counts by ${k} preserves the ratio.`),
      reached: n === 2 && d === 3 && k === 4,
    };
  },
});

const motion = experiment({
  question: ["B đi trước A 12 km và đạp xe với tốc độ 10 km/h. Khi nào A đuổi kịp B nếu cả hai đi đều cùng chiều?", "B starts 12 km ahead and rides at 10 km/h. When does A catch B if both ride steadily in the same direction?"],
  goal: ["Cho A bắt kịp B đúng sau 2 giờ.", "Make A catch B after exactly two hours."],
  hint: ["Mỗi giờ A cần rút ngắn 6 km. Chỉnh cả thời gian.", "A must gain 6 km each hour. Set the time too."],
  controls: { speed: slider("Tốc độ A", "Speed of A", 14, 8, 22, 1, "km/h"), time: slider("Thời gian", "Elapsed time", 1, 0, 6, .25, "h") },
  sweep: "time",
  examples: [
    { label: ["Cùng tốc độ", "Equal speeds"], values: { speed: 10, time: 3 } },
    { label: ["A vượt B", "A passes B"], values: { speed: 18, time: 2 } },
  ],
  frame: ({ get, t, f, approx }) => {
    const v = get("speed"), time = get("time"), a = v*time, b = 12+10*time;
    const end = 132; // Keep the distance scale fixed when the speed changes.
    const x = (s: number) => 40+320*s/end;
    const catchTime = v > 10 ? approx(12/(v-10)) + " h" : t("Không gặp", "Never");
    return {
      art: <>
        {series(7).map(i => <g key={i}>
          <path d={`M${x(i*end/6)} 45V192`} stroke={soft} strokeOpacity=".3" strokeDasharray="4 4"/>
          <LabelAt at={[x(i*end/6), 212]} size={14}>{i*end/6}</LabelAt>
        </g>)}
        {[a,b].map((s,i) => {
          const y = 80+i*85, color = i ? clay : teal;
          return <g key={i}>
            <Line from={[40,y]} to={[360,y]} color={soft}/>
            <Line from={[x(i ? 12 : 0),y]} to={[x(s),y]} width={5} color={color}/>
            <Dot at={[x(s),y]} r={8} color={color}/>
            <LabelAt at={[Math.max(63,Math.min(337,x(s))),y-24]} color={color}>{i ? "B" : "A"} · {f(s)} km</LabelAt>
          </g>;
        })}
      </>,
      equation: `A = ${v} × ${f(time)} km · B = (12 + 10 × ${f(time)}) km`,
      description: `A: ${f(a)} km, B: ${f(b)} km`,
      metrics: [[t("Khoảng cách", "Gap"), f(Math.abs(a-b))+" km"], [t("Thời điểm gặp", "Catch time"), catchTime]],
      insight: v === 11 ? t("A rút ngắn 1 km mỗi giờ nên cần 12 giờ, lâu hơn 6 giờ hiển thị.", "A gains 1 km per hour and needs 12 hours, beyond the six hours shown.")
        : v > 10 ? t(`Mỗi giờ A đi hơn B ${v-10} km. Thời gian đuổi kịp là 12 ÷ ${v-10} giờ.`, `A gains ${v-10} km per hour. Catch time is 12 ÷ ${v-10} hours.`)
        : t("A xuất phát sau và không nhanh hơn B nên không thể đuổi kịp.", "A starts behind and is no faster than B, so the gap cannot close."),
      reached: time === 2 && a === b,
    };
  },
});

const pythagoras = experiment({
  question: ["Trong tam giác vuông, diện tích hình vuông trên cạnh huyền liên hệ thế nào với hai hình còn lại?", "In a right triangle, how does the square on the hypotenuse compare with the other two squares?"],
  goal: ["Tạo cạnh huyền dài 5.", "Make the hypotenuse 5 units long."],
  hint: ["Chọn hai số có tổng bình phương bằng 25.", "Pick two numbers whose squares sum to 25."],
  controls: { a: slider("Cạnh góc vuông a", "Leg a", 4, 2, 10), b: slider("Cạnh góc vuông b", "Leg b", 6, 2, 10) },
  sweep: "b",
  examples: [
    { label: ["Vuông cân", "Equal legs"], values: { a: 5, b: 5 } },
    { label: ["Bộ 6, 8, 10", "Triple 6, 8, 10"], values: { a: 6, b: 8 } },
  ],
  frame: ({ get, t, approx }) => {
    const a = get("a"), b = get("b"), sum = a*a+b*b;
    const s = 220/(a+b+Math.max(a,b)), u = s*a, v = s*b;
    const equation = `${a}² + ${b}² = ${sum} = c²`;
    return {
      art: <g transform={`translate(${200-u/2} ${14+u+v})`}>
        <g strokeWidth="2" fillOpacity=".16">
          <rect width={u} height={u} fill={teal} stroke={teal}/>
          <rect x={-v} y={-v} width={v} height={v} fill={clay} stroke={clay}/>
          <path d={`M${u} 0L0 ${-v}l${v} ${-u}l${u} ${v}Z`} fill={ink} stroke={ink}/>
        </g>
        <path d="M0 -9h9v9" stroke={ink} fill="none"/>
        <LabelAt at={[u/2,u/2]} color={teal}>{a*a}</LabelAt>
        <LabelAt at={[-v/2,-v/2]} color={clay}>{b*b}</LabelAt>
        <LabelAt at={[(u+v)/2,-(u+v)/2]}>{sum}</LabelAt>
      </g>,
      description: t("Diện tích ba hình vuông. ", "Areas of the three squares. ") + equation, equation,
      metrics: [[t("Cạnh huyền", "Hypotenuse"), approx(Math.sqrt(sum))], [t("Tổng diện tích hai ô nhỏ", "Sum of smaller areas"), String(sum)]],
      insight: t(`Hai hình vuông nhỏ có tổng diện tích ${a*a} + ${b*b} = ${sum}. Lấy căn dương để tìm độ dài c.`, `The smaller areas add to ${a*a} + ${b*b} = ${sum}. Take the positive square root to get length c.`),
      reached: sum === 25,
    };
  },
});

const discriminant = experiment({
  question: ["Dịch đỉnh parabol y = (x − h)² + k. Khi nào đồ thị chạm trục hoành đúng một điểm?", "Move the vertex of y = (x − h)² + k. When does the curve touch the x-axis just once?"],
  goal: ["Tạo nghiệm kép x = 2.", "Create a double root at x = 2."],
  hint: ["Đặt đỉnh tại (2, 0).", "Place the vertex at (2, 0)."],
  controls: { h: slider("Hoành độ h", "Vertex x", 0, -3, 3), k: slider("Tung độ k", "Vertex y", -4, -9, 5) },
  sweep: "k",
  examples: [
    { label: ["Hai nghiệm", "Two roots"], values: { h: 1, k: -2 } },
    { label: ["Vô nghiệm thực", "No real roots"], values: { h: -1, k: 3 } },
  ],
  frame: ({ get, t, approx }) => {
    const h = get("h"), k = get("k"), g = chart(-7,7,-10,10);
    const roots = k > 0 ? [] : k === 0 ? [h] : [h-Math.sqrt(-k), h+Math.sqrt(-k)];
    const values = roots.map(x => approx(x)).join(" ; ") || "∅";
    const equation = `y = (x ${h<0 ? "+" : "−"} ${Math.abs(h)})² ${k<0 ? "−" : "+"} ${Math.abs(k)} · Δ = −4k = ${-4*k}`;
    return {
      art: <Axes g={g} xs={[-6,-3,0,3,6]} ys={[-8,-4,0,4,8]}>
        <path d={g.curve(x => (x-h)**2+k)} stroke={teal} strokeWidth="3" fill="none"/>
        <Dot at={g.at(h,k)} color={ink}/>
        {roots.map(x => <Dot key={x} at={g.at(x,0)} color={clay} r={6}/>)}
      </Axes>,
      description: equation + t(". Nghiệm thực ", ". Real roots ") + values, equation,
      metrics: [[t("Số nghiệm thực phân biệt", "Distinct real roots"), String(roots.length)], [t("Nghiệm thực", "Real roots"), values]],
      insight: t("Vì (x − h)² = −k, khi k âm có hai nghiệm, k bằng 0 có nghiệm kép, k dương thì vô nghiệm thực. Đổi h chỉ dịch đồ thị sang ngang.", "Since (x − h)² = −k, negative k gives two roots, zero gives a double root and positive k gives no real roots. Changing h only shifts the graph sideways."),
      reached: h === 2 && k === 0,
    };
  },
});

export const extensions = { fractions, motion, pythagoras, discriminant };
