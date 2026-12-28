import { TestLab } from "./TestLab.tsx";
import { useState } from "react";
import { pages, refs } from "../../content/statisticsHandbook.json";
import { A } from "../../lib/route.tsx";
import { index } from "../../content/statisticsIndex.ts";
import { MathText } from "../../ui/MathText.tsx";
import { PageFrame } from "../../ui/PageFrame.tsx";
import "./statisticsHandbook.css";

const pdf = "/so-tay-xac-suat-thong-ke.pdf";
const href = (n: number) => "/so-cong-thuc?xstk=" + n;
const labels: Record<string, string> = { why: "Chứng minh", idea: "Lập luận", ex: "Ví dụ", defn: "Định nghĩa" };
export function HandbookLinks({ results, compact }: { results: typeof index; compact?: boolean }) {
  return <div className="stat-index">
    {results.map(item => <A key={item.page} href={href(item.page)}>
      <b>{String(item.page).padStart(2, "0")}</b>
      <span><small>{item.section}</small><strong>{item.title}</strong>
        {!compact && <span><MathText text={item.entries} /></span>}
      </span>
    </A>)}
  </div>;
}

export function HandbookIntro() {
  return <aside className="stat-strip" lang="vi">
    <div><A href={href(1)}><strong>Sổ tay Xác suất và thống kê</strong></A>
      <p>70 mục có giải thích, chứng minh và ví dụ</p></div>
    <A href={href(14)}>Vì sao chia cho n − 1?</A>
    <A href={href(21)}>ANOVA</A>
    <A href={href(24)}>Chi-square và thực hành kiểm định</A>
    <a href={pdf} download>Tải PDF · 25 trang</a>
  </aside>;
}

function Figure({ n }: { n: number }) {
  if (n === 4) return <svg viewBox="0 0 320 163" role="img" aria-label="Trong 36 cặp kết quả của hai xúc xắc, 11 cặp có ít nhất một mặt 6. Chỉ một cặp có hai mặt 6.">
    {Array.from({length: 6}, (_, i) => <g key={i}>
      <text x={100+i*24} y="158">{i+1}</text><text x="76" y={135-24*i}>{i+1}</text>
      {Array.from({length: 6}, (_, j) => <circle key={j} cx={100+i*24} cy={130-24*j}
        r={i+j === 10 ? 8 : i===5 || j===5 ? 6 : 3} fill={i+j===10 ? "#dd6322" : i===5 || j===5 ? "var(--accent)" : "var(--muted)"} />)}
    </g>)}
  </svg>;
  if (n === 9) return <svg viewBox="0 0 320 85" role="img" aria-label="Biểu đồ hộp từ 2,5 tới 6,5. Trung vị 4,5. Râu từ 1 tới 7. Ngưỡng trên 12,5. Ngoại lệ 20.">
    <path d="M20 43H110 M20 36V50 M110 36V50" stroke="currentColor"/>
    <rect x="42.5" y="28" width="60" height="30" fill="var(--accent-soft)" stroke="var(--accent)"/>
    <path d="M72.5 28V58" stroke="var(--accent)" strokeWidth="2"/>
    <path d="M192.5 24V60" stroke="currentColor" strokeDasharray="3 3"/>
    <circle cx="305" cy="43" r="4" fill="#dd6322"/>
    <text x="20" y="74">1</text><text x="110" y="74">7</text><text x="305" y="74">20</text>
    <text x="42.5" y="18">Q₁</text><text x="72.5" y="18">Q₂</text><text x="102.5" y="18">Q₃</text>
    <text x="192.5" y="18">12,5</text>
  </svg>;
  const curve = (k: number) => Array.from({ length: 2*k+1 }, (_, i) =>
    [160+2*(i-k),110-100*Math.exp(-(((i-k)/20)**2)/2)].join(",")).join(" ");
  return <svg viewBox="0 0 320 142" role="img" aria-label="Phân phối chuẩn tắc có khoảng 68,27% xác suất từ âm một đến một.">
    <polygon points={"120,110 "+curve(20)+" 200,110"} fill="var(--accent-soft)"/>
    <polyline points={curve(70)} fill="none" stroke="var(--accent)" strokeWidth="2"/>
    <path d="M15 110H305" stroke="currentColor"/>
    {[-3,-2,-1,0,1,2,3].map(x => <text key={x} x={160+40*x} y="129">{x}</text>)}
    <text x="160" y="85">68,27%</text>
  </svg>;
}

export function StatisticsHandbook({ n }: { n: number }) {
  const page = pages[n-2];
  return <PageFrame kicker={<A href="/so-cong-thuc">← Sổ công thức</A>}
    title={page?.title ?? "Xác suất và thống kê"}
    lead={page ? page.section : "Từ phép đếm đến ANOVA · 70 mục, gồm 5 câu tự kiểm"}>
    <div className="stat-book" lang="vi" key={n}>
      <nav aria-label="Sổ tay Xác suất và thống kê">
        {page && <A href={href(1)}>Mục lục</A>}
        {n > 2 && <A href={href(n-1)}>← Trang trước</A>}
        <strong>Trang {n}/25</strong>
        {n < 25 && <A href={href(n+1)}>Trang sau →</A>}
        <a href={pdf} download>Tải PDF</a>
      </nav>
      {page ? <article>
        <p><MathText text={page.lead}/></p>
        {page.body.map((block, i) => {
          if (block.kind === "figure") return <Figure key={i} n={n}/>;
          if ("rows" in block && block.rows) return <div className="stat-table" key={i}><table><tbody>
            {block.rows.map((row, j) => <tr key={j}>{row.map((cell, k) =>
              j === 0 ? <th scope="col" key={k}><MathText text={cell}/></th> : <td key={k}><MathText text={cell}/></td>)}</tr>)}
          </tbody></table></div>;
          if (block.number) return <h2 key={i}><b>{String(block.number).padStart(2,"0")}</b> <MathText text={block.text}/></h2>;
          const content = <MathText text={block.text ?? ""}/>;
          if (n === 25) return <details className="kn-section" key={i}><summary>Xem lời giải</summary>{content}</details>;
          return <p key={i} className={"stat-"+block.kind}>
            {labels[block.kind] && <strong>{labels[block.kind]} </strong>}{content}
          </p>;
        })}
        {n === 4 && <DiceExperiment />}
        {n === 9 && <OutlierExperiment />}
        {n === 24 && <TestLab />}
        {n < 25 && <A className="stat-next" href={href(n+1)}>Đọc tiếp · {pages[n-1]?.title} →</A>}
      </article> : <>
        <p>Chọn một trang để xem công thức, điều kiện dùng và cách suy ra kết quả. Số trang trùng với bản PDF.</p>
        <p><MathText text="Ký hiệu $X_i$ chỉ biến ngẫu nhiên, $x_i$ là giá trị quan sát. $\mu$ và $\sigma^2$ thuộc tổng thể. $\bar x$ và $v_n$ mô tả mẫu. $s^2$ là phương sai mẫu hiệu chỉnh. Các biến iid độc lập và cùng phân phối." /></p>
        <HandbookLinks results={index}/>
      </>}
      {(!page || n === 25) && <details className="kn-section"><summary>Tài liệu đối chiếu</summary>
        {refs.map(([url, label]) => <p key={url}><a href={url}>{label}</a></p>)}
      </details>}
    </div>
  </PageFrame>;
}

function DiceExperiment() {
  const [counts, setCounts] = useState({ total: 0, kept: 0, both: 0 });
  function roll(size: number) {
    let kept = 0, both = 0;
    for (let i = 0; i < size; i++) {
      const a = Math.random() < 1/6;
      const b = Math.random() < 1/6;
      if (a || b) kept++;
      if (a && b) both++;
    }
    setCounts(c => ({ total: c.total + size, kept: c.kept + kept, both: c.both + both }));
  }
  return <section>
    <h2>Thử gieo hai xúc xắc</h2>
    <p>Gieo độc lập hai xúc xắc sáu mặt cân đối trong mỗi lượt. Các lượt độc lập. Chỉ giữ lượt có ít nhất một mặt 6.</p>
    <p>Mỗi cặp có xác suất 1/36. Có 5 × 5 cặp không có mặt 6, nên xác suất giữ một lượt là 11/36. Vì hai mặt 6 luôn được giữ, xác suất cần tìm là (1/36) ÷ (11/36) = 1/11 ≈ 9,09%.</p>
    <button type="button" onClick={() => roll(100)}>Gieo thêm 100 lượt</button>{" "}
    <button type="button" onClick={() => roll(10000)}>Gieo thêm 10.000 lượt</button>{" "}
    <button type="button" onClick={() => setCounts({total:0, kept:0, both:0})}>Đặt lại</button>
    <p aria-live="polite">Đã gieo {counts.total} lượt, giữ {counts.kept} lượt. {counts.kept
      ? <>Tỷ lệ hai mặt 6 trong nhóm giữ lại là {counts.both}/{counts.kept} ≈ {(100*counts.both/counts.kept).toLocaleString("vi-VN",{maximumFractionDigits:2})}%.</>
      : "Chưa có lượt nào đủ điều kiện để tính tỷ lệ."}</p>
    <p>Theo luật số lớn, hai tần suất tính trên tổng số lượt lần lượt tiến tới 1/36 và 11/36. Mẫu số có giới hạn dương nên tỷ số tiến tới 1/11. Sai số vẫn có thể tăng sau một đợt gieo.</p>
  </section>;
}

function OutlierExperiment() {
  const [x, setX] = useState(20);
  return <section>
    <h2>Một điểm kéo trung bình đi bao xa?</h2>
    <p>Thử với mẫu 1, 2, 3, 4, 5, 6, 7, {x}. Giữ nguyên bảy số đầu và thay số cuối.</p>
    <label>Giá trị cuối ({x}) <input type="range" min="8" max="100" value={x} onChange={e => setX(Number(e.target.value))}/></label>
    <p aria-live="polite">Trung bình = (28 + {x}) / 8 = {((28+x)/8).toLocaleString("vi-VN")}. Trung vị = (4 + 5) / 2 = 4,5. Điểm {x} {x > 12.5 ? "vượt" : "không vượt"} ngưỡng trên 12,5.</p>
    <p>Thử tăng số cuối thêm 8. Tổng tăng 8 nên trung bình tăng 1. Hai số giữa vẫn là 4 và 5, còn hai tứ phân vị ngoài vẫn là 2,5 và 6,5. Nếu điểm lớn là một quan sát thật, hãy giữ lại và giải thích vì sao trung bình khác trung vị.</p>
  </section>;
}