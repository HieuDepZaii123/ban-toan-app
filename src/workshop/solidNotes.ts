/**
 * Giả thiết của từng dạng hình chóp, lăng trụ và tác động của chúng, cùng chú thích các mặt phẳng
 * quan trọng. Mỗi mục có các dấu để tô trên hình: đường thẳng, mặt phẳng, góc vuông, góc.
 */
export type Mark = { kind: "line" | "plane" | "right" | "angle"; ns: string[] };
export type Hypothesis = { title: string; effects: string[]; marks: Mark[] };
export type PlaneNote = { ns: string[]; note: string };

const line = (s: string): Mark => ({ kind: "line", ns: split(s) });
const plane = (s: string): Mark => ({ kind: "plane", ns: split(s) });
const right = (s: string): Mark => ({ kind: "right", ns: split(s) });
const angle = (s: string): Mark => ({ kind: "angle", ns: split(s) });
function split(s: string): string[] {
  return s.match(/[A-Z]'?/g) ?? [];
}

/** facts: giả thiết cho bộ suy luận, dạng "SA⊥(ABCD)", "AB⊥BC", "AA'∥BB'∥CC'". */
type Notes = { facts: string[]; base: Hypothesis[]; modes: Record<string, Hypothesis>; planes: PlaneNote[] };

const heightGiven = (edge: string): Hypothesis => ({
  title: `Cho chiều cao $${edge} = h$`,
  effects: [`Đường cao có sẵn nên dùng ngay cho thể tích. Các góc với đáy được tính từ các tam giác vuông chứa $${edge}$.`],
  marks: [line(edge)],
});

export const NOTES: Record<string, Notes> = {
  "chop-deu-4": {
    facts: ["SO⊥(ABCD)", "AC⊥BD", "OI⊥CD", "AB⊥AD", "AB⊥BC", "BC⊥CD", "CD⊥DA", "AB∥CD", "AD∥BC∥OI"],
    base: [
      {
        title: "Đáy $ABCD$ là hình vuông cạnh $a$",
        effects: [
          "Hai đường chéo $AC$, $BD$ vuông góc và cắt nhau tại tâm $O$, dài $a\\sqrt2$.",
          "$OA = OB = OC = OD = \\frac{a\\sqrt2}{2}$, khoảng cách từ $O$ đến mỗi cạnh đáy là $\\frac{a}{2}$.",
        ],
        marks: [plane("ABCD"), line("AC"), line("BD"), right("AOB")],
      },
      {
        title: "$S.ABCD$ là hình chóp đều",
        effects: [
          "Chân đường cao là tâm đáy: $SO \\perp (ABCD)$, nên $SO$ vuông góc với mọi đường thẳng trong đáy.",
          "Các cạnh bên bằng nhau, bốn mặt bên là các tam giác cân bằng nhau. Góc giữa mọi cạnh bên và đáy bằng nhau, góc giữa mọi mặt bên và đáy bằng nhau.",
          "Vì $AB \\parallel (SCD)$ nên $d(AB, SC) = d(A, (SCD)) = 2\\,d(O, (SCD))$.",
        ],
        marks: [line("SO"), right("SOA"), right("SOI")],
      },
    ],
    modes: {
      "edge-angle": {
        title: "Góc giữa cạnh bên $SA$ và đáy bằng $\\varphi$",
        effects: [
          "Hình chiếu của $SA$ lên đáy là $AO$, nên góc cần dùng là $\\widehat{SAO}$ trong tam giác vuông $SOA$.",
          "Giả thiết này quyết định chiều cao: $SO = AO\\tan\\varphi$. Góc càng lớn, hình chóp càng cao và thể tích càng lớn.",
        ],
        marks: [plane("SAO"), angle("SAO"), right("SOA")],
      },
      "face-angle": {
        title: "Góc giữa mặt bên $(SCD)$ và đáy bằng $\\varphi$",
        effects: [
          "Giao tuyến của hai mặt là $CD$. Với $I$ là trung điểm $CD$: $OI \\perp CD$ và $SI \\perp CD$, nên góc giữa hai mặt là $\\widehat{SIO}$.",
          "Suy ra $SO = OI\\tan\\varphi = \\frac{a}{2}\\tan\\varphi$. Mặt phẳng $(SOI)$ vuông góc với $CD$ nên chứa đường vuông góc từ $O$ đến $(SCD)$.",
        ],
        marks: [line("CD"), plane("SOI"), angle("SIO"), right("OIC"), right("SIC")],
      },
      side: {
        title: "Cạnh bên $SA = b$",
        effects: ["Tam giác $SOA$ vuông tại $O$ nên $SO = \\sqrt{SA^2 - OA^2}$.", "Cạnh bên phải dài hơn $OA = \\frac{a\\sqrt2}{2}$ thì hình chóp mới tồn tại."],
        marks: [line("SA"), plane("SAO"), right("SOA")],
      },
      height: heightGiven("SO"),
    },
    planes: [
      { ns: ["A", "B", "C", "D"], note: "Mặt đáy: chứa hình chiếu $O$ của đỉnh $S$." },
      { ns: ["S", "A", "C"], note: "Mặt chéo chứa đường cao $SO$, vuông góc với đáy và với $BD$." },
      { ns: ["S", "B", "D"], note: "Mặt chéo thứ hai, cũng vuông góc với đáy; cắt $(SAC)$ theo $SO$." },
      { ns: ["S", "C", "D"], note: "Mặt bên. Khoảng cách từ $O$ đến mặt này là đường cao kẻ từ $O$ của tam giác vuông $SOI$." },
      { ns: ["S", "O", "I"], note: "Vuông góc với $CD$: nơi nhìn thấy góc giữa $(SCD)$ và đáy." },
    ],
  },
  "chop-deu-3": {
    facts: ["SO⊥(ABC)", "AI⊥BC"],
    base: [
      {
        title: "Đáy $ABC$ là tam giác đều cạnh $a$",
        effects: [
          "Tâm $O$ vừa là trọng tâm vừa là tâm đường tròn ngoại tiếp: $OA = \\frac{a\\sqrt3}{3}$, $OI = \\frac{a\\sqrt3}{6}$ với $I$ là trung điểm $BC$.",
          "Trung tuyến $AI$ cũng là đường cao: $AI \\perp BC$, $AI = \\frac{a\\sqrt3}{2}$.",
        ],
        marks: [plane("ABC"), line("AI"), right("AIB")],
      },
      {
        title: "$S.ABC$ là hình chóp đều",
        effects: [
          "$SO \\perp (ABC)$ và $O$ nằm trên $AI$.",
          "$BC \\perp AI$, $BC \\perp SO$ nên $BC \\perp (SAI)$, suy ra $SA \\perp BC$. Đoạn vuông góc chung của $SA$ và $BC$ nằm trong $(SAI)$.",
        ],
        marks: [line("SO"), plane("SAI"), right("SOA")],
      },
    ],
    modes: {
      "edge-angle": {
        title: "Góc giữa cạnh bên $SA$ và đáy bằng $\\varphi$",
        effects: ["Hình chiếu của $SA$ lên đáy là $AO$, góc cần dùng là $\\widehat{SAO}$.", "Suy ra $SO = OA\\tan\\varphi = \\frac{a\\sqrt3}{3}\\tan\\varphi$."],
        marks: [plane("SAO"), angle("SAO"), right("SOA")],
      },
      "face-angle": {
        title: "Góc giữa mặt bên $(SBC)$ và đáy bằng $\\varphi$",
        effects: ["Giao tuyến là $BC$; $OI \\perp BC$, $SI \\perp BC$ nên góc là $\\widehat{SIO}$.", "Suy ra $SO = OI\\tan\\varphi = \\frac{a\\sqrt3}{6}\\tan\\varphi$."],
        marks: [line("BC"), angle("SIO"), right("OIB"), right("SIB")],
      },
      side: {
        title: "Cạnh bên $SA = b$",
        effects: ["$SO = \\sqrt{SA^2 - OA^2}$. Cạnh bên phải dài hơn $\\frac{a\\sqrt3}{3}$ thì hình chóp mới tồn tại."],
        marks: [line("SA"), right("SOA")],
      },
      height: heightGiven("SO"),
    },
    planes: [
      { ns: ["A", "B", "C"], note: "Mặt đáy." },
      { ns: ["S", "A", "I"], note: "Chứa đường cao $SO$ và vuông góc với $BC$: dùng để tính $d(A, (SBC))$ và $d(SA, BC)$." },
      { ns: ["S", "B", "C"], note: "Mặt bên; vuông góc với $(SAI)$ theo giao tuyến $SI$." },
      { ns: ["S", "A", "B"], note: "Mặt bên, bằng hai mặt bên còn lại." },
    ],
  },
  "chop-vuong-hcn": {
    facts: ["SA⊥(ABCD)", "AB⊥AD", "AB⊥BC", "BC⊥CD", "CD⊥DA", "AB∥CD", "AD∥BC"],
    base: [
      {
        title: "$SA \\perp (ABCD)$",
        effects: [
          "$SA$ là đường cao và $A$ là hình chiếu của $S$ lên đáy. $SA$ vuông góc với mọi đường thẳng trong đáy: $SA \\perp AB$, $SA \\perp AD$, $SA \\perp AC$.",
          "Góc giữa $SB$, $SC$, $SD$ với đáy lần lượt là $\\widehat{SBA}$, $\\widehat{SCA}$, $\\widehat{SDA}$.",
          "Các mặt $(SAB)$, $(SAC)$, $(SAD)$ chứa $SA$ nên đều vuông góc với đáy.",
        ],
        marks: [line("SA"), plane("ABCD"), right("SAB"), right("SAD")],
      },
      {
        title: "$ABCD$ là hình chữ nhật",
        effects: [
          "$BC \\perp AB$ và $BC \\perp SA$ nên $BC \\perp (SAB)$, suy ra tam giác $SBC$ vuông tại $B$ và $(SBC) \\perp (SAB)$.",
          "Tương tự $CD \\perp (SAD)$, tam giác $SCD$ vuông tại $D$: cả bốn mặt bên đều là tam giác vuông.",
          "Kẻ $AH \\perp SB$ thì $AH \\perp (SBC)$, nên $d(A, (SBC)) = AH = \\frac{SA\\cdot AB}{\\sqrt{SA^2 + AB^2}}$.",
        ],
        marks: [plane("SAB"), line("BC"), right("SBC"), right("SDC")],
      },
    ],
    modes: {
      "sc-angle": {
        title: "Góc giữa $SC$ và đáy bằng $\\varphi$",
        effects: ["$AC$ là hình chiếu của $SC$ lên đáy nên góc là $\\widehat{SCA}$ trong tam giác vuông $SAC$.", "Suy ra $SA = AC\\tan\\varphi$ với $AC = \\sqrt{AB^2 + AD^2}$."],
        marks: [plane("SAC"), angle("SCA"), right("SAC")],
      },
      "face-angle": {
        title: "Góc giữa $(SBC)$ và đáy bằng $\\varphi$",
        effects: ["Giao tuyến là $BC$; $AB \\perp BC$ và $SB \\perp BC$ nên góc là $\\widehat{SBA}$.", "Suy ra $SA = AB\\tan\\varphi$."],
        marks: [line("BC"), angle("SBA"), right("ABC"), right("SBC")],
      },
      height: heightGiven("SA"),
    },
    planes: [
      { ns: ["A", "B", "C", "D"], note: "Mặt đáy, $A$ là hình chiếu của $S$." },
      { ns: ["S", "A", "B"], note: "Vuông góc với đáy (chứa $SA$) và vuông góc với $(SBC)$." },
      { ns: ["S", "A", "D"], note: "Vuông góc với đáy và vuông góc với $(SCD)$." },
      { ns: ["S", "A", "C"], note: "Chứa $SA$ và $AC$: nơi nhìn thấy góc giữa $SC$ và đáy." },
      { ns: ["S", "B", "D"], note: "Mặt chéo. $d(A, (SBD))$ thỏa $\\frac{1}{d^2} = \\frac{1}{SA^2} + \\frac{1}{AB^2} + \\frac{1}{AD^2}$." },
    ],
  },
  "chop-vuong-tg": {
    facts: ["SA⊥(ABC)", "AB⊥BC"],
    base: [
      {
        title: "$SA \\perp (ABC)$",
        effects: [
          "$SA$ là đường cao, $A$ là hình chiếu của $S$. $SA \\perp AB$, $SA \\perp AC$, $SA \\perp BC$.",
          "Góc giữa $SB$, $SC$ với đáy là $\\widehat{SBA}$, $\\widehat{SCA}$.",
        ],
        marks: [line("SA"), plane("ABC"), right("SAB"), right("SAC")],
      },
      {
        title: "Tam giác $ABC$ vuông tại $B$",
        effects: [
          "$BC \\perp AB$ và $BC \\perp SA$ nên $BC \\perp (SAB)$: tam giác $SBC$ vuông tại $B$ và $(SBC) \\perp (SAB)$.",
          "Kẻ $AH \\perp SB$ thì $AH \\perp (SBC)$: $AH$ chính là $d(A, (SBC))$.",
          "Bốn mặt của tứ diện $SABC$ đều là tam giác vuông.",
        ],
        marks: [plane("SAB"), line("BC"), right("ABC"), right("SBC")],
      },
    ],
    modes: {
      "sc-angle": {
        title: "Góc giữa $SC$ và đáy bằng $\\varphi$",
        effects: ["$AC$ là hình chiếu của $SC$ nên góc là $\\widehat{SCA}$; $SA = AC\\tan\\varphi$."],
        marks: [plane("SAC"), angle("SCA"), right("SAC")],
      },
      "face-angle": {
        title: "Góc giữa $(SBC)$ và đáy bằng $\\varphi$",
        effects: ["Giao tuyến là $BC$; $AB \\perp BC$, $SB \\perp BC$ nên góc là $\\widehat{SBA}$; $SA = AB\\tan\\varphi$."],
        marks: [line("BC"), angle("SBA"), right("SBC")],
      },
      height: heightGiven("SA"),
    },
    planes: [
      { ns: ["A", "B", "C"], note: "Mặt đáy, vuông tại $B$." },
      { ns: ["S", "A", "B"], note: "Vuông góc với đáy và với $(SBC)$; chứa đường $AH$ vuông góc với $(SBC)$." },
      { ns: ["S", "B", "C"], note: "Tam giác vuông tại $B$." },
      { ns: ["S", "A", "C"], note: "Vuông góc với đáy; chứa góc giữa $SC$ và đáy." },
    ],
  },
  "lang-tru-deu-3": {
    facts: ["AA'⊥(ABC)", "AI⊥BC", "AA'∥BB'∥CC'", "AB∥A'B'", "BC∥B'C'", "CA∥C'A'"],
    base: [
      {
        title: "$ABC.A'B'C'$ là lăng trụ đứng",
        effects: [
          "Các cạnh bên $AA'$, $BB'$, $CC'$ vuông góc với hai đáy và bằng chiều cao. Các mặt bên là hình chữ nhật.",
          "Hai đáy song song nên khoảng cách từ mọi điểm của đáy trên đến đáy dưới bằng chiều cao.",
        ],
        marks: [line("AA'"), plane("ABC"), right("A'AB"), right("A'AC")],
      },
      {
        title: "Đáy $ABC$ là tam giác đều cạnh $a$",
        effects: [
          "Với $I$ là trung điểm $BC$: $AI \\perp BC$, $AI = \\frac{a\\sqrt3}{2}$.",
          "$BC \\perp AI$ và $BC \\perp AA'$ nên $BC \\perp (AA'I)$; vì vậy $(A'BC) \\perp (AA'I)$ và $d(A, (A'BC))$ là đường cao kẻ từ $A$ của tam giác vuông $A'AI$.",
        ],
        marks: [line("AI"), plane("AA'I"), right("AIB")],
      },
    ],
    modes: {
      height: heightGiven("AA'"),
      "line-angle": {
        title: "Góc giữa $A'B$ và đáy bằng $\\varphi$",
        effects: ["$AB$ là hình chiếu của $A'B$ lên đáy nên góc là $\\widehat{A'BA}$; $AA' = AB\\tan\\varphi$."],
        marks: [plane("AA'B"), angle("A'BA"), right("A'AB")],
      },
      "face-angle": {
        title: "Góc giữa $(A'BC)$ và đáy bằng $\\varphi$",
        effects: ["Giao tuyến là $BC$; $AI \\perp BC$, $A'I \\perp BC$ nên góc là $\\widehat{A'IA}$; $AA' = AI\\tan\\varphi$."],
        marks: [plane("A'BC"), angle("A'IA"), right("AIC"), right("A'IC")],
      },
    },
    planes: [
      { ns: ["A", "B", "C"], note: "Đáy dưới." },
      { ns: ["A'", "B'", "C'"], note: "Đáy trên, song song với đáy dưới." },
      { ns: ["A", "B", "B'", "A'"], note: "Mặt bên hình chữ nhật, vuông góc với đáy." },
      { ns: ["A'", "B", "C"], note: "Mặt cắt qua $BC$; tạo với đáy góc $\\widehat{A'IA}$." },
      { ns: ["A", "A'", "I"], note: "Vuông góc với $BC$: mặt phẳng then chốt cho khoảng cách và góc liên quan đến $BC$." },
    ],
  },
  hop: {
    facts: ["AA'⊥(ABCD)", "AB⊥AD", "AB⊥BC", "BC⊥CD", "CD⊥DA", "AA'∥BB'∥CC'∥DD'", "AB∥CD∥A'B'∥C'D'", "AD∥BC∥A'D'∥B'C'"],
    base: [
      {
        title: "$ABCD.A'B'C'D'$ là hình hộp chữ nhật",
        effects: [
          "Ba cạnh $AB$, $AD$, $AA'$ đôi một vuông góc tại $A$, nên gắn ngay hệ trục gốc $A$.",
          "Mọi mặt là hình chữ nhật; các mặt đối diện song song, ví dụ $(A'BD) \\parallel (CB'D')$.",
          "Đường chéo $A'C$ có $A'C^2 = AB^2 + AD^2 + AA'^2$. Khi là lập phương, $AC' \\perp (A'BD)$.",
        ],
        marks: [line("AB"), line("AD"), line("AA'"), right("BAD"), right("BAA'"), right("DAA'")],
      },
    ],
    modes: {
      height: heightGiven("AA'"),
      "diag-angle": {
        title: "Góc giữa $A'C$ và đáy bằng $\\varphi$",
        effects: ["$AC$ là hình chiếu của $A'C$ lên đáy nên góc là $\\widehat{A'CA}$; $AA' = AC\\tan\\varphi$."],
        marks: [plane("ACC'A'"), angle("A'CA"), right("A'AC")],
      },
    },
    planes: [
      { ns: ["A", "B", "C", "D"], note: "Mặt đáy." },
      { ns: ["A'", "B", "D"], note: "Cắt ba cạnh qua $A$; khoảng cách từ $A$ thỏa $\\frac{1}{d^2} = \\frac{1}{AB^2} + \\frac{1}{AD^2} + \\frac{1}{AA'^2}$." },
      { ns: ["C'", "B", "D"], note: "Cùng chứa $BD$ với $(A'BD)$; hai mặt tạo góc nhị diện cạnh $BD$." },
      { ns: ["A", "C", "C'", "A'"], note: "Mặt chéo, chứa đường chéo $A'C$ và $AC'$." },
      { ns: ["C", "B'", "D'"], note: "Song song với $(A'BD)$." },
    ],
  },
};
