import { useState } from "react";
import type { UiLang } from "./copy.ts";
import "./webApp.css";

export function WebAppLesson({lang}: {lang: UiLang}) {
  const [mobile, setMobile] = useState(false);
  const [step, setStep] = useState(0);
  const t = (vi:string,en:string,fr:string,ja:string) => ({vi,en,fr,ja})[lang];
  const labels = [
    t("Xem gợi ý","Show hint","Voir l’indice","ヒントを見る"),
    t("Tính số dư","Calculate balance","Calculer le solde","残高を計算"),
    t("Xem đáp số","Reveal answer","Voir la réponse","答えを見る"),
    t("Làm lại","Restart","Recommencer","最初から"),
  ];
  return <section className="uid-sec">
    <h4>{t("7. Thiết kế web/app từ màn hình luyện tập của Bàn Toán","7. Web and app design with Bàn Toán’s practice screen","7. Concevoir un site et une appli avec les exercices de Bàn Toán","7. Bàn Toán の練習画面から学ぶウェブ・アプリ設計")}</h4>
    <p>{t("Người học đang bí ở một bước nhưng vẫn muốn tự giải. Hãy để đề bài luôn hiện, chỉ mở từng gợi ý khi được yêu cầu. Thử mở gợi ý rồi đổi bố cục bên dưới.","A learner is stuck but wants to finish independently. Keep the question visible and reveal help on demand. Open a hint, then switch layouts.","L’élève bloque mais souhaite finir seul. Gardez la question visible et dévoilez les indices à la demande. Affichez un indice puis changez de disposition.","自力で解きたい人のために、問題文を残したまま必要なヒントだけを表示します。ヒントを開いてからレイアウトを切り替えてみましょう。")}</p>
    <div className="uid-seg">
      <button type="button" aria-pressed={!mobile} onClick={()=>setMobile(false)}>{t("Web rộng","Wide web","Écran large","ワイド画面")}</button>
      <button type="button" aria-pressed={mobile} onClick={()=>setMobile(true)}>{t("App di động","Mobile app","Appli mobile","スマホアプリ")}</button>
    </div>
    <div className="uid-prototype" data-mobile={mobile}>
      <div>
        <strong>{t("Tài chính › Lãi kép","Finance › Compound interest","Finance › Intérêts composés","金融 › 複利")}</strong>
        <p>{t("Gửi 100 triệu đồng, lãi 10% mỗi năm, nhập lãi vào gốc cuối năm. Sau hai năm có bao nhiêu triệu đồng?","Deposit 100 million VND at 10% compounded annually. How many millions of VND after two years?","On place 100 millions de VND à 10 % par an avec capitalisation annuelle. Combien de millions après deux ans ?","1億ドンを年利10%の年複利で預けます。2年後の残高は何百万ドンですか？")}</p>
      </div>
      <div>
        <div aria-live="polite" aria-atomic="true">
          <strong>{t("Tiến độ","Progress","Progression","進捗")} · {step}/3</strong>
          {step>=1 && <p>{t("Mỗi năm nhân số dư đầu năm với 1,1.","Multiply each opening balance by 1.1.","Multipliez le solde initial de chaque année par 1,1.","毎年、年初の残高を1.1倍します。")}</p>}
          {step>=2 && <p>100 × 110% = 110 → 110 × 110% = ?</p>}
          {step===3 && <p><b>{t("121 triệu đồng","121 million VND","121 millions de VND","1億2,100万ドン")}</b></p>}
        </div>
        <button type="button" className="pay-btn" onClick={()=>setStep((step+1)%4)}>{labels[step]}</button>
      </div>
    </div>
    <p><code>ScienceStudy.tsx</code> · {t("Trang thật cho chọn cấp độ. Bản mẫu thu gọn giữ tên chủ đề cạnh đề bài để người học biết mình đang ở đâu.","The full page offers level selection. This prototype keeps the topic beside the question for orientation.","La page propose plusieurs niveaux. La maquette garde le thème près de la question pour situer l’élève.","実際のページではレベルを選べます。試作画面では問題のそばに単元名を残します。")}</p>
    <p><code>ScienceExercise.tsx</code> · {t("Bài thật có nút xem thẳng lời giải. Bản mẫu thử một nút đổi theo bước để tiết kiệm chỗ, đổi lại người muốn kiểm tra nhanh phải bấm ba lần.","The original offers a solution shortcut. One changing button saves space here but takes three taps to check an answer.","L’original permet de voir directement la solution. Ici, un bouton évolutif gagne de la place mais impose trois appuis pour vérifier le résultat.","実際の練習では解答を直接表示できます。試作ではボタンを一つに絞り、省スペースと引き換えに答えまで3回押す必要があります。")}</p>
    <details className="uid-quiz">
      <summary>{t("Bài thiết kế · Vì sao đổi bố cục mà gợi ý vẫn còn?","Design exercise · Why does the hint survive a layout change?","Exercice · Pourquoi l’indice reste-t-il visible après le changement ?","設計演習 · 配置を変えてもヒントが残る理由は？")}</summary>
      <p>{t("Tìm hai biến mobile và step trong WebAppLesson.tsx.","Find mobile and step in WebAppLesson.tsx.","Repérez mobile et step dans WebAppLesson.tsx.","WebAppLesson.tsx の mobile と step に注目しましょう。")}</p>
      <details><summary>{t("Xem giải thích","Explanation","Explication","解説")}</summary>
        <p>{t("Đổi mobile chỉ thay cách xếp cột bằng CSS. Cùng một thành phần giữ step nên không mất tiến độ. Thử đổi lại màn hình rộng rồi bấm Làm lại sau khi xem đáp số để kiểm tra lúc nào step về 0.","Changing mobile only rearranges CSS columns. The same component retains step. Switch back to wide view, reveal the answer and press Restart to verify when step returns to zero.","Changer mobile modifie seulement les colonnes CSS. Le même composant conserve step. Revenez à l’écran large, affichez la réponse puis recommencez pour vérifier le retour à zéro.","mobile の変更は CSS の列配置だけに影響します。同じ部品が step を保持します。ワイド画面に戻し、答えを見てから「最初から」でゼロに戻ることを確認しましょう。")}</p>
      </details>
    </details>
  </section>;
}
