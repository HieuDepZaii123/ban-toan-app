import type { ColorKey } from "./tokens.ts";

export type UiLang = "vi" | "en" | "fr" | "ja";
type T4 = readonly [vi: string, en: string, fr: string, ja: string];

/** Order: Vietnamese, English, French, Japanese. */
export const uiCopy = {
  title: [
    "Thiết kế giao diện (UI) học từ chính Bàn Toán",
    "UI design, learned from Bàn Toán’s own source",
    "Le design d’interface, appris dans le code de Bàn Toán",
    "Bàn Toán のソースから学ぶ UI デザイン",
  ],
  intro: [
    "Mọi mã màu, cỡ chữ, bo góc và chuyển động bên dưới đều lấy từ mã nguồn thật của Bàn Toán, chủ yếu là `src/styles.css`. Đổi ngày/đêm, thử cặp màu và tự tính để thấy thiết kế giao diện cũng là những quyết định đo được.",
    "Every colour, font size, corner radius and motion below comes from Bàn Toán’s real source code, mostly `src/styles.css`. Switch between day and night, test colour pairs and do the maths: interface design is a set of measurable decisions.",
    "Chaque couleur, taille de texte, arrondi et mouvement ci-dessous vient du vrai code de Bàn Toán, surtout `src/styles.css`. Passez du jour à la nuit, testez des paires de couleurs et calculez : le design d’interface est fait de décisions mesurables.",
    "以下の色、文字サイズ、角の丸み、動きはすべて Bàn Toán の実際のソースコード（主に `src/styles.css`）から取っています。昼と夜を切り替え、色の組み合わせを試し、計算してみましょう。UI デザインは測れる判断の集まりです。",
  ],
  sourceNote: [
    "Nguồn: `src/styles.css` (biến màu, chữ, nút, thẻ) và `src/science/personalFinance/personalFinance.css` (khung `.pf`). Nếu giao diện đổi mã màu, kiểm thử trong repo sẽ báo để cập nhật bảng này.",
    "Sources: `src/styles.css` (colour, type, button and card variables) and `src/science/personalFinance/personalFinance.css` (the `.pf` frame). If the interface changes a colour, the repo test fails and flags this table for updating.",
    "Sources : `src/styles.css` (variables de couleur, de texte, de boutons et de cartes) et `src/science/personalFinance/personalFinance.css` (cadre `.pf`). Si l’interface change une couleur, le test du dépôt échoue et signale ce tableau à mettre à jour.",
    "出典：`src/styles.css`（色・文字・ボタン・カードの変数）と `src/science/personalFinance/personalFinance.css`（`.pf` の枠）。画面の色が変わると、リポジトリのテストが失敗してこの表の更新を知らせます。",
  ],
  themeGroup: ["Chế độ xem", "Preview mode", "Mode d’aperçu", "表示モード"],
  themeDay: ["Ngày", "Day", "Jour", "昼"],
  themeNight: ["Đêm", "Night", "Nuit", "夜"],
  colorsTitle: [
    "1. Màu gọi theo vai trò, không theo sở thích",
    "1. Colours named by role, not by taste",
    "1. Des couleurs nommées par rôle, pas par goût",
    "1. 色は好みではなく役割で名づける",
  ],
  colorsLead: [
    "Bàn Toán không đặt tên màu là “xanh lá” mà gọi theo nhiệm vụ: nền trang, mặt thẻ, chữ chính, viền, màu nhấn, cảnh báo, đúng. Muốn đổi giao diện, chỉ cần đổi giá trị của cùng một biến.",
    "Bàn Toán does not name colours “green” or “red”; it names what they do: page background, card surface, main text, border, accent, warning, success. To change the look, you change the value of the same variable.",
    "Bàn Toán ne nomme pas les couleurs « vert » ou « rouge », mais selon leur rôle : fond de page, surface de carte, texte principal, bordure, accent, alerte, réussite. Pour changer l’apparence, on change la valeur de la même variable.",
    "Bàn Toán は色を「緑」「赤」ではなく、役割で名づけます。ページの背景、カードの面、本文、枠線、アクセント、警告、成功。見た目を変えるときは、同じ変数の値だけを差し替えます。",
  ],
  colorInsight: [
    "Chế độ đêm không phải là đảo ngược màu. Màu nhấn đổi từ xanh teal #0e6b5e sang vàng #e0b56a, và chữ trên nền nhấn đổi từ trắng sang nâu đen #1c140c. Chú thích trong mã nguồn ghi rõ lý do: trắng trên vàng chỉ đạt khoảng 1,91:1, trượt cả ngưỡng 3:1 cho chữ lớn. Vàng trên nền tối đạt 9,51:1.",
    "Night mode is not a simple inversion. The accent moves from teal #0e6b5e to gold #e0b56a, and the text on an accent fill moves from white to near-black #1c140c. The source comment gives the reason: white on gold reaches only about 1.91:1, below even the 3:1 threshold for large text. Gold on the dark surface reaches 9.51:1.",
    "Le mode nuit n’est pas une simple inversion. L’accent passe du bleu-vert #0e6b5e à l’or #e0b56a, et le texte sur fond accentué passe du blanc à un brun presque noir #1c140c. Le commentaire du code donne la raison : blanc sur or n’atteint qu’environ 1,91:1, sous le seuil de 3:1 même pour les grands textes. Or sur fond sombre atteint 9,51:1.",
    "夜のモードは単なる色の反転ではありません。アクセントは青緑 #0e6b5e から金色 #e0b56a に、アクセント上の文字は白からほぼ黒の茶色 #1c140c に変わります。ソースのコメントに理由が書かれています。白に金は約 1.91:1 しかなく、大きな文字の基準 3:1 にも届きません。暗い面に金なら 9.51:1 です。",
  ],
  contrastTitle: [
    "2. Tương phản: đo bằng công thức, không bằng cảm giác",
    "2. Contrast: measured by formula, not by feel",
    "2. Le contraste se mesure par une formule, pas au feeling",
    "2. コントラストは感覚ではなく式で測る",
  ],
  contrastLead: [
    "Mắt dễ đánh lừa; máy tính thì không. WCAG định nghĩa độ chói tương đối L của từng màu rồi lấy tỷ lệ giữa màu sáng hơn và màu tối hơn. Từ 1:1 (trùng màu) đến 21:1 (trắng trên đen).",
    "Eyes are easily fooled; a computer is not. WCAG defines the relative luminance L of each colour, then takes the ratio between the lighter and the darker one. From 1:1 (same colour) to 21:1 (white on black).",
    "L’œil se trompe facilement, pas l’ordinateur. WCAG définit la luminance relative L de chaque couleur, puis prend le rapport entre la plus claire et la plus sombre. De 1:1 (même couleur) à 21:1 (blanc sur noir).",
    "目はだまされますが、コンピューターはだまされません。WCAG は各色の相対輝度 L を定義し、明るい色と暗い色の比を取ります。1:1（同じ色）から 21:1（黒に白）までです。",
  ],
  step1: [
    "Bước 1. Mỗi kênh R, G, B (0–255) chia 255 để về [0; 1]. Nếu s ≤ 0,03928 thì giữ s/12,92; nếu lớn hơn thì dùng ((s + 0,055) / 1,055)^2,4.",
    "Step 1. Divide each R, G, B channel (0–255) by 255 to get a value in [0, 1]. If s ≤ 0.03928 keep s/12.92; otherwise use ((s + 0.055) / 1.055)^2.4.",
    "Étape 1. Diviser chaque canal R, G, B (0–255) par 255 pour obtenir une valeur dans [0, 1]. Si s ≤ 0,03928, garder s/12,92 ; sinon utiliser ((s + 0,055) / 1,055)^2,4.",
    "手順1：R・G・B 各チャンネル（0〜255）を 255 で割り、[0, 1] にします。s ≤ 0.03928 なら s/12.92、そうでなければ ((s + 0.055) / 1.055)^2.4 を使います。",
  ],
  step2: [
    "Bước 2. Độ chói tương đối: L = 0,2126·R + 0,7152·G + 0,0722·B.",
    "Step 2. Relative luminance: L = 0.2126·R + 0.7152·G + 0.0722·B.",
    "Étape 2. Luminance relative : L = 0,2126·R + 0,7152·G + 0,0722·B.",
    "手順2：相対輝度 L = 0.2126·R + 0.7152·G + 0.0722·B。",
  ],
  step3: [
    "Bước 3. Tỷ lệ tương phản = (L_sáng + 0,05) / (L_tối + 0,05).",
    "Step 3. Contrast ratio = (L_lighter + 0.05) / (L_darker + 0.05).",
    "Étape 3. Rapport de contraste = (L_clair + 0,05) / (L_sombre + 0,05).",
    "手順3：コントラスト比 = (L_明 + 0.05) / (L_暗 + 0.05)。",
  ],
  thAaNormal: [
    "AA chữ thường: từ 4,5:1",
    "AA normal text: 4.5:1 or more",
    "AA texte normal : 4,5:1 minimum",
    "AA 通常文字：4.5:1 以上",
  ],
  thAaLarge: [
    "AA chữ lớn (≥ 24px hoặc ≥ 18,66px đậm): từ 3:1",
    "AA large text (≥ 24px or ≥ 18.66px bold): 3:1 or more",
    "AA grand texte (≥ 24 px ou ≥ 18,66 px gras) : 3:1 minimum",
    "AA 大きな文字（24px 以上、または太字 18.66px 以上）：3:1 以上",
  ],
  thAaaNormal: [
    "AAA chữ thường: từ 7:1",
    "AAA normal text: 7:1 or more",
    "AAA texte normal : 7:1 minimum",
    "AAA 通常文字：7:1 以上",
  ],
  thUi: [
    "Biểu tượng và viền điều khiển: từ 3:1",
    "Icons and control outlines: 3:1 or more",
    "Icônes et contours de contrôle : 3:1 minimum",
    "アイコンと操作部の輪郭：3:1 以上",
  ],
  fgLabel: ["Màu chữ", "Text colour", "Couleur du texte", "文字色"],
  bgLabel: ["Màu nền", "Background colour", "Couleur de fond", "背景色"],
  swapLabel: ["Đổi chỗ hai màu", "Swap the two colours", "Inverser les deux couleurs", "2 色を入れ替える"],
  ratioLabel: ["Tỷ lệ tương phản", "Contrast ratio", "Rapport de contraste", "コントラスト比"],
  luminanceLabel: ["Độ chói tương đối", "Relative luminance", "Luminance relative", "相対輝度"],
  calculationLabel: ["Phép tính", "Calculation", "Calcul", "計算"],
  checkAaNormal: ["AA chữ thường", "AA normal text", "AA texte normal", "AA 通常文字"],
  checkAaaNormal: ["AAA chữ thường", "AAA normal text", "AAA texte normal", "AAA 通常文字"],
  checkAaLarge: ["AA chữ lớn", "AA large text", "AA grand texte", "AA 大きな文字"],
  checkAaaLarge: ["AAA chữ lớn", "AAA large text", "AAA grand texte", "AAA 大きな文字"],
  checkUi: ["AA biểu tượng và viền", "AA icons and outlines", "AA icônes et contours", "AA アイコンと輪郭"],
  passLabel: ["Đạt", "Pass", "Conforme", "合格"],
  failLabel: ["Chưa đạt", "Fail", "Non conforme", "不合格"],
  verdictLabel: [
    "Kết luận cho cặp đang chọn",
    "Verdict for the selected pair",
    "Verdict pour la paire choisie",
    "選択した組み合わせの判定",
  ],
  checksNote: [
    "Các nhãn này xét đúng cặp màu đang chọn ở các ngưỡng phía trên.",
    "These badges test the selected pair against the thresholds above.",
    "Ces étiquettes évaluent la paire choisie selon les seuils ci-dessus.",
    "これらのラベルは、選択中の色の組み合わせを上記の基準で判定します。",
  ],
  auditTitle: [
    "Kiểm kê 11 cặp màu chính của Bàn Toán",
    "Audit of Bàn Toán’s 11 main colour pairs",
    "Audit des 11 paires de couleurs principales de Bàn Toán",
    "Bàn Toán の主要な色の組み合わせ 11 組の検査",
  ],
  auditPair: ["Cặp màu", "Colour pair", "Paire de couleurs", "色の組み合わせ"],
  auditDay: ["Ngày", "Day", "Jour", "昼"],
  auditNight: ["Đêm", "Night", "Nuit", "夜"],
  levelLarge: ["AA lớn", "AA large", "AA grand", "AA 大文字"],
  auditNote: [
    "Cả {count} cặp đều đạt AA cho chữ thường ở cả hai chế độ; mức thấp nhất là {ratio}:1.",
    "All {count} pairs meet AA for normal text in both modes; the lowest is {ratio}:1.",
    "Les {count} paires atteignent AA pour le texte normal dans les deux modes ; la plus basse est {ratio}:1.",
    "{count} 組すべてが両モードで通常文字の AA を満たします。最も低い値は {ratio}:1 です。",
  ],
  typeTitle: [
    "3. Chữ: một họ, hai độ đậm, một thang co giãn",
    "3. Type: one family, two weights, one scaling scale",
    "3. Typographie : une famille, deux graisses, une échelle souple",
    "3. 文字：1 つの書体、2 つの太さ、伸縮する 1 つの基準",
  ],
  typeLead: [
    "Bàn Toán chỉ dùng Be Vietnam Pro với hai độ đậm 400 và 600. Lý do rất Việt Nam: chữ có dấu; phông serif dự phòng thiếu glyph khiến những chữ như “ư” hay “ớ” bị vỡ nét. Gửi đi hai tệp phông cũng giữ trang nhẹ.",
    "Bàn Toán uses only Be Vietnam Pro, in weights 400 and 600. The reason is very Vietnamese: the language is full of diacritics, and serif fallbacks lacked glyphs, so letters such as “ư” or “ớ” broke apart. Shipping two font files also keeps the page light.",
    "Bàn Toán n’utilise que Be Vietnam Pro, en graisses 400 et 600. La raison est très vietnamienne : la langue abonde en diacritiques et les polices serif de secours manquaient de glyphes, si bien que « ư » ou « ớ » se cassaient. Deux fichiers de police seulement gardent la page légère.",
    "Bàn Toán は Be Vietnam Pro の 400 と 600 の 2 つの太さだけを使います。理由はベトナム語ならではです。声調記号が多く、予備のセリフ体には字形が足りず、「ư」や「ớ」の形が崩れていました。フォントファイルを 2 つに抑えると読み込みも軽くなります。",
  ],
  typeFact1: [
    "Cỡ gốc 17px (không phải 16px), giãn dòng 1,65 và giãn chữ +0,01em cho văn bản thường.",
    "The root size is 17px (not 16px), with body line-height 1.65 and letter-spacing +0.01em.",
    "La taille racine est 17 px (pas 16 px), avec une interligne de 1,65 et un espacement des lettres de +0,01em.",
    "基準サイズは 16px ではなく 17px。本文の行間は 1.65、字間は +0.01em です。",
  ],
  typeFact2: [
    "Tiêu đề h1 dùng clamp(1,8rem, 3vw, 2,5rem): đậm 600, giãn dòng 1,22, giãn chữ −0,02em, tối đa 18ch.",
    "The h1 heading uses clamp(1.8rem, 3vw, 2.5rem): weight 600, line-height 1.22, letter-spacing −0.02em, capped at 18ch.",
    "Le titre h1 utilise clamp(1,8rem, 3vw, 2,5rem) : graisse 600, interligne 1,22, espacement −0,02em, largeur maximale 18ch.",
    "見出し h1 は clamp(1.8rem, 3vw, 2.5rem)。太さ 600、行間 1.22、字間 −0.02em、幅は最大 18ch です。",
  ],
  typeFact3: [
    "Tiêu đề h2: 1,15rem, giãn dòng 1,3, giãn chữ −0,015em. Nhãn nhỏ in hoa: 0,78rem, giãn chữ +0,04em.",
    "The h2 heading is 1.15rem with line-height 1.3 and letter-spacing −0.015em. Small uppercase labels are 0.78rem with +0.04em tracking.",
    "Le titre h2 fait 1,15rem, interligne 1,3, espacement −0,015em. Les petites étiquettes en capitales font 0,78rem avec +0,04em.",
    "見出し h2 は 1.15rem、行間 1.3、字間 −0.015em。小さな大文字ラベルは 0.78rem、字間 +0.04em です。",
  ],
  typeFact4: [
    "Số liệu dùng tabular-nums để các chữ số thẳng cột và không nhảy khi giá trị thay đổi.",
    "Numbers use tabular-nums so digits line up in columns and do not jitter when values change.",
    "Les nombres utilisent tabular-nums pour que les chiffres s’alignent en colonnes sans trembler quand la valeur change.",
    "数値には tabular-nums を使い、桁をそろえて値が変わっても揺れないようにします。",
  ],
  viewportLabel: [
    "Bề ngang màn hình mô phỏng",
    "Simulated viewport width",
    "Largeur d’écran simulée",
    "シミュレートする画面幅",
  ],
  viewportValue: ["{w}px", "{w}px", "{w}px", "{w}px"],
  h1At: ["h1 = {px}px", "h1 = {px}px", "h1 = {px}px", "h1 = {px}px"],
  clampMin: ["Sàn 1,8rem = 30,6px", "Floor 1.8rem = 30.6px", "Plancher 1,8rem = 30,6 px", "下限 1.8rem = 30.6px"],
  clampMid: ["3vw = {v}px", "3vw = {v}px", "3vw = {v}px", "3vw = {v}px"],
  clampMax: ["Trần 2,5rem = 42,5px", "Ceiling 2.5rem = 42.5px", "Plafond 2,5rem = 42,5 px", "上限 2.5rem = 42.5px"],
  clampExplain: [
    "Dưới 1020px, sàn 30,6px thắng. Từ 1020px đến khoảng 1417px, chữ tăng theo 3% bề ngang. Trên 1417px, trần 42,5px giữ nguyên. Đây là hàm tuyến tính bị cắt hai đầu: clamp(nhỏ, ưu tiên, lớn).",
    "Below 1020px the 30.6px floor wins. From 1020px to about 1417px the heading grows at 3% of the viewport width. Above 1417px the 42.5px ceiling holds. It is a straight line cut at both ends: clamp(min, preferred, max).",
    "Sous 1020 px, le plancher de 30,6 px l’emporte. De 1020 px à environ 1417 px, le titre croît de 3 % de la largeur. Au-delà de 1417 px, le plafond de 42,5 px tient. C’est une droite coupée aux deux bouts : clamp(min, préféré, max).",
    "1020px 未満では下限 30.6px が勝ちます。1020px から約 1417px までは画面幅の 3% で見出しが伸びます。1417px を超えると上限 42.5px で止まります。両端で切られた直線、clamp(最小, 優先, 最大) です。",
  ],
  typeSampleH1: ["Dòng tiền hôm nay", "Cash flow today", "Le flux de trésorerie", "今日のキャッシュフロー"],
  typeSampleBody: [
    "Văn bản thường 17px, giãn dòng 1,65. Đọc một đoạn dài vẫn dễ chịu.",
    "Body text at 17px with 1.65 line-height. A long paragraph stays comfortable to read.",
    "Texte courant à 17 px, interligne 1,65. Un long paragraphe reste agréable à lire.",
    "本文は 17px、行間 1.65。長い段落も読みやすく保ちます。",
  ],
  typeSampleLabel: [
    "NHÃN NHỎ IN HOA · 0,78REM",
    "SMALL UPPERCASE LABEL · 0.78REM",
    "PETITE ÉTIQUETTE EN CAPITALES · 0,78REM",
    "小さな大文字ラベル · 0.78REM",
  ],
  spaceTitle: [
    "4. Bo góc và vùng chạm",
    "4. Corner radii and touch targets",
    "4. Arrondis et zones tactiles",
    "4. 角の丸みとタッチ領域",
  ],
  spaceLead: [
    "Bo góc cũng có thang bậc chứ không tùy hứng. Bàn Toán dùng 4, 6, 8, 10, 12, 14, 16, 18px và 999px cho viên thuốc.",
    "Corner radius follows a scale too, not a mood. Bàn Toán uses 4, 6, 8, 10, 12, 14, 16, 18px and 999px for pills.",
    "L’arrondi suit aussi une échelle, pas une humeur. Bàn Toán utilise 4, 6, 8, 10, 12, 14, 16, 18 px et 999 px pour les pilules.",
    "角の丸みにも段階があります。Bàn Toán は 4・6・8・10・12・14・16・18px、そしてピル形には 999px を使います。",
  ],
  radiiNote: [
    "Thẻ dùng 14px, ô nhập nhỏ 10px, ghi chú 12px, bảng tìm kiếm 18px, nút tròn và nhãn dùng 999px.",
    "Cards use 14px, small inputs 10px, notes 12px, the search panel 18px, and round buttons and chips 999px.",
    "Les cartes utilisent 14 px, les petits champs 10 px, les notes 12 px, le panneau de recherche 18 px, les boutons ronds et pastilles 999 px.",
    "カードは 14px、小さな入力欄は 10px、注記は 12px、検索パネルは 18px、丸ボタンとチップは 999px です。",
  ],
  targetLabel: ["Cạnh vùng chạm", "Touch target side", "Côté de la zone tactile", "タッチ領域の一辺"],
  targetValue: ["{px}px", "{px}px", "{px}px", "{px}px"],
  targetAa: [
    "WCAG 2.2 AA (2.5.8): từ 24px",
    "WCAG 2.2 AA (2.5.8): 24px or more",
    "WCAG 2.2 AA (2.5.8) : 24 px minimum",
    "WCAG 2.2 AA（2.5.8）：24px 以上",
  ],
  targetAaa: [
    "WCAG 2.2 AAA (2.5.5) và nút Bàn Toán: từ 44px",
    "WCAG 2.2 AAA (2.5.5) and Bàn Toán buttons: 44px or more",
    "WCAG 2.2 AAA (2.5.5) et boutons Bàn Toán : 44 px minimum",
    "WCAG 2.2 AAA（2.5.5）と Bàn Toán のボタン：44px 以上",
  ],
  targetStatusAaa: [
    "Vùng chạm {px}px đạt AA và AAA.",
    "A {px}px touch target meets AA and AAA.",
    "Une zone tactile de {px} px satisfait AA et AAA.",
    "{px}px のタッチ領域は AA と AAA を満たします。",
  ],
  targetStatusAa: [
    "Vùng chạm {px}px đạt AA nhưng chưa đạt AAA (cần 44px).",
    "A {px}px touch target meets AA but not AAA (44px needed).",
    "Une zone tactile de {px} px satisfait AA mais pas AAA (44 px requis).",
    "{px}px のタッチ領域は AA を満たしますが AAA には足りません（44px 必要）。",
  ],
  targetStatusFail: [
    "Vùng chạm {px}px chưa đạt AA (cần 24px).",
    "A {px}px touch target fails AA (24px needed).",
    "Une zone tactile de {px} px échoue à AA (24 px requis).",
    "{px}px のタッチ領域は AA を満たしません（24px 必要）。",
  ],
  targetNote: [
    "Trong mã nguồn: `.read-switch button`, `.pay-btn` và `.exam-review summary` đặt min-height 44px; nút thanh toán nổi bật và ô tìm kiếm cao 48px.",
    "In the source: `.read-switch button`, `.pay-btn` and `.exam-review summary` set min-height 44px; the highlighted checkout button and search field are 48px tall.",
    "Dans le code : `.read-switch button`, `.pay-btn` et `.exam-review summary` fixent min-height à 44 px ; le bouton de paiement mis en avant et le champ de recherche font 48 px de haut.",
    "ソースでは `.read-switch button`、`.pay-btn`、`.exam-review summary` が min-height: 44px を指定し、目立つ支払いボタンと検索欄は高さ 48px です。",
  ],
  statesTitle: ["5. Trạng thái và chuyển động", "5. States and motion", "5. États et mouvement", "5. 状態と動き"],
  statesLead: [
    "Nút không chỉ có một dáng. Người dùng cần thấy nó đang được chọn, đang bị khóa hay đang được trỏ tới. Bàn Toán đánh dấu nút đang bật bằng aria-pressed, đổ nền accent-soft và đổi chữ, viền sang accent; nút bị khóa mờ còn 45%.",
    "A button is never just one look. People need to see whether it is selected, disabled or focused. Bàn Toán marks a pressed toggle with aria-pressed, fills it with accent-soft and switches its text and border to accent; a disabled button drops to 45% opacity.",
    "Un bouton n’a pas qu’une seule apparence. Il faut voir s’il est sélectionné, désactivé ou ciblé. Bàn Toán marque un bouton activé avec aria-pressed, remplit le fond d’accent-soft et passe texte et bordure en accent ; un bouton désactivé tombe à 45 % d’opacité.",
    "ボタンは一つの見た目ではありません。選択中か、無効か、フォーカス中かを示す必要があります。Bàn Toán は押されている切り替えを aria-pressed で示し、accent-soft で塗り、文字と枠を accent に変えます。無効なボタンは不透明度 45% になります。",
  ],
  statePrimary: ["Nút chính", "Primary button", "Bouton principal", "主ボタン"],
  stateOff: ["Bấm để bật", "Click to turn on", "Cliquer pour activer", "クリックでオン"],
  stateOn: ["Đang bật", "On", "Activé", "オン"],
  stateDisabled: ["Không bấm được", "Disabled", "Désactivé", "無効"],
  statesGroup: [
    "Nhóm nút minh họa trạng thái",
    "Group of buttons showing states",
    "Groupe de boutons montrant les états",
    "状態を示すボタンのグループ",
  ],
  focusNote: [
    "Bấm Tab để thấy viền tiêu điểm dày 2px, cách nút 2px. Viền này không bao giờ bị xóa; người dùng bàn phím cần nó để biết mình đang ở đâu.",
    "Press Tab to see the 2px focus outline, offset 2px from the control. It is never removed; keyboard users rely on it to know where they are.",
    "Appuyez sur Tab pour voir le contour de focus de 2 px, décalé de 2 px. Il n’est jamais supprimé : les utilisateurs au clavier en ont besoin pour savoir où ils se trouvent.",
    "Tab キーを押すと、2px のフォーカス枠が 2px 離れて表示されます。この枠は決して消しません。キーボード利用者が現在位置を知るために必要です。",
  ],
  motionReplay: ["Phát lại chuyển động", "Replay the motion", "Rejouer le mouvement", "動きをもう一度再生"],
  motionReduced: ["Giảm chuyển động", "Reduce motion", "Réduire le mouvement", "動きを減らす"],
  motionNote: [
    "Hiệu ứng vào trang mờ dần từ 0 lên 1 và trượt lên 8px. Thẻ nhấc nhẹ khi rê chuột: lên 3px, bóng 0 8px 24px, thời gian 0,2 giây. Khi người dùng bật giảm chuyển động, hiệu ứng tắt hẳn.",
    "The entrance effect fades from 0 to 1 while sliding up 8px. A card lifts 3px on hover with a 0 8px 24px shadow over 0.2 seconds. When the reader asks for reduced motion, the effect switches off completely.",
    "L’effet d’entrée fait apparaître de 0 à 1 en glissant de 8 px vers le haut. Une carte se soulève de 3 px au survol avec une ombre 0 8px 24px en 0,2 seconde. Quand le lecteur demande moins de mouvement, l’effet disparaît complètement.",
    "登場時の効果は、不透明度を 0 から 1 へ上げながら 8px 上に滑り込みます。カードはホバーで 3px 浮き、0 8px 24px の影が 0.2 秒で付きます。動きを減らす設定では効果が完全に切れます。",
  ],
  motionStageLabel: [
    "Minh họa chuyển động vào trang",
    "Entrance motion preview",
    "Aperçu du mouvement d’entrée",
    "登場時の動きのプレビュー",
  ],
  motionCard: [
    "Nội dung trượt lên 8px",
    "Content slides up 8px",
    "Le contenu monte de 8 px",
    "内容が 8px せり上がる",
  ],
  checkTitle: [
    "6. Danh sách kiểm tra và bài tự luyện",
    "6. Checklist and a practice question",
    "6. Liste de contrôle et exercice",
    "6. チェックリストと練習問題",
  ],
  check1: [
    "Màu gọi theo vai trò (accent, muted, line) và đổi được cả bộ khi chuyển ngày/đêm.",
    "Colours are named by role (accent, muted, line) and the whole set swaps between day and night.",
    "Les couleurs sont nommées par rôle (accent, muted, line) et tout l’ensemble bascule entre jour et nuit.",
    "色は役割（accent、muted、line）で名づけ、昼と夜で一式を切り替えられる。",
  ],
  check2: [
    "Chữ thường đạt tương phản từ 4,5:1; chữ lớn, biểu tượng và viền điều khiển từ 3:1.",
    "Normal text reaches at least 4.5:1; large text, icons and control outlines at least 3:1.",
    "Le texte normal atteint au moins 4,5:1 ; le grand texte, les icônes et les contours au moins 3:1.",
    "通常文字は 4.5:1 以上、大きな文字・アイコン・操作部の輪郭は 3:1 以上。",
  ],
  check3: [
    "Cỡ gốc 17px, giãn dòng 1,65, dòng dài tối đa khoảng 68ch (lớp `.policy`).",
    "Root size 17px, line-height 1.65, long lines capped near 68ch (the `.policy` class).",
    "Taille racine 17 px, interligne 1,65, lignes longues limitées à environ 68ch (classe `.policy`).",
    "基準 17px、行間 1.65、長い行は約 68ch まで（`.policy` クラス）。",
  ],
  check4: [
    "Vùng chạm chính cao ít nhất 44px; viền tiêu điểm 2px luôn hiện khi bấm Tab.",
    "Main touch targets are at least 44px tall; the 2px focus outline always shows on Tab.",
    "Les zones tactiles principales font au moins 44 px de haut ; le contour de focus de 2 px s’affiche toujours avec Tab.",
    "主要なタッチ領域は高さ 44px 以上。2px のフォーカス枠は Tab で必ず表示。",
  ],
  check5: [
    "Trạng thái đang chọn dùng aria-pressed hoặc aria-selected, không chỉ đổi màu.",
    "Selected states use aria-pressed or aria-selected, not colour alone.",
    "Les états sélectionnés utilisent aria-pressed ou aria-selected, pas seulement la couleur.",
    "選択状態は色だけでなく aria-pressed か aria-selected で示す。",
  ],
  check6: [
    "Chuyển động ngắn (khoảng 0,2 giây), nhỏ (vài px) và tắt được bằng prefers-reduced-motion.",
    "Motion is short (about 0.2 seconds), small (a few px) and can be turned off with prefers-reduced-motion.",
    "Le mouvement est court (environ 0,2 seconde), petit (quelques px) et désactivable avec prefers-reduced-motion.",
    "動きは短く（約 0.2 秒）、小さく（数 px）、prefers-reduced-motion で切れるようにする。",
  ],
  check7: [
    "Kiểm tra cả ngày và đêm, cả màn hình 320px và cả bàn phím.",
    "Check both day and night, a 320px screen and the keyboard.",
    "Vérifier jour et nuit, un écran de 320 px et le clavier.",
    "昼と夜、320px の画面、キーボード操作のすべてを確認する。",
  ],
  quizTitle: [
    "Tự thử · Màu #777777 trên nền trắng #ffffff",
    "Practice · #777777 text on #ffffff",
    "Exercice · #777777 sur fond blanc #ffffff",
    "練習・白 #ffffff の上に #777777",
  ],
  quizQ: [
    "Theo công thức ở mục 2, tỷ lệ tương phản là bao nhiêu? Chữ 16px đạt AA chưa? Còn chữ lớn thì sao?",
    "Using the formula in section 2, what is the contrast ratio? Does 16px text pass AA? What about large text?",
    "Avec la formule de la partie 2, quel est le rapport de contraste ? Le texte de 16 px passe-t-il AA ? Et le grand texte ?",
    "セクション 2 の式を使うと、コントラスト比はいくつでしょう。16px の文字は AA を満たすでしょうか。大きな文字ではどうでしょう。",
  ],
  quizHint: [
    "Hướng dẫn: 119 ÷ 255 ≈ 0,4667. Sau khi lũy thừa 2,4, độ chói của #777777 khoảng 0,1845; trắng có L = 1.",
    "Hint: 119 ÷ 255 ≈ 0.4667. After the 2.4 power, #777777 has luminance about 0.1845; white has L = 1.",
    "Indice : 119 ÷ 255 ≈ 0,4667. Après l’exposant 2,4, la luminance de #777777 vaut environ 0,1845 ; le blanc a L = 1.",
    "ヒント：119 ÷ 255 ≈ 0.4667。2.4 乗すると #777777 の輝度は約 0.1845、白は L = 1 です。",
  ],
  solution: ["Lời giải", "Solution", "Solution", "解答"],
  quizA: [
    "#777777 có L ≈ 0,1845; trắng có L = 1. Tỷ lệ = (1 + 0,05) ÷ (0,1845 + 0,05) ≈ 4,48:1. Chữ 16px cần từ 4,5:1 nên trượt AA, dù chỉ thiếu rất ít. Chữ lớn (từ 24px, hoặc từ 18,66px nếu đậm) chỉ cần 3:1 nên vẫn đạt AA. Vì vậy hãy tính đến hai chữ số thập phân thay vì “nhìn cũng được”.",
    "#777777 has L ≈ 0.1845; white has L = 1. Ratio = (1 + 0.05) ÷ (0.1845 + 0.05) ≈ 4.48:1. Text at 16px needs 4.5:1, so it just fails AA. Large text (24px or more, or 18.66px bold or more) needs only 3:1, so it still passes AA. That is why we calculate to two decimal places instead of trusting our eyes.",
    "#777777 a L ≈ 0,1845 ; le blanc a L = 1. Rapport = (1 + 0,05) ÷ (0,1845 + 0,05) ≈ 4,48:1. Un texte de 16 px exige 4,5:1 : il échoue de peu à AA. Le grand texte (24 px ou plus, ou 18,66 px en gras) n’exige que 3:1 et passe AA. D’où l’intérêt de calculer à deux décimales au lieu de se fier à l’œil.",
    "#777777 の L ≈ 0.1845、白の L = 1。比 = (1 + 0.05) ÷ (0.1845 + 0.05) ≈ 4.48:1。16px の文字は 4.5:1 が必要なので AA にわずかに届きません。大きな文字（24px 以上、または太字 18.66px 以上）は 3:1 でよいので AA を満たします。だからこそ「見た目で大丈夫」ではなく小数第 2 位まで計算します。",
  ],
  takeaway: [
    "Một giao diện dễ đọc không phải may mắn: đó là những quyết định nhỏ, đo được, lặp lại nhất quán. Bàn Toán giữ chúng trong biến CSS và kiểm thử, để khi thêm bài mới thì nét cũ vẫn còn.",
    "A readable interface is not luck: it is a set of small, measurable decisions repeated consistently. Bàn Toán keeps them in CSS variables and tests, so adding new lessons does not erase the old character.",
    "Une interface lisible n’est pas une chance : ce sont de petites décisions mesurables, répétées avec constance. Bàn Toán les garde dans des variables CSS et des tests, pour que chaque nouvelle leçon conserve le même caractère.",
    "読みやすい画面は偶然ではありません。測れる小さな判断を一貫して繰り返した結果です。Bàn Toán はそれを CSS 変数とテストに残し、新しいレッスンを足しても持ち味が失われないようにしています。",
  ],
} as const satisfies Record<string, T4>;

export type UiCopyKey = keyof typeof uiCopy;

const LANG_INDEX: Record<UiLang, 0 | 1 | 2 | 3> = { vi: 0, en: 1, fr: 2, ja: 3 };

export function uiTranslator(lang: UiLang) {
  const index = LANG_INDEX[lang];
  return (key: UiCopyKey, vars?: Record<string, string | number>): string => {
    let text: string = uiCopy[key][index];
    if (vars) {
      for (const [name, value] of Object.entries(vars)) text = text.replaceAll("{" + name + "}", String(value));
    }
    return text;
  };
}

/** Short role labels for each colour token, same language order. */
export const colorRoles: Record<ColorKey, T4> = {
  bg: ["Nền trang giấy ấm", "Warm paper page background", "Fond de page papier chaud", "温かみのある紙の背景"],
  sheet: ["Mặt thẻ, mặt bảng nổi", "Raised card and panel surface", "Surface de carte et panneau", "カードやパネルの面"],
  ink: ["Chữ chính", "Main text", "Texte principal", "本文"],
  inkSoft: ["Chữ phụ", "Secondary text", "Texte secondaire", "補助テキスト"],
  muted: ["Chú thích, nhãn mờ", "Captions and quiet labels", "Légendes et libellés discrets", "注記や控えめなラベル"],
  line: ["Đường viền, kẻ bảng", "Borders and table rules", "Bordures et filets de tableau", "枠線と表の罫線"],
  accent: [
    "Nhấn: nút, liên kết, tiêu điểm",
    "Accent: buttons, links, focus",
    "Accent : boutons, liens, focus",
    "アクセント：ボタン、リンク、フォーカス",
  ],
  accentSoft: [
    "Nền nhấn nhạt, mục đang chọn",
    "Soft accent fill for selected items",
    "Fond d’accent doux pour les éléments sélectionnés",
    "選択中の項目の淡いアクセント背景",
  ],
  clay: ["Cảnh báo, lỗi", "Warnings and errors", "Avertissements et erreurs", "警告とエラー"],
  claySoft: ["Nền cảnh báo nhạt", "Soft warning fill", "Fond d’alerte doux", "警告の淡い背景"],
  ok: ["Đúng, thành công", "Correct and success", "Réussite et validation", "正解・成功"],
  okSoft: ["Nền đúng nhạt", "Soft success fill", "Fond de réussite doux", "成功の淡い背景"],
  onAccent: ["Chữ trên nền nhấn", "Text on an accent fill", "Texte sur fond accentué", "アクセント面上の文字"],
  plotBg: ["Nền biểu đồ và khung bài", "Chart and lesson frame background", "Fond des graphiques et des cadres", "グラフとレッスン枠の背景"],
};
