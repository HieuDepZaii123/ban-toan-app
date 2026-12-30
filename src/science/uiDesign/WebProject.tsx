import { useState } from "react";
import type { UiLang } from "./copy.ts";
import { COLORS } from "./tokens.ts";
import "./project.css";

function escapeText(text: string) {
  return text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
}

export function WebProject({lang}: {lang: UiLang}) {
  const t = (vi: string, en: string, fr: string, ja: string) => ({vi,en,fr,ja})[lang];
  const labels = [
    t("Tên bài","Page title","Titre","タイトル"),
    t("Câu hỏi mở đầu","Opening question","Question de départ","問い"),
    t("Gợi ý ngắn","Short hint","Indice court","ヒント文"),
    t("Lời giải của bạn","Your solution","Votre solution","解答文"),
  ];
  const [fields, setFields] = useState([
    t("Lãi trên tiền lãi","Interest on interest","Des intérêts sur les intérêts","利息にも利息"),
    t("100 triệu đồng tăng 10% mỗi năm. Sau hai năm, vì sao có hơn 120 triệu?","100 million VND grows by 10% annually. Why is it worth more than 120 million after two years?","100 millions de VND augmentent de 10 % par an. Pourquoi dépasse-t-on 120 millions au bout de deux ans ?","1億ドンが毎年10%増えます。2年後に1億2千万ドンを超えるのはなぜ？"),
    t("Năm hai bắt đầu với 110 triệu đồng.","Year two starts at 110 million VND.","La deuxième année commence à 110 millions de VND.","2年目は1億1千万ドンから始まります。"),
    t("110 × 1,1 = 121 triệu. Khoản lãi năm đầu sinh thêm 1 triệu.","110 × 1.1 = 121 million. First-year interest earns another million.","110 × 1,1 = 121 millions. Les intérêts de la première année rapportent un million de plus.","1億1千万 × 1.1 = 1億2100万。初年度の利息がさらに100万ドンを生みます。"),
  ]);
  const [phone, setPhone] = useState(false);
  const [name, setName] = useState("ban-toan-01");
  const stem = name.trim().replace(/(?:\.html?)+$/i, "").replace(/[^\p{L}\p{M}\p{N} _-]+/gu, "-").trim();
  const filename = (/^(con|prn|aux|nul|com\d|lpt\d)$/i.test(stem) ? "_" : "") + (stem || "ban-toan-01") + ".html";
  const [columns, setColumns] = useState(true);
  const [dark, setDark] = useState(false);
  const mode = dark ? "night" : "day";
  const [title, question, hint, answer] = fields.map(value => escapeText(value.trim()));
  const ready = fields.every(value => value.trim());
  const html = `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<style>
body{margin:0;background:${COLORS.sheet[mode]};color:${COLORS.ink[mode]};font:1rem/1.6 system-ui;overflow-wrap:anywhere}
main{max-width:60rem;margin:auto;padding:clamp(1rem,4vw,3rem);display:grid;gap:1rem;align-items:start}
${columns ? "@media(min-width:38rem){main{grid-template-columns:1.2fr 1fr}}" : ""}
header{color:${COLORS.accent[mode]};font-weight:bold;letter-spacing:.1em}
h1{font:700 clamp(1.7rem,5vw,3rem)/1.15 Georgia,serif;margin:.5em 0}
details{background:${COLORS.accentSoft[mode]};border-radius:12px;margin-bottom:.75rem;padding:0 1rem}
summary{padding:.8rem 0;cursor:pointer;font-weight:bold}
p{margin:0;padding-bottom:1rem;white-space:pre-wrap}
</style></head><body><main>
<div><header>BÀN TOÁN / 01</header><h1>${title}</h1><p>${question}</p></div>
<div><details><summary>${t("Gợi ý","Hint","Indice","ヒント")}</summary><p>${hint}</p></details>
<details><summary>${t("Lời giải","Solution","Solution","解答")}</summary><p>${answer}</p></details></div>
</main></body></html>`;
  function download() {
    const url = URL.createObjectURL(new Blob([html], {type:"text/html;charset=utf-8"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  return <section className="uid-sec">
    <h4>{t("9. Dự án thiết kế web · Một bài toán, một trang","9. Web project · One problem, one page","9. Projet web · Un problème, une page","9. ウェブ制作実習 · 1問1ページ")}</h4>
    <p>{t("Thiết kế trang cho bạn học trên điện thoại. Thay ví dụ bằng bài của bạn, thử hai bố cục rồi mở gợi ý trong bản xem trước. Mục tiêu là đọc được đề ngay mà chưa lộ đáp án.","Design for a classmate on a phone. Replace the example, try both layouts and open the preview hint. Make the question immediately readable without revealing the answer.","Créez une page pour un camarade sur téléphone. Remplacez l’exemple, comparez les dispositions et ouvrez l’indice dans l’aperçu. La question doit être lisible sans dévoiler la réponse.","スマホで学ぶ友人のためのページです。例題を書き換え、配置を比べ、プレビューでヒントを開きましょう。答えを隠したまま問題を読めるようにします。")}</p>
    <div className="bt-project-fields">
      {labels.map((label,i) => <label key={label}>{label}
        <textarea rows={i%2 ? 3 : 2} required maxLength={i===0?90:600} value={fields[i]}
          onChange={event => setFields(fields.map((value,j)=>i===j ? event.currentTarget.value : value))}/>
      </label>)}
    </div>
    <div className="uid-seg">
      <button type="button" aria-pressed={columns} onClick={()=>setColumns(!columns)}>{t("Hai cột khi đủ rộng","Two columns when wide","Deux colonnes si possible","広い画面では2列")}</button>
      <button type="button" aria-pressed={dark} onClick={()=>setDark(!dark)}>{t("Nền tối","Dark canvas","Fond sombre","暗い背景")}</button>
      <button type="button" aria-pressed={phone} onClick={()=>setPhone(!phone)}>{t("Khung điện thoại","Phone frame","Cadre mobile","スマホ枠")}</button>
    </div>
    <div className="uid-seg" style={{alignItems:"center"}}>
      <label>{t("Tên tệp","File name","Nom du fichier","ファイル名")} <input style={{maxWidth:"100%",boxSizing:"border-box",padding:8}} maxLength={80} value={name} onChange={e=>setName(e.currentTarget.value)}/></label>
      <button type="button" className="pay-btn" disabled={!ready} onClick={download}>{t("Tải file HTML","Download HTML","Télécharger la page HTML","HTML を保存")}</button>
      <code>{filename}</code>
    </div>
    <iframe title={t("Xem trước bài tự thiết kế","Project preview","Aperçu du projet","作品プレビュー")} sandbox="" className="bt-project-preview" style={{width:phone?"min(100%, 360px)":"100%"}} srcDoc={html}/>
    <details className="uid-quiz"><summary>{t("Xem mã HTML và CSS","Inspect HTML and CSS","Voir le HTML et le CSS","HTML と CSS を見る")}</summary>
      <pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}><code>{html}</code></pre>
    </details>
    <p className="uid-muted">{ready ? t("Trước khi tải, kiểm tra chữ dài có xuống dòng và dùng Tab rồi Enter để mở lời giải. Nội dung chưa tải sẽ mất khi rời bài hoặc đổi ngôn ngữ.","Check long text wraps and open the solution with Tab and Enter. Download before leaving or changing language to keep your work.","Vérifiez les retours à la ligne et ouvrez la solution avec Tab puis Entrée. Téléchargez avant de quitter ou de changer de langue.","長文の折り返しと Tab・Enter での解答表示を確認し、移動や言語変更の前に保存してください。") : t("Điền đủ bốn ô để tải trang.","Complete all four fields to download.","Remplissez les quatre champs.","4項目すべてを入力してください。")}</p>
  </section>;
}
