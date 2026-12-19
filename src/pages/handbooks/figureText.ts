import type { Edition } from "./language.ts";

const captions: Record<string, [string,string,string,string]> = {
  square: ["辺 b","a = 5 のとき、オレンジ色の長方形の面積はどちらも ab です。","Côté b","Pour a = 5, chacun des deux rectangles orange a pour aire ab."],
  parabola: ["頂点の高さ k","放物線を上下に動かし、k が 0 を通るときの x 軸との交点の数を調べましょう。","Ordonnée du sommet k","Déplacez la parabole verticalement et comptez ses intersections avec l’axe horizontal quand k passe par zéro."],
  amgm: ["辺 a","周長は 28 cm です。面積は正方形のときに最大になります。","Côté a","À périmètre fixé de 28 cm, le carré a la plus grande aire parmi les rectangles."],
  exponential: ["指数 x","増加する曲線と減少する曲線は (0, 1) で交わります。","Exposant x","Les courbes croissante et décroissante se coupent en (0, 1)."],
  stairs: ["列数 n","座席は各列で 2 席ずつ増えます。前後から列を組にすると合計は一定です。","Nombre de rangées n","Chaque rangée gagne deux places. Les rangées associées deux à deux ont le même total."],
  height: ["仰角（度）","目の高さは 1.6 m、水平距離は 12 m です。仰角を変えてみましょう。","Angle d’élévation (°)","L’œil se trouve à 1,6 m du sol. Faites varier l’angle en gardant une distance horizontale de 12 m."],
  motion: ["時間（秒）","静止状態から 1.5 m/s² で加速します。速度のグラフの下の面積が変位です。","Temps (s)","L’ascenseur part du repos avec une accélération de 1,5 m/s². L’aire sous la courbe de vitesse donne le déplacement."],
  scatter: ["中央の点の y 座標","両端の点は高さが等しく、x の偏差が正反対なので寄与が打ち消し合います。","Ordonnée du point central","Les points extrêmes ont la même ordonnée et des écarts en x opposés. Leurs contributions s’annulent."],
  descent: ["学習率 η","L(w) = (2w − 6)² で w = 1 から始めます。歩幅が大きいと最適値 w = 3 を通り過ぎます。","Taux d’apprentissage η","Pour L(w) = (2w − 6)², partez de w = 1. Un pas trop grand peut dépasser le minimum en w = 3."],
  compound: ["年数","元金 1,000 万ドン、年利 8%。実線は複利、破線は単利です。残高の単位は百万ドンです。","Années","Capital initial de 10 millions de VND à 8 % par an. Le trait plein indique les intérêts composés, les pointillés les intérêts simples. Soldes en millions de VND."],
  breakEven: ["販売冊数","150 冊で売上（実線）と費用（破線）が一致します。単位は千ドンです。","Livres vendus","Les recettes (trait plein) égalent les coûts (pointillés) à 150 livres. Montants en milliers de VND."],
  circle: ["回転角（度）","P を両軸に射影し、余弦と正弦の値と符号を調べましょう。","Angle (°)","Projetez P sur les axes pour lire le cosinus et le sinus. Observez leurs signes."],
  hole: ["横座標 x","(x² − 9)/(x − 3) は x = 3 で未定義ですが、左右から 6 に近づきます。","Abscisse x","La courbe de (x² − 9)/(x − 3) présente un trou en x = 3. La limite vaut 6 des deux côtés."],
  secant: ["増分 h","y = x² 上の x = 2 と x = 2 + h に対応する点を結ぶ割線が、破線の接線に近づきます。","Accroissement h","Sur y = x², la sécante aux abscisses 2 et 2 + h tend vers la tangente en pointillés."],
  cubic: ["高さ m","直線 y = m と y = x³ − 3x の交点を調べます。極大値は 2、極小値は −2 です。","Niveau m","Observez les intersections de y = m avec y = x³ − 3x. Les extrema locaux valent 2 et −2."],
  riemann: ["長方形の数 n","[0, 1] で x² の右端和は積分値を上回ります。n を増やして誤差を減らしましょう。","Nombre de rectangles n","La somme à droite surestime l’intégrale de x² sur [0, 1]. Augmentez n pour réduire l’excès."],
  area: ["終了時刻（秒）","v = t − 1 のとき、軸の下の面積は変位では負、移動距離では正に数えます。","Temps final (s)","Pour v = t − 1, l’aire sous l’axe compte négativement pour le déplacement et positivement pour la distance."],
  vector: ["BC の長さ","A から右に 3 進み、上に進みます。B 経由の道のりと AC を比べましょう。","Longueur BC","Depuis A, avancez de 3 unités vers la droite puis montez. Comparez le trajet par B au segment AC."],
  projection: ["u の第 2 成分","u = (3, y) を y = x に正射影します。破線の長さが正なら直線に垂直です。","Ordonnée de u","Projetez u = (3, y) sur y = x. Le résidu en pointillés est perpendiculaire à la droite lorsqu’il est non nul."],
  det: ["v の第 2 成分","u = (3, 1) を固定し、v = (1, y) を変えます。面積は行列式の絶対値です。","Ordonnée de v","Fixez u = (3, 1) et faites varier v = (1, y). L’aire vaut la valeur absolue du déterminant."],
  foot: ["P の x 座標","P = (x, 1) と直線 x + y = 2 に関する対称点 P′ は H から等距離です。","Abscisse de P","P = (x, 1) et son symétrique P′ par rapport à x + y = 2 sont à égale distance de H."],
  spherecut: ["距離 d","半径 5 の球を中心を通る面で見ます。d = 5 では切り口が 1 点になります。","Distance d","Vue en coupe centrale d’une sphère de rayon 5. La section se réduit à un point pour d = 5."],
  coslaw: ["角 C（度）","2 辺の長さは 3 と 4 です。間の角が直角なら残りの辺は 5 です。","Angle C (°)","Deux côtés mesurent 3 et 4. Si l’angle compris est droit, le troisième mesure 5."],
  pyramid: ["頂点からの高さの割合（%）","底面に平行に切ります。長さが t 倍になると、面積は t² 倍、体積は t³ 倍です。","Hauteur depuis le sommet (%)","Pour une coupe parallèle à la base de rapport t, l’aire est multipliée par t² et le volume par t³."],
  eigen: ["行列を作用させる回数 k","行が (2, 1), (1, 2) の行列 A は u = (1, 1) を 3 倍にし、v = (1, −1) を変えません。","Nombre d’applications k","La matrice A de lignes (2, 1) et (1, 2) triple u = (1, 1) et laisse v = (1, −1) inchangé."],
  taylor: ["次数 n","実線は eˣ、破線は 0 でのテイラー多項式です。x = 1 で比べましょう。","Degré n","Comparez en x = 1 la courbe de eˣ en trait plein et son polynôme de Taylor en 0 en pointillés."],
  gradient: ["方向 u の角度（度）","(1, 1) で x² + 2y² は緑の勾配 (2, 4) の方向に最も速く増加します。オレンジ色は単位ベクトル u です。","Angle de u (°)","En (1, 1), x² + 2y² croît le plus vite dans la direction du gradient vert (2, 4). Le vecteur unitaire u est orange."],
  polar: ["内半径 r","幅 1、中心角 π/4 の環状扇形です。中心から離れるほど面積が増えます。","Rayon intérieur r","Un secteur annulaire de largeur 1 et d’angle π/4 voit son aire augmenter avec le rayon."],
};
const words: Record<string,[string,string]> = {
  "intercept": ["個の交点","intersection"], "intercepts": ["個の交点","intersections"],
  "distinct root": ["個の異なる実根","racine distincte"], "distinct roots": ["個の異なる実根","racines distinctes"],
  "r undefined": ["r は未定義","r non défini"], Simple: ["単利","Intérêts simples"], Compound: ["複利","Intérêts composés"],
  Profit: ["利益","Bénéfice"], Slope: ["傾き","Pente"],
  "is undefined": ["は未定義","non définie"], "the limit is 6": ["極限値は 6","la limite vaut 6"],
  "quotient undefined, limiting slope 4": ["商は未定義、傾きの極限値は 4","quotient non défini, pente limite de 4"],
};
const pattern = new RegExp(Object.keys(words).sort((a,b) => b.length-a.length).join("|"), "g");
export function figureText(id: string, lang: Edition, result: string) {
  if (lang !== "ja" && lang !== "fr") return { result };
  const i = lang === "ja" ? 0 : 1;
  return { name: captions[id]?.[2*i], description: captions[id]?.[2*i+1],
    result: result.replace(pattern, word => words[word]?.[i] ?? word) };
}
