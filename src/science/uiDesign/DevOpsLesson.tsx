import { useState } from "react";
import type { UiLang } from "./copy.ts";

const commands = ["npm ci", "npm run lint", "npm run test:content", "npm run test:ui", "npm run build"];

export function DevOpsLesson({ lang }: { lang: UiLang }) {
  const t = (vi: string, en: string, fr: string, ja: string) => ({ vi, en, fr, ja })[lang];
  const [scenario, choose] = useState(0);
  const [ran, run] = useState(false);
  const [restored, restore] = useState(false);
  const cases = [
    t("Mất gợi ý khi đổi bố cục", "Hint lost on resize", "Indice perdu au redimensionnement", "画面切替でヒントが消える"),
    t("Bản dựng thiếu cấu hình bảo vệ", "Missing protection headers", "En-têtes de protection absents", "保護ヘッダーがない"),
    t("Trang lỗi sau phát hành", "Page fails after release", "Page en panne après publication", "公開後にページ障害"),
    t("Bản sửa ổn định", "Stable fix", "Correctif stable", "安定した修正版"),
  ];
  const stop = [3, 4, 6, 7][scenario]!;
  const stages = [...commands, t("Phát hành", "Release", "Publication", "公開"), t("Kiểm tra trang thật", "Live check", "Vérification en ligne", "本番確認")];
  const notes = [
    t("Cài đúng thư viện theo tệp khóa", "Install locked dependencies", "Installer les versions verrouillées", "固定した依存関係を導入"),
    t("Rà lỗi mã", "Check code", "Analyser le code", "コード検査"),
    t("Kiểm tra nội dung", "Test content", "Tester le contenu", "教材テスト"),
    t("Thử thao tác giao diện", "Test interactions", "Tester les interactions", "操作テスト"),
    t("Tạo và kiểm tra bản dựng", "Build and verify output", "Générer et vérifier le site", "ビルドと成果物の検査"),
    "B → production", "/",
  ];
  const feedback = [
    t("Dừng trước khi dựng. Kiểm tra xem đổi bố cục có tạo lại thành phần và đặt step về 0 hay không. Sửa rồi chạy lại bài thử giữ gợi ý.", "Build skipped. Check whether switching layouts remounts the component and resets step. Fix it and rerun the hint test.", "Compilation ignorée. Vérifiez si changer de disposition recrée le composant et remet step à zéro. Corrigez puis retestez.", "ビルドを中止。配置変更で部品が再生成され step が初期化されるか調べ、修正後に再テストします。"),
    t("Đối chiếu vercel.json với scripts/security-build.ts. Khôi phục cấu hình bị thiếu rồi dựng lại trước khi phát hành.", "Compare vercel.json with scripts/security-build.ts. Restore missing headers and rebuild before release.", "Comparez vercel.json à scripts/security-build.ts. Rétablissez les en-têtes puis reconstruisez avant publication.", "vercel.json と scripts/security-build.ts を照合し、ヘッダーを復元して公開前に再ビルドします。"),
    restored
      ? t("Đã quay về A trong mô phỏng. Mở lại bài, thử gợi ý và kiểm tra tỷ lệ lỗi trước khi kết luận đã phục hồi.", "Back on A in the simulation. Reopen the lesson, try a hint and check error rates before declaring recovery.", "Retour simulé à A. Rouvrez la leçon, testez un indice et contrôlez le taux d’erreur avant de conclure.", "模擬環境で A に復帰。教材とヒントの動作、エラー率を確認してから復旧を判断します。")
      : t("CI đạt nhưng người học gặp lỗi. Xem nhật ký theo thời điểm phát hành. Giả sử chỉ thay giao diện, có thể quay về bản A ổn định.", "CI passed but learners see errors. Check logs around release time. Assuming a UI-only change, revert to stable A.", "La CI passe mais la page échoue. Consultez les journaux de publication. Si seule l’interface change, revenez à A.", "CI は成功しましたが本番で障害発生。公開時のログを確認し、画面だけの変更なら安定版 A に戻します。"),
    t("B hoạt động. Tiếp tục theo dõi lỗi và thời gian tải. Giữ bài thử vừa sửa để phát hiện lỗi tái diễn.", "B works. Monitor errors and load times. Keep the regression test.", "B fonctionne. Surveillez les erreurs et les temps de chargement. Conservez le test de régression.", "B は正常です。エラーと読み込み時間を監視し、再発防止テストを残します。"),
  ];
  return <section className="uid-sec">
    <h4>8. DevOps · {t("Từ sửa bài đến vận hành", "From edit to operations", "De la modification à l’exploitation", "教材の修正から運用まで")}</h4>
    <p>{t("DevOps gắn việc viết mã với trách nhiệm vận hành. Khi sửa nút gợi ý, nhóm cần biết bản sửa có qua kiểm thử và người học có dùng được sau phát hành hay không.", "DevOps connects coding with running the service. A hint fix must pass tests and work for learners after release.", "Le DevOps relie développement et exploitation. Un indice corrigé doit passer les tests et rester utilisable après publication.", "DevOps は開発と運用をつなぎます。ヒントの修正はテストだけでなく、公開後も学習者が使えるか確認します。")}</p>
    <p><b>CI</b> · <code>.github/workflows/ci.yml</code> {t("tự kiểm tra khi có đề xuất hợp nhất mã hoặc đẩy mã lên main. Bên dưới là các lệnh chính của một nhóm kiểm tra. API, PostgreSQL và SEO có nhóm riêng.", "runs on pull requests and pushes to main. Below are key commands from one job. API, PostgreSQL and SEO have separate jobs.", "vérifie les demandes de fusion et les envois sur main. Voici les commandes principales d’une tâche. API, PostgreSQL et SEO ont leurs propres tâches.", "はプルリクエストと main へのプッシュで実行されます。下は一つのジョブの主要コマンドです。API、PostgreSQL、SEO は別ジョブです。")}</p>
    <p><b>CD</b> · {t("Phân phối liên tục giữ bản dựng sẵn sàng phát hành. Triển khai liên tục còn tự đưa bản đạt yêu cầu lên môi trường thật. Trong repo, vercel.json chỉ định thư mục dist. Tệp CI trên không quyết định lúc phát hành.", "Continuous delivery keeps builds releasable. Continuous deployment also publishes passing changes automatically. vercel.json specifies dist. This CI file does not schedule releases.", "La livraison continue prépare une version publiable. Le déploiement continu la publie automatiquement après validation. vercel.json indique dist. Cette CI ne déclenche pas la publication.", "継続的デリバリーは公開可能な状態を保ち、継続的デプロイは合格した変更を自動公開します。vercel.json の出力先は dist です。この CI ファイルに公開手順はありません。")}</p>
    <p className="uid-muted">{t("Mô phỏng thay A bằng B. Hai bước cuối là giả định. Không chạy lệnh hay thay đổi website.", "Simulate replacing A with B. The last two stages are hypothetical. No commands run or site changes occur.", "Simulation du passage de A à B. Les deux dernières étapes sont fictives. Aucune commande ni modification réelle.", "A から B への更新を模擬します。最後の2段階は仮定です。実際の実行や変更はありません。")}</p>
    <div className="uid-seg">
      {cases.map((label, i) => <button type="button" key={i} aria-pressed={scenario===i} onClick={() => { choose(i); run(false); restore(false); }}>{label}</button>)}
    </div>
    <div><button type="button" className="pay-btn" onClick={() => { run(true); restore(false); }}>{t("Chạy mô phỏng", "Run simulation", "Simuler", "模擬実行")}</button></div>
    <ol className="uid-checklist">
      {stages.map((stage,i) => <li key={stage}><code>{stage}</code> · {notes[i]} · <strong>{!ran ? t("Chờ","Ready","En attente","待機") : i<stop ? t("Đạt","Passed","Réussi","成功") : i===stop ? t("Lỗi","Failed","Échec","失敗") : t("Bỏ qua","Skipped","Ignoré","省略")}</strong></li>)}
    </ol>
    <div role="status">
      <strong>{t("Bản đang phục vụ", "Serving", "Version active", "稼働版")} · {ran && stop>5 && !restored ? "B" : "A"}</strong>
      {ran && <p>{feedback[scenario]}</p>}
    </div>
    {ran && scenario===2 && !restored && <div><button type="button" className="pay-btn" onClick={()=>restore(true)}>{t("Quay về A", "Roll back to A", "Revenir à A", "A に戻す")}</button></div>}
    <details className="uid-quiz">
      <summary>{t("Tự luyện · Vì sao kiểm thử đạt mà trang vẫn lỗi?", "Practice · Why can a tested release fail?", "Exercice · Pourquoi une version testée peut-elle échouer ?", "演習 · テスト成功後も障害が起きる理由は？")}</summary>
      <p>{t("So sánh môi trường thử và môi trường thật.", "Compare test and live environments.", "Comparez test et production.", "テスト環境と本番環境を比較します。")}</p>
      <details><summary>{t("Xem lời giải","Show reasoning","Voir le corrigé","解答を見る")}</summary>
        <p>{t("Ví dụ, trình duyệt còn giữ tệp cũ. Thử với cả phiên cũ và phiên mới, so sánh phiên bản tệp tải về rồi bổ sung tình huống nâng cấp vào kiểm thử.", "A browser may cache old files. Test existing and fresh sessions, compare asset versions and add an upgrade test.", "Le navigateur peut conserver des fichiers anciens. Comparez leurs versions dans une session existante et une nouvelle, puis testez la mise à jour.", "古いファイルがキャッシュされている可能性があります。既存と新規のセッションでファイルの版を比較し、更新テストを追加します。")}</p>
      </details>
    </details>
  </section>;
}
