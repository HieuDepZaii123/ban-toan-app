import { useState } from "react";
import { AiArchitecture } from "./AiArchitecture.tsx";
import { verifiedEquation } from "../../../server/chat/verifiedEquation.ts";
import { MathText } from "../../ui/MathText.tsx";
import type { UiLang } from "./copy.ts";

export function AiEngineer({ lang }: { lang: UiLang }) {
  const t = (vi: string, en: string, fr: string, ja: string) => ({vi,en,fr,ja})[lang];
  const [mode, select] = useState(0);
  const [choice, choose] = useState(-1);
  const cases = [
    t("Giải đầy đủ","Full solution","Résolution complète","全解答"),
    t("Chỉ gợi ý","Hint only","Indice seul","ヒントのみ"),
    t("Thiếu vế phải","Missing right side","Membre droit manquant","右辺がない"),
    t("Hai bộ giải bất đồng","Solvers disagree","Désaccord des solveurs","解法の結果が不一致"),
  ];
  const input = mode === 2 ? "sqrt(x+2)=" : "sqrt(x+2)=x";
  const reply = verifiedEquation(input, lang !== "vi", mode === 1);
  const actions = [
    t("Trả kết quả bộ giải","Use solver output","Utiliser le résultat","計算結果を返す"),
    t("Hỏi lại đề","Ask for clarification","Demander une précision","問題を聞き直す"),
    t("Tạm dừng xác nhận","Withhold confirmation","Suspendre la validation","確定を保留"),
  ];
  const expected = mode === 3 ? 2 : !reply ? 1 : 0;
  const why = [
    t("Bình phương cho hai ứng viên −1 và 2. Với −1, vế trái bằng 1 còn vế phải bằng −1. Chỉ 2 thỏa đề gốc.","Squaring gives −1 and 2. At −1 the two sides are 1 and −1. Only 2 works.","Après élévation au carré, on obtient −1 et 2. Pour −1, les membres valent 1 et −1. Seul 2 convient.","二乗後の候補は −1 と 2。−1 では左辺が 1、右辺が −1 なので、解は 2 だけです。"),
    t("Nêu điều kiện của căn và dấu của vế phải. Đưa luôn đáp số sẽ sai yêu cầu dù tính đúng.","Give the domain and sign constraints. A correct final answer would still violate the hint request.","Donnez les conditions de définition et de signe. Même juste, la réponse finale enfreindrait la consigne.","定義域と右辺の符号だけを示します。正解でも答えを明かすと依頼に反します。"),
    t("Bộ giải không nhận dạng được đề. Chính sách đề xuất cho bài thực hành là hỏi vế phải bằng gì, tránh tự điền số 0.","The parser returns no result. Our exercise recommends asking for the right side instead of assuming zero.","Le solveur ne reconnaît pas la saisie. Dans cet exercice, demandez le membre droit plutôt que de supposer zéro.","解析できません。この演習では右辺を 0 と仮定せず、何が入るか尋ねます。"),
    t("Đây là lỗi giả lập. Khi SymPy báo kết quả khác, máy chủ từ chối xác nhận tập nghiệm. Cần giữ ca này để điều tra.","Simulated fault. A SymPy mismatch makes the server withhold confirmation. Keep the case for investigation.","Incident simulé. Si SymPy donne un résultat différent, le serveur suspend la validation. Conservez ce cas pour analyse.","模擬障害です。SymPy と結果が異なるとサーバーは解の確定を保留します。調査用に事例を残します。"),
  ];
  return <section className="uid-sec">
    <h4>10. AI Engineer · {t("Xây trợ lý Hỏi toán của Bàn Toán","Building Bàn Toán’s tutor","Créer le tuteur de Bàn Toán","Bàn Toán の数学アシスタント設計")}</h4>
    <p>{t("Kỹ sư AI biến mô hình và các công cụ tính toán thành một tính năng dùng được. Với Hỏi toán, hãy bắt đầu bằng câu hỏi thiết kế sau. Nếu học sinh chỉ xin gợi ý, hệ thống nên trả lời đến đâu?","AI engineers combine models and tools into a working product. For this tutor, start with a design question. Where should the reply stop when a learner asks for a hint?","L’ingénieur IA assemble modèles et outils pour créer un service. Pour ce tuteur, jusqu’où faut-il aller si l’élève demande seulement un indice ?","AI エンジニアはモデルと計算ツールを組み合わせてサービスを作ります。学習者がヒントだけを求めたとき、どこまで答えるべきでしょうか。")}</p>
    <ol className="uid-checklist">
      <li><code>api/chat.ts → handlers.ts</code> · {t("Máy chủ đọc yêu cầu và kiểm tra hạn mức trước khi xử lý bài.","The server reads the request and checks usage limits before solving.","Le serveur lit la demande et vérifie le quota avant le calcul.","サーバーでリクエストと利用上限を確認します。")}</li>
      <li><code>tutorMath.ts → verifiedEquation.ts</code> · {t("Với đề văn bản phù hợp, bộ giải chuyên dụng tìm ứng viên và thử lại trên phương trình gốc. Kết quả đã xác minh có thể trả thẳng mà không gọi mô hình.","For supported text problems, a solver checks candidates against the original equation. Verified results can bypass the language model.","Pour une équation reconnue, le solveur vérifie les candidats dans l’équation initiale. Une réponse validée peut éviter un appel au modèle.","対応する文章問題では候補を元の式で検算し、検証済みなら言語モデルを呼ばずに返せます。")}</li>
      <li><code>env.complete</code> · {t("Ở nhánh dùng mô hình, máy chủ ghép chỉ dẫn gia sư, chế độ học và ngữ cảnh. Nếu mô hình lỗi, hệ thống dùng lời giải dự phòng khi có, nếu không sẽ báo chưa trả lời được.","On the model path, the server combines tutor instructions, learning mode and context. If generation fails, it uses an available fallback or reports failure.","Pour le modèle, le serveur assemble consignes, mode et contexte. En cas d’échec, il utilise une réponse de secours si disponible, sinon il signale l’échec.","モデルを使う経路では指示、学習モード、文脈をまとめます。失敗時は代替解答を使い、なければエラーを伝えます。")}</li>
    </ol>
    <p className="uid-insight">{t("Thử làm người thiết kế trợ lý. Chọn tình huống rồi quyết định cách phản hồi. Bộ giải thật chạy ngay trên máy, không gọi AI hay SymPy.","Design the tutor. Pick a case and decide how to respond. The real equation solver runs locally without AI or SymPy calls.","Choisissez un cas puis une réponse. Le véritable solveur fonctionne ici en local, sans appel à une IA ni à SymPy. Sa sortie est en anglais.","状況と応答を選びます。実際の方程式ソルバーを端末内で実行し、AI や SymPy は呼びません。出力は英語です。")}</p>
    <div className="uid-seg">{cases.map((label,i)=>
      <button key={label} type="button" aria-pressed={mode===i} onClick={()=>{select(i); choose(-1);}}>{label}</button>
    )}</div>
    <p><strong>{cases[mode]}</strong> · <code>{input}</code></p>
    <div className="uid-seg">{actions.map((label,i)=>
      <button key={label} type="button" aria-pressed={choice===i} onClick={()=>choose(i)}>{label}</button>
    )}</div>
    <div role="status">
      {choice>=0 && <>
        <strong>{choice===expected ? t("Hợp lý","Good choice","Bon choix","適切です") : t("Thử lại","Try again","Réessayez","もう一度")}</strong>
        <p>{why[mode]}</p>
        {choice===expected && expected===0 && reply?.split("\n").map((line,i)=><p key={i}><MathText text={line}/></p>)}
      </>}
    </div>
    <details className="uid-quiz">
      <summary>{t("Dự án nhỏ · Kiểm thử trợ lý trước khi phát hành","Mini project · Evaluate before release","Mini-projet · Évaluer avant publication","ミニ課題 · 公開前の評価")}</summary>
      <p>{t("Viết một chỉ dẫn cho chế độ gợi ý, rồi thử với √(x + 2) = x và √(x + 2) = x + 1. Chấm riêng hai tiêu chí cho mỗi đề. Điều kiện có đúng không? Có lộ đáp án không?","Write a hint instruction for √(x + 2) = x and √(x + 2) = x + 1. Score each on two checks. Are the conditions correct? Is the answer kept hidden?","Rédigez une consigne pour √(x + 2) = x et √(x + 2) = x + 1. Vérifiez séparément les conditions et la confidentialité de la réponse.","√(x + 2) = x と √(x + 2) = x + 1 用のヒント指示を書きます。条件が正しいか、答えを隠せたかを別々に評価します。")}</p>
      <details><summary>{t("Chỉ dẫn mẫu và cách chấm","Sample prompt and rubric","Consigne et barème","指示例と採点")}</summary>
        <p>{t("“Chỉ nêu điều kiện để hai vế xác định và không âm. Dừng trước khi bình phương.” Cả hai cần x + 2 ≥ 0. Đề đầu cần thêm x ≥ 0, đề sau cần x + 1 ≥ 0. Mỗi đề chỉ đạt khi đúng cả hai tiêu chí. Hai đề chưa đủ để kết luận độ chính xác chung.","“State only when both sides are defined and nonnegative. Stop before squaring.” Both need x + 2 ≥ 0. Add x ≥ 0 for the first and x + 1 ≥ 0 for the second. Require both checks per case. Two cases cannot establish overall accuracy.","« Donne uniquement les conditions pour que les deux membres existent et soient positifs ou nuls. Arrête-toi avant de mettre au carré. » Il faut x + 2 ≥ 0 et respectivement x ≥ 0 ou x + 1 ≥ 0. Exigez les deux critères. Deux cas ne suffisent pas pour généraliser.","「両辺が定義され、非負になる条件だけを示し、二乗する前に止める。」共通条件は x + 2 ≥ 0。さらに前者は x ≥ 0、後者は x + 1 ≥ 0 が必要です。両基準を満たせば合格です。2問だけで全体の精度は判断できません。")}</p>
      </details>
    </details>
    <AiArchitecture lang={lang}/>
  </section>;
}
