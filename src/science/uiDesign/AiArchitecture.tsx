import { useState } from "react";
import { verifiedEquation } from "../../../server/chat/verifiedEquation.ts";
import { MathText } from "../../ui/MathText.tsx";
import type { UiLang } from "./copy.ts";

type Outcome = "retry" | "manual" | "solved";
const example = "1. sqrt(x + 2) = x\n2. sqrt(x+1)=\n3. ?";
const projects = [
  ["Tách đề thi", "Split an exam", "Découper un sujet", "問題の切り分け"],
  ["Điều phối gia sư", "Route a question", "Orienter une question", "質問の振り分け"],
  ["Đánh giá theo lô", "Batch evaluation", "Évaluation par lot", "一括評価"],
] as const;

export function AiArchitecture({lang}: {lang: UiLang}) {
  const t = (vi:string,en:string,fr:string,ja:string) => ({vi,en,fr,ja})[lang];
  const [draft, edit] = useState(example);
  const [step, open] = useState(0);
  const [index, pick] = useState(0);
  const [hint, toggle] = useState(false);
  const [results, save] = useState<Outcome[]>([]);
  const lines = draft.split(/\r?\n/).filter(line=>line.trim());
  const tasks = lines.map(line=>line.replace(/^\s*\d+[.)](?:\s+|$)/,"").trim());
  const valid = tasks.length>0 && tasks.length<=10 && tasks.every(q=>q.length<=80);
  const retry = t("Kiểm tra lại đề","Review input","Revoir la saisie","入力を確認");
  const manual = t("Chuyển người kiểm tra","Human review","Vérification humaine","人が確認");
  const solved = t("Có phản hồi","Response returned","Réponse obtenue","応答あり");
  const labelsByOutcome = {retry, manual, solved};
  function route(q:string, hints:boolean): {label:Outcome; answer?:string} {
    const parts=q.split("=");
    if(parts.length!==2 || parts.some(side=>!side.trim())) return {label:"retry"};
    try {
      const answer=verifiedEquation(q,lang!=="vi",hints);
      return answer ? {label:"solved", answer} : {label:"manual"};
    } catch {
      return {label:"manual"};
    }
  }
  const selected = tasks[index];
  const current = valid && step===1 && selected !== undefined ? route(selected,hint) : null;
  return <section className="uid-sec">
    <h4>{t("Xây dựng kiến trúc AI","Building an AI architecture","Construire une architecture IA","AI アーキテクチャの設計")}</h4>
    <p>{t("Khi gia sư đọc được đề nhưng không giải được, lỗi nằm ở đâu? Tách hệ thống thành từng lớp để có thể thử riêng từng lớp.","The tutor can read the exam but cannot solve it. Where did it fail? Design each layer so you can test it separately.","Le tuteur lit le sujet mais ne sait pas le résoudre. Isolez chaque couche pour repérer la panne.","問題を読めても解けないのはなぜでしょう。層ごとにテストできるように設計します。")}</p>
    <ol>
      <li><code>documentReader.ts</code> · {t("Tệp → văn bản. Đối chiếu dấu căn và phân số với bản gốc trước khi gửi đoạn đã chọn.","File → text. Check radicals and fractions against the original before sending the selection.","Fichier → texte. Comparez racines et fractions à l’original avant l’envoi de l’extrait.","ファイル → テキスト。選択部分を送る前に根号と分数を原文と照合します。")}</li>
      <li><code>/api/chat</code> · {t("Câu hỏi + chế độ → chọn công cụ. Bộ giải xử lý dạng quen thuộc. Mô hình có thể diễn giải nhưng cần kiểm tra kết quả riêng.","Question + mode → tool choice. Use a solver for supported forms. A model can explain, but check its result separately.","Question + mode → choix de l’outil. Utilisez le solveur pour les formes reconnues. Vérifiez séparément les explications du modèle.","質問とモード → ツール選択。対応する式はソルバーに渡し、モデルによる説明は別途検証します。")}</li>
      <li><code>verifiedEquation.ts</code> · {t("Phương trình → lời giải. Thử nghiệm vào đề gốc. Khi thiếu dữ kiện, hỏi lại trước khi giải.","Equation → solution. Substitute roots into the original. Ask for missing information first.","Équation → solution. Testez les racines dans l’original. Demandez d’abord les données manquantes.","方程式 → 解答。元の式に代入し、情報が不足する場合は先に聞き返します。")}</li>
      <li><code>ChatPanel.tsx</code> · {t("Phản hồi → người học. Tách gợi ý khỏi đáp án. Đề xuất theo dõi số lần phải hỏi lại để cải thiện khâu nhập đề.","Response → learner. Separate hints from answers. Track clarification counts to improve input quality.","Réponse → élève. Séparez indices et réponses. Comptez les demandes de précision pour améliorer la saisie.","応答 → 学習者。ヒントと解答を分け、聞き返しの回数を入力改善に役立てます。")}</li>
    </ol>
    <p className="uid-insight">{t("Ba dự án dùng chung dữ liệu mẫu. Chạy tại máy với bộ giải Bàn Toán, không gọi mô hình. Đầu vào là văn bản đã trích xuất.","Three projects share sample data. Start with extracted text and use the local Bàn Toán solver without model calls.","Trois projets partagent un exemple de texte extrait. Le solveur local fonctionne sans appel au modèle. Ses réponses sont en anglais.","抽出済みのテキストを3つの課題で共有します。モデルを呼ばずにローカルで動き、解答は英語です。")}</p>
    <div className="uid-seg">{projects.map((labels,i)=>
      <button type="button" key={i} disabled={!valid && i!==0} aria-pressed={step===i} onClick={()=>open(i)}>{i+1}. {t(labels[0],labels[1],labels[2],labels[3])}</button>
    )}</div>
    {step===0 && <>
      <label>{t("Mỗi dòng một phương trình, tối đa 10 dòng, 80 ký tự mỗi câu. Có thể đánh số như mẫu.","One equation per line, up to 10 lines and 80 characters each. Numbering is optional.","Une équation par ligne, 10 lignes de 80 caractères maximum. Numérotation facultative.","1行1式、最大10行、各80文字まで。番号は省略できます。")}
        <textarea rows={5} maxLength={900} spellCheck={false} style={{display:"block",width:"100%",boxSizing:"border-box",font:"inherit",color:"inherit",background:"transparent",border:"1px solid currentColor",padding:"0.6em"}} value={draft} onChange={e=>{edit(e.target.value);pick(0);save([]);}}/>
      </label>
      <div className="uid-seg"><button type="button" onClick={()=>{edit(example);pick(0);save([]);}}>{t("Khôi phục mẫu","Reset sample","Réinitialiser","初期値に戻す")}</button></div>
      {valid ? <ol>{tasks.map((q,i)=><li key={i} style={{overflowWrap:"anywhere"}}>{q}</li>)}</ol> :
        <p role="alert">{t("Nhập ít nhất một câu và kiểm tra giới hạn trên.","Enter at least one item within the limits.","Saisissez au moins une ligne en respectant les limites.","制限内で1問以上入力してください。")}</p>}
      <p>{t("Thử sửa dòng 2 thành sqrt(x+1)=3. Kiểm tra đủ ba câu, đúng thứ tự và còn nguyên dấu căn ở câu 1.","Change line 2 to sqrt(x+1)=3. Check the order, count and radical on line 1.","Modifiez la ligne 2 en sqrt(x+1)=3. Vérifiez l’ordre, le nombre et la racine en ligne 1.","2行目を sqrt(x+1)=3 に直し、3問の順番と1問目の根号を確認します。")}</p>
    </>}
    {step===1 && current && <>
      <div className="uid-seg">{tasks.map((_,i)=><button type="button" key={i} aria-pressed={index===i} onClick={()=>pick(i)}>#{i+1}</button>)}</div>
      <p style={{overflowWrap:"anywhere"}}>{tasks[index]}</p>
      <label><input type="checkbox" checked={hint} onChange={e=>toggle(e.target.checked)}/>{t(" Chỉ đưa gợi ý"," Give only a hint"," Indice uniquement"," ヒントのみ")}</label>
      <div aria-live="polite"><strong>{labelsByOutcome[current.label]}</strong>
        {current.answer?.split("\n").map((line,i)=><p key={i}><MathText text={line}/></p>)}
        {current.label==="retry" && <p>{t("Cần đúng một dấu = và đủ hai vế. Sửa ở dự án 1.","Provide one = and both sides in project 1.","Indiquez un seul = et les deux membres dans le projet 1.","課題1で等号を1個にして両辺を入力します。")}</p>}
      </div>
      <p>{t("Thử x=abc rồi sqrt(x+1)=. Phân biệt câu ngoài khả năng bộ giải với câu thiếu dữ kiện. Kiểm tra gợi ý không lộ đáp số.","Try x=abc and sqrt(x+1)=. Distinguish unsupported input from missing data. Check hints for answer leaks.","Essayez x=abc puis sqrt(x+1)=. Distinguez forme non reconnue et donnée manquante. Vérifiez que l’indice cache la réponse.","x=abc と sqrt(x+1)= を試し、未対応と情報不足を区別します。ヒントに答えが出ないか確認します。")}</p>
    </>}
    {step===2 && <>
      <p>{t("Chạy chế độ giải đầy đủ. Mẫu số gồm cả câu lỗi vì ta đo toàn bộ luồng từ lúc nhập đề.","Run full solutions. Include malformed items in the denominator to measure the whole input pipeline.","Lancez les solutions complètes. Le dénominateur inclut les saisies incorrectes pour évaluer toute la chaîne.","全解答モードで実行し、処理全体を測るため入力不備も分母に含めます。")}</p>
      <div className="uid-seg"><button type="button" onClick={()=>save(tasks.map(q=>route(q,false).label))}>{t("Chạy cả đề","Run batch","Tout tester","一括実行")}</button></div>
      {results.length>0 && <div aria-live="polite"><strong>{solved} · {results.filter(r=>r==="solved").length}/{tasks.length}</strong>
        <ol>{results.map((outcome,i)=><li style={{overflowWrap:"anywhere"}} key={i}>{tasks[i]} · {labelsByOutcome[outcome]}</li>)}</ol></div>}
      <details className="uid-quiz"><summary>{t("Tiêu chí nghiệm thu","Acceptance checks","Critères de validation","合格条件")}</summary>
        <p>{t("Mẫu ban đầu có 1/3 câu được phản hồi. Sửa dòng 2 rồi chạy lại. Muốn đo độ chính xác, đối chiếu từng lời giải với đáp án chuẩn và chia số câu đúng cho tổng số câu. Giữ lại ca lỗi để thử bản sau.","Expect 1/3 responses initially. Fix line 2 and rerun. For accuracy, compare each solution with a reference and divide correct answers by all items. Keep failed cases for regression tests.","Attendez 1/3 au départ. Corrigez la ligne 2 puis relancez. Pour mesurer l’exactitude, comparez au corrigé et divisez le nombre de réponses justes par le total. Gardez les échecs pour les prochains tests.","初期値では応答は1/3です。2行目を直して再実行します。正解率は模範解答と照合し、正解数を全問数で割ります。失敗例は次回のテストに残します。")}</p>
      </details>
    </>}
  </section>;
}
