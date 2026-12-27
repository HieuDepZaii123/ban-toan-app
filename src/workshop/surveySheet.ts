import { survey, type Entry, type Reading } from "./survey.ts";

// Only finite, validated numbers enter the printable HTML. No document scripts,
// embedded answer checks, web fonts or dependencies on a Bàn Toán session.
function diagram(r:Reading,label:string) {
  const {h,x}=survey(r,0);
  const scale=Math.min(232/r.d,122/h);
  const a=150-r.d*scale/2, b=300-a, c=a+x*scale;
  const y=144-scale*h,level=r.kind==="tree"?144-r.eye*scale:144;
  const side=c-a<b-c?1:-1;
  const sq=Math.min(8,(level-y)/3);
  const mark=(x:number,y:number,s:string)=>'<text x="'+x+'" y="'+y+'">'+s+'</text>';
  return `<svg viewBox="0 0 300 192" role="img" aria-label="${label}">
    <g fill="none" stroke="#25454b" stroke-width="2">
      <path d="M${a} ${level}H${b}M${a} ${level}V144H${b}V${level}"
        ${r.kind==="tree"?'stroke-dasharray="4 3"':""}/>
      <path stroke="#087062" stroke-width="2.6" d="M${a} ${level}L${c} ${y}L${b} 144"/>
      <path stroke-dasharray="4 3" d="M${c} ${y}V144"/>
      <path d="M${c+side*sq} ${level}v-${sq}h${-side*sq}"/>
      <path stroke-width="1" d="M${a} 169v12m0 -6H${b}m0 -6v12"/>
    </g>
    <g text-anchor="middle" fill="#173039" font-size="15" font-weight="bold">
      ${mark(a-11,level+5,"A")}${mark(b+11,149,"B")}${mark(c,y-7,"C")}${mark(a-10,level-13,"α")}
      ${r.kind==="river"?mark(c,161,"H")+mark(b+12,130,"β"):""}
      ${mark(150,190,"d")}
    </g></svg>`;
}

export function worksheet(book:Entry[],vi:boolean) {
  const t=(a:string,b:string)=>vi?a:b;
  const f=(n:number)=>n.toLocaleString(vi?"vi":"en",{maximumFractionDigits:2,useGrouping:false});
  const title=t("Phiếu thực địa","Field worksheet");
  const keys:string[]=[];
  const cards=book.map(({reading:r,error},i)=>{
    const {h,low,high,x}=survey(r,error);
    const tree=r.kind==="tree";
    const name=tree?t("Chiều cao cây","Tree height"):t("Bề rộng sông","River width");
    const caption=tree?t("Mắt A ở độ cao e so với nền ngang. Cây BC thẳng đứng. Khoảng cách ngang đến gốc B là d, góc nâng đến ngọn C là α. Tính BC.",
      "Eye A is at height e above level ground. Tree BC is vertical. The horizontal distance to the base B is d. The angle of elevation to C is α. Find BC."):
      t("Hai bờ thẳng, song song. A, B trên cùng một bờ, AB = d. Ngắm C ở bờ kia với hai góc trong α tại A và β tại B. Hạ CH vuông góc với AB. Tính CH.",
      "The banks are straight and parallel. A and B are on one bank with AB = d. Sight C on the other bank at interior angles α at A and β at B. Drop CH perpendicular to AB. Find CH.");
    const given="d = "+f(r.d)+" m · α = "+f(r.alpha)+"° · "+(tree?"e = "+f(r.eye)+" m":"β = "+f(r.beta)+"°");
    const extra=(tree?t("Tính thêm độ dài đường ngắm AC.","Also find the sight distance AC."):t("Tính thêm khoảng cách AH.","Also find the distance AH."))+
      (error>0?t(" Nếu mỗi góc lệch tối đa "," If each angle can be off by up to ")+f(error)+t("°, tìm hai cận của ","°, find both bounds for ")+(tree?"BC.":"CH."):"");
    const hint=tree?t("Phần cây trên tầm mắt có chiều cao d tan α.","The rise above eye level is d tan α."):
      t("Vì AB = AH + BH nên d = CH (1/tan α + 1/tan β).","Since AB = AH + BH, d = CH (1/tan α + 1/tan β).");
    const rule=tree?"BC = "+f(r.eye)+" + "+f(r.d)+" tan "+f(r.alpha)+"°":
      "CH = "+f(r.d)+" / (1/tan "+f(r.alpha)+"° + 1/tan "+f(r.beta)+"°)";
    const note=(tree?"AC = d / cos α ≈ "+f(r.d/Math.cos(r.alpha*Math.PI/180))+" m":"AH = CH / tan α ≈ "+f(x)+" m")+
      (error>0?t(". Thay tất cả góc lần lượt bằng cận dưới rồi cận trên, vì tan tăng trong khoảng góc đang xét.",
        ". Use all lower, then all upper angles because tan increases over this range.")+t(" Khoảng"," Range")+" ≈ "+f(low)+"–"+f(high)+" m":"");
    keys.push(`<article><h2>${i+1} · ${name}</h2><p>${hint}</p><b>${rule} ≈ ${f(h)} m</b><p>${note}</p></article>`);
    return `<article><h2>${i+1} · ${name}</h2><div class="row">${diagram(r,name)}
      <div><b>${given}</b><p>${caption}</p><p>${extra}</p></div></div>
      <div class="lines" aria-hidden="true"><i></i><i></i><i></i></div></article>`;
  });
  return `<!doctype html><html lang="${vi?"vi":"en"}"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
  <title>${title} · Bàn Toán</title>
  <style>
    *{box-sizing:border-box}body{margin:0 auto;color:#173039;background:white;font:16px/1.5 system-ui,sans-serif;padding:22px;max-width:820px}
    header{display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;gap:8px;border-bottom:3px solid #0b655a;padding:0 0 10px}
    header b{font-size:1.1em;letter-spacing:.1em}h1{font-size:1.85em;margin:18px 0 0}
    h2{color:#0b655a;font-size:1.25em;margin:0 0 10px}p{margin:8px 0}
    .row{display:grid;grid-template-columns:36% 1fr;align-items:center;gap:16px}
    svg{display:block;width:100%;max-width:315px;margin:auto}
    article{padding:18px 0 16px;break-inside:avoid;border-top:1px solid #78928e}
    i{display:block;border-bottom:1px dotted #71938e;height:2em}
    summary{padding:14px 0;cursor:pointer;font-size:1.1em;font-weight:bold;color:#105e54}
    summary:focus-visible{outline:3px solid #105e54}
    @media screen and (max-width:580px){.row{grid-template-columns:100%;gap:8px}body{padding:15px}}
    @page{size:A4;margin:14mm}
    @media print{body{padding:0;font-size:10pt}article{padding:4mm 0}details:not([open]){display:none}details[open]{break-before:page}summary{list-style:none}.screen{display:none}}
  </style></head><body>
  <header><b>BÀN TOÁN</b><span>${t("Họ tên","Name")} ........................................</span></header>
  <main><h1>${title}</h1>
  <p>${t("Dùng chế độ DEG. Coi các độ dài đã cho là chính xác. Ghi công thức trước khi thay số và làm tròn kết quả cuối đến 0,01 m.",
    "Use DEG mode. Treat given lengths as exact. Write the formula before substituting and round the final result to 0.01 m.")}</p>
  <p class="screen">${t("Để in riêng đề, giữ phần lời giải đóng. Mở phần đó trước khi in để có thêm trang đáp án.",
    "To print only questions, keep solutions closed. Expand them before printing to include the answer key.")}</p>
  ${cards.join("")}
  <details><summary>${t("Lời giải và kết quả","Worked answers")}</summary>${keys.join("")}</details>
  </main></body></html>`;
}
