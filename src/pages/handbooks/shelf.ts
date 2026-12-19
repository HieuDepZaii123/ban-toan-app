import type { Edition } from "./language.ts";

const titles: Record<string, [string,string,string,string]> = {
  "dai-so": ["代数学","多項式、不等式、累乗、対数、数列","Algèbre","Polynômes, inégalités, puissances, logarithmes et suites."],
  "giai-tich": ["三角法と微積分","三角関数、極限、微分、グラフ、積分","Trigonométrie et analyse","Trigonométrie, limites, dérivées, courbes et intégrales."],
  "hinh-hoc": ["幾何学","ベクトル、座標、平面図形と空間図形","Géométrie","Vecteurs, coordonnées et figures du plan et de l’espace."],
  "dai-hoc": ["大学数学","線形代数、級数、多変数の微積分","Mathématiques universitaires","Algèbre linéaire, séries et analyse à plusieurs variables."],
  "ung-dung": ["応用数学","日常生活、自然科学、データ、金融で使う数学","Mathématiques appliquées","Calculs du quotidien, sciences, données et finance."],
};
export function shelfText(book: { slug:string; title:string; titleEn:string; summary:string; summaryEn:string }, lang: Edition) {
  const item = titles[book.slug];
  if (!item) return book;
  if (lang === "ja") return { title:item[0], summary:item[1] };
  if (lang === "fr") return { title:item[2], summary:item[3] };
  return lang === "en" ? { title:book.titleEn, summary:book.summaryEn } : book;
}
