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
