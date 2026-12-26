import { useLayoutEffect, useRef, useState } from "react";
import { fabricRows, fairDefaults, fairPlan, type FairInputs } from "./bookFair.ts";
import { fairStories } from "./bookFairStories.ts";
import "./bookFair.css";

type Lang = "vi" | "en";
type Plan = ReturnType<typeof fairPlan>;
type Translate = (vi: string, en: string) => string;
const maxMinutes = 240;
const counted = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;

function Cloth({ mixed, tr }: { mixed: boolean; tr: Translate }) {
  const rows = fabricRows(mixed);
  return (
    <svg className="fair-cloth" viewBox="0 0 316 214" role="img"
      aria-label={tr("Sơ đồ cắt vải", "Cutting layout") + " 100 × 70 cm · " + rows.map(row => row.count).join(" + ")}>
      <rect x="28" y="9" width="260" height="182" fill="var(--accent-soft)" stroke="var(--muted)" strokeDasharray="3 3" />
      <g transform="translate(28 9) scale(2.6)">
        {rows.map(({ count, width, height }, i) =>
          <g key={i} transform={`translate(0 ${rows.slice(0, i).reduce((v, row) => v + row.height, 0)})`}>
            {Array.from({ length: count }, (_, j) =>
              <g key={j} transform={`translate(${width * j} 0)`}>
                <rect x=".4" y=".4" width={width - .8} height={height - .8} rx="1.1"
                  fill={width === 20 ? "var(--accent)" : "var(--clay)"} />
                <rect x="1.8" y="1.8" width={width - 3.6} height={height - 3.6}
                  fill="none" stroke="var(--sheet)" strokeWidth=".3" strokeDasharray="1.2 1" />
                <text x={width / 2} y={height / 2 + 1.4} textAnchor="middle" fontSize="3.8" fill="var(--sheet)">
                  {width}×{height}
                </text>
              </g>)}
          </g>)}
      </g>
      <text x="15" y="100" textAnchor="middle" transform="rotate(-90 15 100)" fill="var(--ink)" fontSize="12">70 cm</text>
      <text x="158" y="207" textAnchor="middle" fill="var(--ink)" fontSize="12">100 cm</text>
    </svg>
  );
}

function Timeline({ inputs, plan, tr }: { inputs: FairInputs; plan: Plan; tr: Translate }) {
  const count = Math.min(3, plan.n);
  const { sewing, packing } = inputs;
  const end = plan.first + (count - 1) * plan.cadence;
  const scale = 238 / end;
  return (
    <svg viewBox="0 0 340 116" role="img" aria-label={tr("Lịch may và gói các túi đầu tiên", "Sewing and packing the first cases")}>
      {[tr("May", "Sew"), tr("Gói", "Pack")].map((name, row) => (
        <g key={name} transform={`translate(0 ${row * 36 + 8})`}>
          <text x="4" y="19" fontSize="13" fill="var(--ink)">{name}</text>
          {Array.from({ length: count }, (_, i) => {
            const start = row ? sewing + i * plan.cadence : i * sewing;
            const width = (row ? packing : sewing) * scale;
            return <g key={i} transform={`translate(${60 + start * scale} 0)`}>
              <rect width={width - 1} height="28" rx="3" fill={row ? "var(--clay)" : "var(--accent)"} />
              <text x={width / 2} y="19" textAnchor="middle" fill="var(--sheet)" fontSize="12">{i + 1}</text>
            </g>;
          })}
        </g>
      ))}
      {[0, ...Array.from({ length: count }, (_, i) => plan.first + i * plan.cadence)].map(t =>
        <text key={t} x={60 + t * scale} y="93" fill="var(--ink)" fontSize="12" textAnchor="middle">{t}′</text>)}
    </svg>
  );
}

export function BookFairLab({ lang }: { lang: Lang }) {
  const [chapter, select] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const advancing = useRef(false);
  // The lesson loads after the browser's initial jump to the fragment.
  useLayoutEffect(() => {
    if (window.location.hash === "#fair-title") {
      document.getElementById("fair-title")?.scrollIntoView?.({ block: "start" });
    }
  }, []);
  useLayoutEffect(() => {
    if (!advancing.current) return;
    advancing.current = false;
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest("section")?.querySelector("nav")?.scrollIntoView?.({ block: "start" });
  }, [chapter]);
  const [inputs, setInputs] = useState(fairDefaults);
  const set = (delta: Partial<FairInputs>) => setInputs(current => ({ ...current, ...delta }));
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const money = (value: number) => (value * 1000).toLocaleString(lang === "vi" ? "vi-VN" : "en-US") + tr(" đ", " VND");
  const story = fairStories[chapter]![lang];
  const plan = fairPlan(inputs);
  const { n, screen, perItem, printing, capacity, sheets, finish, ready, revenue, total, balance, books, remainder } = plan;
  const { mixed, minutes, gifts } = inputs;
  const range = (key: Exclude<keyof FairInputs, "mixed">, label: string, min: number, max: number, step = 1) => (
    <label className="fair-range">
      <span>{label} <b>{inputs[key]}</b></span>
      <input type="range" aria-label={label} value={inputs[key]} min={min} max={max} step={step}
        onChange={e => set({ [key]: e.currentTarget.valueAsNumber })} />
    </label>
  );
  const bar = (name: string, value: number, max: number, second = false) => (
    <div className="fair-bar">
      <span>{name}</span><b>{money(value)}</b>
      <div aria-hidden="true"><i style={{ width: `${100 * value / max}%`, background: second ? "var(--clay)" : "var(--accent)" }} /></div>
    </div>
  );
  const extra = gifts === 12 ? -1 : 1;
  const next = fairPlan({ ...inputs, gifts: gifts + extra });
  const extraMinutes = Math.max(0, Math.min(15, maxMinutes - minutes));
  const gap = Math.abs(finish - minutes);
  const trial = () => {
    if (chapter === 0) set({ gifts: gifts === 0 ? 3 : 0 });
    if (chapter === 1) set({ mixed: !mixed });
    if (chapter === 2 && extraMinutes > 0) set({ minutes: minutes + extraMinutes });
    if (chapter === 3) set({ gifts: gifts + extra });
  };
  const trialTitle = chapter === 0 ? (gifts === 0 ? tr("Thêm ba túi dùng chung", "Add three shared cases")
    : gifts === 3 ? story.tryIt : tr("Chỉ làm các túi đã bán", "Make only the paid orders"))
    : chapter === 1 && !mixed ? tr("Xoay hai hàng như bà", "Turn two rows like Grandma")
    : chapter === 2 ? (extraMinutes === 0 ? tr(`Đã ở mức tối đa ${maxMinutes} phút`, `${maxMinutes} minutes is the limit`)
      : tr(`Bắt đầu sớm hơn ${extraMinutes} phút`, `Start ${counted(extraMinutes, "minute")} earlier`))
    : chapter === 3 && extra < 0 ? tr("Bớt một túi tặng", "Give away one fewer case") : story.tryIt;
  return (
    <section className="fair-lab policy" aria-labelledby="fair-title">
      <header>
        <span className="fair-kicker">{tr("Tiệm may nhà An · Phần 2", "An’s sewing shop · Part 2")}</span>
        <h2 id="fair-title">{tr("Hẹn nhau ở hội sách", "Meet me at the book fair")}</h2>
        <p>{tr("Bốn chuyện, một đơn hàng. Thay đổi của bạn được giữ khi chuyển chương. Truyện kể theo số liệu mẫu ban đầu.",
          "Four stories, one order. Your settings carry across chapters. The stories use the original example figures.")}</p>
      </header>
      <nav aria-label={tr("Chọn chương hội sách", "Book fair chapters")}>
        {[tr("In túi", "Printing"), tr("Cắt vải", "Fabric"), tr("Giao hàng", "Pickup"), tr("Mua sách", "Books")].map((name, i) =>
          <button key={i} type="button" aria-pressed={i === chapter} onClick={() => select(i)}>{i + 1}. {name}</button>)}
      </nav>
      <article key={chapter} lang={lang}>
        <h3 ref={heading} tabIndex={-1}>{story.title}</h3>
        {story.paragraphs.map(text => <p key={text}>{text}</p>)}
      </article>
      <div className="fair-board">
        <h4>{story.question.replace("{n}", tr(String(n), counted(n, "case")))}</h4>
        <div className="fair-inputs">
          {range("sales", tr("Túi bán", "Paid cases"), 1, 60)}
          {range("gifts", tr("Túi tặng", "Free cases"), 0, 12)}
          {chapter === 2 && <>
            {range("sewing", tr("Phút may mỗi túi", "Sewing min/case"), 1, 8)}
            {range("packing", tr("Phút gói mỗi túi", "Packing min/case"), 1, 8)}
            {range("minutes", tr("Số phút có sẵn", "Minutes available"), 30, maxMinutes)}
          </>}
          {chapter === 3 && <>
            {range("price", tr("Giá túi (nghìn đồng)", "Case price (1,000 VND)"), 20, 80, 5)}
            {range("bookPrice", tr("Giá sách (nghìn đồng)", "Book price (1,000 VND)"), 20, 120, 5)}
          </>}
        </div>
        <div className="fair-actions">
          <button type="button" onClick={trial} disabled={chapter === 2 && extraMinutes === 0}>{trialTitle}</button>
          <button type="button" onClick={() => setInputs(fairDefaults)}>{tr("Đặt lại cả đơn", "Reset order")}</button>
        </div>
        <p className="fair-order">{tr(`${n} túi · ${sheets} tấm vải · ${finish} phút · ${books} cuốn sách`,
          `${counted(n, "case")} · ${counted(sheets, "sheet")} · ${finish} min · ${counted(books, "book")}`)}
          {finish > minutes && tr(" nếu giao đủ đơn", " if the full order is delivered")}</p>
        {chapter === 0 && <>
          {bar(tr("In lẻ", "Individual"), perItem, Math.max(perItem, screen))}
          {bar(tr("In khuôn", "Screen"), screen, Math.max(perItem, screen), true)}
          <p className="fair-result" aria-live="polite">{screen === perItem ? tr("Hai cách bằng giá ở 30 túi.", "Both cost the same at 30 cases.")
            : tr(`${screen < perItem ? "In khuôn" : "In lẻ"} tiết kiệm ${money(Math.abs(screen - perItem))}.`,
              `${screen < perItem ? "Screen printing" : "Individual printing"} saves ${money(Math.abs(screen - perItem))}.`)}</p>
          <p>{tr("Cùng một mẫu in, tính theo nghìn đồng. Hai giá bằng nhau khi 10 × n = 180 + 4 × n. Chia 180 cho phần tiết kiệm 6 mỗi túi, ta được 30. Các chương sau tự chọn cách rẻ hơn.",
            "One design, in thousands of VND. The costs match when 10 × n = 180 + 4 × n. Divide 180 by the saving of 6 per case to get 30. Later chapters use the cheaper method.")}</p>
        </>}
        {chapter === 1 && <>
          <Cloth mixed={mixed} tr={tr} />
          <p className="fair-result" aria-live="polite">{tr(`${capacity} miếng mỗi tấm. Cần ${sheets} tấm, hết ${money(plan.fabric)}.`,
            `${capacity} pieces per sheet. You need ${counted(sheets, "sheet")} costing ${money(plan.fabric)}.`)}</p>
          <p>{tr("Mỗi tấm giá 80.000 đồng. Nếu vải cho phép xoay và bỏ qua hao hụt khi cắt, 5 + 3 + 3 = 11 miếng là nhiều nhất. Miếng thứ 12 sẽ cần tổng diện tích 7.200 cm², vượt 7.000 cm². Số tấm cần mua bằng số túi chia cho số miếng mỗi tấm rồi làm tròn lên.",
            "Each sheet costs 80,000 VND. If rotation is allowed and cutting loss is negligible, 5 + 3 + 3 = 11 is optimal. Twelve pieces need 7,200 cm², more than the available 7,000 cm². Divide the order by pieces per sheet and round up.")}</p>
        </>}
        {chapter === 2 && <>
          <Timeline inputs={inputs} plan={plan} tr={tr} />
          <p className="fair-result" aria-live="polite">
            {tr(`Kịp ${ready}/${n} túi. `, `${ready}/${n} ready. `)}
            {gap === 0 ? tr("Vừa đúng giờ.", "Exactly on time.")
              : tr(`${finish > minutes ? "Thiếu" : "Dư"} ${gap} phút.`,
                `${counted(gap, "minute")} ${finish > minutes ? "short" : "to spare"}.`)}
          </p>
          <p>{tr(`Các ô cùng số là cùng một túi. Các túi đi lần lượt qua hai người, mỗi người một việc, chưa tính thời gian di chuyển. Túi đầu mất ${plan.first} phút, sau đó công đoạn chậm hơn quyết định nhịp. Tổng thời gian là ${plan.first} + (${n} − 1) × ${plan.cadence} = ${finish} phút.`,
            `Matching numbers mark the same case. Cases move through two stations in turn, one person at each, excluding travel time. The first case takes ${plan.first} minutes, then the slower station sets the pace. Total time is ${plan.first} + (${n} − 1) × ${plan.cadence} = ${finish} minutes.`)}</p>
        </>}
        {chapter === 3 && <>
          {bar(tr("Tiền bán túi", "Sales"), revenue, Math.max(total, revenue))}
          {bar(tr("Tổng chi", "Costs"), total, Math.max(total, revenue), true)}
          <p className="fair-result" aria-live="polite">{balance < 0
            ? tr(`Thiếu ${money(-balance)} để trả chi phí. Chưa có tiền mua sách.`, `Costs exceed sales by ${money(-balance)}. No money for books yet.`)
            : tr(`Còn ${money(balance)}. Mua được ${books} cuốn, dư ${money(remainder)}.`,
              `${money(balance)} left. You can buy ${counted(books, "book")} with ${money(remainder)} to spare.`)}</p>
          <dl>{[[tr("In", "Printing"), printing], [tr(`Vải · ${sheets} tấm`, `Fabric · ${counted(sheets, "sheet")}`), plan.fabric],
            [tr("Công · 12.000 đ/túi", "Labour · 12,000 VND/case"), plan.labour], [tr("Gian hàng", "Stall"), plan.stall]].map(([name, amount]) =>
            <div key={name}><dt>{name}</dt><dd>{money(Number(amount))}</dd></div>)}</dl>
          <p>{tr(`Giả sử giao đủ đơn, không thêm phí. Lấy số tiền còn lại chia giá một cuốn rồi làm tròn xuống. ${extra > 0 ? "Tặng thêm" : "Bớt"} một túi sẽ ${extra > 0 ? "tăng" : "giảm"} chi phí ${money(Math.abs(next.total - total))}${next.sheets !== sheets ? " vì số tấm vải thay đổi" : ""}.`,
            `Assume full delivery and no other fees. Divide the available funds by the book price and round down. One ${extra > 0 ? "more" : "fewer"} free case would ${extra > 0 ? "add" : "save"} ${money(Math.abs(next.total - total))}${next.sheets !== sheets ? " because the sheet count changes" : ""}.`)}</p>
        </>}
        {finish > maxMinutes ? <small role="status">{tr(
          `Đơn cần ${finish} phút, vượt giới hạn ${maxMinutes} phút của mô phỏng. Thử giảm số túi hoặc rút ngắn thời gian may, gói ở chương 3.`,
          `This order takes ${finish} minutes, beyond the simulation’s ${maxMinutes}-minute limit. Try fewer cases or shorter sewing or packing times in chapter 3.`
        )}</small> : chapter !== 2 && finish > minutes && <small role="status">{tr(
          `Đơn này còn thiếu ${gap} phút. Thử chỉnh giờ ở chương 3.`,
          `This order needs ${counted(gap, "minute")} more. Adjust the schedule in chapter 3.`)}</small>}
      </div>
      <button className="fair-next" type="button" onClick={() => {
        advancing.current = true;
        select((chapter + 1) % fairStories.length);
      }}>{chapter === 3 ? tr("Đọc lại từ đầu", "Read again") : tr("Chuyện tiếp theo", "Next story")} →</button>
    </section>
  );
}
