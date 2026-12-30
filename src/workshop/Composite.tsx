import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { useLang } from "../ui/useLang.ts";
import { StudyButton, polygonStudy, diskStudy } from "./FigureStudy.tsx";
import type { Pt } from "./plane.ts";
import { composite, extend, perpendicular, distance, type Triangle } from "./composite.ts";
import { download } from "./downloadDrawing.ts";
import "./studio.css";
import { StepDrawing, StepOverlay, type Target } from "./StepDrawing.tsx";
import { useStepEditor } from "./useStepEditor.ts";
import { StepReplay } from "./StepReplay.tsx";
import { midpointParent, useStepReplay } from "./useStepReplay.ts";
import { StepPanel } from "./StepPanel.tsx";
import { evaluateSteps, unpack, validSteps, baseNames, firstId, secondId, pointName,
  free, hidden, kindOf, references, limit, stepColor, unit as UNIT } from "./buildSteps.ts";
import { initialFigure } from "./figureDraft.ts";
import { FigureAddress } from "./FigureAddress.tsx";
import { useAngleBuild } from "./AngleBuild.tsx";

const VIEW = { w: 640, h: 480 };
// Leave room for the full circumcircle of all four presets. Keep the same
// coordinate system while dragging, so a change of radius cannot move the pointer.
const frame = { left: -48, top: -12, width: 736, height: 552 };
const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

const LAYERS = [
  { id: "sides", vi: "Tam giác ABC", en: "Triangle ABC" },
  { id: "medians", vi: "Trung tuyến · trọng tâm G", en: "Medians · centroid G" },
  { id: "altitudes", vi: "Đường cao · trực tâm H", en: "Altitudes · orthocenter H" },
  {
    id: "bisectors",
    vi: "Trung trực · tâm ngoại tiếp O",
    en: "Perpendicular bisectors · circumcenter O",
  },
  { id: "circumcircle", vi: "Đường tròn ngoại tiếp (O)", en: "Circumcircle (O)" },
  { id: "medial", vi: "Tam giác trung bình", en: "Medial triangle" },
  { id: "angleBisectors", vi: "Phân giác trong · tâm I", en: "Angle bisectors · incenter I" },
  { id: "gergonne", vi: "Điểm Gergonne T", en: "Gergonne point T" },
  { id: "euler", vi: "Đường thẳng Euler", en: "Euler line" },
  { id: "nine", vi: "Đường tròn chín điểm", en: "Nine-point circle" },
  {
    id: "incircle",
    vi: "Đường tròn nội tiếp · tiếp xúc",
    en: "Incircle · intouch triangle",
  },
  {
    id: "orthic",
    vi: "Tam giác trực tâm (orthic)",
    en: "Orthic triangle",
  },
] as const;
type LayerId = (typeof LAYERS)[number]["id"];
type Property = {
  title: [string, string];
  statement: [string, string];
  proof: [string, string][];
};

const PROPERTIES: Record<LayerId, Property> = {
  medial: {
    title: ["Tam giác nối ba trung điểm", "Joining the midpoints"],
    statement: [
      "Nối ba trung điểm của tam giác ABC được một tam giác có chu vi bằng P/2 và diện tích bằng Δ/4.",
      "The triangle joining the three side midpoints has perimeter P/2 and area Δ/4.",
    ],
    proof: [
      ["Gọi M, N, P₁ là trung điểm BC, CA, AB. Vì AN/AC = AP₁/AB = 1/2 và góc A chung, hai tam giác ANP₁ và ACB đồng dạng.", "Let M, N, P₁ be the midpoints of BC, CA, AB. Since AN/AC = AP₁/AB = 1/2 and angle A is shared, triangles ANP₁ and ACB are similar."],
      ["Suy ra NP₁ = BC/2. Đổi vai ba đỉnh cho hai cạnh còn lại. Tam giác trung bình đồng dạng với ABC theo ba cạnh, tỉ số 1/2. Chu vi giảm một nửa, diện tích nhân với (1/2)².", "Hence NP₁ = BC/2. Cycle the vertices for the other sides. By SSS the medial triangle is similar to ABC with scale 1/2, so the perimeter is halved and the area scales by (1/2)²."],
    ],
  },
  angleBisectors: {
    title: ["Định lý phân giác trong", "The angle bisector theorem"],
    statement: [
      "Nếu AD là phân giác trong với D trên BC thì BD/DC = AB/AC. Ba phân giác trong gặp nhau tại I.",
      "If AD bisects angle A internally with D on BC, then BD/DC = AB/AC. All three internal bisectors meet at I.",
    ],
    proof: [
      ["Hai tam giác ABD và ACD có chung chiều cao từ A nên tỉ số diện tích là BD/DC.", "Triangles ABD and ACD have the same altitude from A, so their area ratio is BD/DC."],
      ["Tính diện tích theo hai cạnh và góc xen giữa, AD chung và ∠BAD = ∠DAC cho tỉ số AB/AC. Các độ dài và sin của nửa góc A đều dương.", "Using two sides and the included angle, the common AD and equal half-angles give AB/AC. The lengths and the sine of the half-angle are positive."],
      ["Giao hai phân giác trong cách đều ba cạnh và nằm trong tam giác nên cũng thuộc phân giác trong thứ ba.", "The first two internal bisectors meet inside the triangle at a point equidistant from all three sides, hence on the third internal bisector."],
    ],
  },
  gergonne: {
    title: ["Ba đường nối đỉnh với tiếp điểm", "Cevians to the touchpoints"],
    statement: [
      "Gọi D, E, F là tiếp điểm của đường tròn nội tiếp với BC, CA, AB. Các đường AD, BE, CF đồng quy tại điểm Gergonne, ký hiệu T trên hình.",
      "Let D, E, F be the incircle contact points on BC, CA, AB. AD, BE, CF meet at the Gergonne point, marked T.",
    ],
    proof: [
      ["Hai tiếp tuyến từ cùng một đỉnh có độ dài bằng nhau. Đặt AE = AF = x, BF = BD = y, CD = CE = z. Với tam giác không suy biến, x, y, z đều dương.", "Tangent segments from each vertex are equal. Write AE = AF = x, BF = BD = y, CD = CE = z. In a nondegenerate triangle all three lengths are positive."],
      ["Ta có (BD/DC)(CE/EA)(AF/FB) = (y/z)(z/x)(x/y) = 1. Do D, E, F nằm trong các cạnh, định lý Ceva đảo cho AD, BE, CF đồng quy.", "Then (BD/DC)(CE/EA)(AF/FB) = (y/z)(z/x)(x/y) = 1. Since D, E, F are interior points of the sides, the converse of Ceva’s theorem gives concurrence."],
    ],
  },
  sides: {
    title: ["Ba cạnh và diện tích", "Sides and area"],
    statement: [
      "Ký hiệu a = BC, b = CA, c = AB. Chu vi P = a + b + c và diện tích Δ tính bằng nửa độ lớn tích có hướng của hai cạnh.",
      "Write a = BC, b = CA, c = AB. The perimeter is P = a + b + c and the area Δ is half the magnitude of the cross product of two sides.",
    ],
    proof: [
      [
        "Độ dài mỗi cạnh là khoảng cách Euclid giữa hai đỉnh.",
        "Each side length is the Euclidean distance between two vertices.",
      ],
      [
        "Diện tích bằng nửa |(B−A) × (C−A)|, tương đương công thức Heron Δ = √(s(s−a)(s−b)(s−c)).",
        "The area is half |(B−A) × (C−A)|, equivalent to Heron's formula Δ = √(s(s−a)(s−b)(s−c)).",
      ],
    ],
  },
  medians: {
    title: ["Ba trung tuyến đồng quy", "The three medians concur"],
    statement: [
      "Ba trung tuyến đồng quy tại trọng tâm G. Trên mỗi trung tuyến, khoảng cách từ đỉnh đến G gấp đôi khoảng cách từ G đến trung điểm cạnh đối diện.",
      "The three medians meet at the centroid G. On every median, the vertex-to-G length is twice the G-to-midpoint length.",
    ],
    proof: [
      [
        "Dùng vector vị trí A, B, C. Trung điểm của BC là M = (B+C)/2.",
        "Use position vectors A, B, C. The midpoint of BC is M = (B+C)/2.",
      ],
      [
        "Điểm G = (A+B+C)/3 nằm trên AM vì G = (2/3)M + (1/3)A.",
        "The point G = (A+B+C)/3 lies on AM because G = (2/3)M + (1/3)A.",
      ],
      [
        "Hệ số 2/3 và 1/3 cho AG = 2·GM. Làm tương tự với hai trung tuyến còn lại, cả ba cùng đi qua G.",
        "The coefficients 2/3 and 1/3 give AG = 2·GM. Repeating for the other two medians shows all three pass through G.",
      ],
    ],
  },
  altitudes: {
    title: ["Ba đường cao đồng quy", "The three altitudes concur"],
    statement: [
      "Ba đường cao đồng quy tại trực tâm H. Với tam giác vuông, H trùng với đỉnh góc vuông.",
      "The three altitudes meet at the orthocenter H. In a right triangle H is the right-angle vertex.",
    ],
    proof: [
      [
        "Lấy tâm ngoại tiếp O làm gốc. Vì OA = OB = OC = R, đặt H = A + B + C.",
        "Take the circumcenter O as origin. Since OA = OB = OC = R, set H = A + B + C.",
      ],
      [
        "(H−A)·(B−C) = (B+C)·(B−C) = |B|² − |C|² = R² − R² = 0, nên H thuộc đường cao qua A.",
        "(H−A)·(B−C) = (B+C)·(B−C) = |B|² − |C|² = R² − R² = 0, so H lies on the altitude through A.",
      ],
      [
        "Tương tự H thuộc hai đường cao còn lại. Với tam giác vuông, hai cạnh góc vuông cũng là hai đường cao.",
        "Likewise H lies on the other two altitudes. In a right triangle the two legs are also altitudes.",
      ],
    ],
  },
  bisectors: {
    title: ["Ba trung trực đồng quy", "The three perpendicular bisectors concur"],
    statement: [
      "Ba trung trực đồng quy tại tâm ngoại tiếp O, và OA = OB = OC = R.",
      "The three perpendicular bisectors meet at the circumcenter O, with OA = OB = OC = R.",
    ],
    proof: [
      [
        "Trung trực của BC là tập hợp các điểm cách đều B và C.",
        "The perpendicular bisector of BC is the set of points equidistant from B and C.",
      ],
      [
        "Giao điểm của trung trực BC và trung trực CA cách đều B, C và cách đều C, A, nên cách đều cả ba đỉnh.",
        "The intersection of the bisectors of BC and CA is equidistant from B, C and from C, A, hence from all three vertices.",
      ],
      [
        "Khi A, B, C không thẳng hàng, điểm cách đều ba đỉnh là duy nhất, nên trung trực thứ ba cũng đi qua O.",
        "When A, B, C are not collinear, the point equidistant from all three vertices is unique, so the third bisector also passes through O.",
      ],
    ],
  },
  circumcircle: {
    title: ["Bán kính đường tròn ngoại tiếp", "Circumradius"],
    statement: [
      "Đường tròn ngoại tiếp có bán kính R = abc / (4Δ).",
      "The circumcircle has radius R = abc / (4Δ).",
    ],
    proof: [
      [
        "Nếu AB là đường kính thì C vuông và c = 2R. Nếu không, lấy D đối diện A qua O. Tam giác ABD vuông tại B. Hai góc ADB và ACB cùng chắn dây AB nên bằng nhau hoặc bù nhau, có cùng sin.",
        "If AB is a diameter, C is right and c = 2R. Otherwise let D be opposite A through O. ABD is right at B. Angles ADB and ACB subtend the same chord AB, so they are equal or supplementary and have the same sine.",
      ],
      [
        "Do đó sin C = c / (2R), tức c = 2R sin C. Tương tự a = 2R sin A và b = 2R sin B.",
        "Hence sin C = c / (2R), so c = 2R sin C. Likewise a = 2R sin A and b = 2R sin B.",
      ],
      [
        "Δ = (1/2)ab sin C = (1/2)ab · c/(2R) = abc/(4R), suy ra R = abc/(4Δ).",
        "Δ = (1/2)ab sin C = (1/2)ab · c/(2R) = abc/(4R), giving R = abc/(4Δ).",
      ],
    ],
  },
  euler: {
    title: ["Đường thẳng Euler", "The Euler line"],
    statement: [
      "O, G, H thẳng hàng và HG = 2·GO. Nếu tam giác đều, ba tâm trùng nhau và không xác định một đường Euler duy nhất.",
      "O, G, H are collinear and HG = 2·GO. For an equilateral triangle all three centers coincide and no unique Euler line is determined.",
    ],
    proof: [
      [
        "Lấy O làm gốc. Như phần đường cao, H = A + B + C.",
        "Take O as origin. As in the altitudes section, H = A + B + C.",
      ],
      [
        "Trọng tâm G = (A+B+C)/3 = H/3.",
        "The centroid is G = (A+B+C)/3 = H/3.",
      ],
      [
        "Vậy O, G, H thẳng hàng, OG = OH/3 và HG = 2OH/3 = 2·GO.",
        "Thus O, G, H are collinear, OG = OH/3 and HG = 2OH/3 = 2·GO.",
      ],
    ],
  },
  nine: {
    title: ["Đường tròn chín điểm", "The nine-point circle"],
    statement: [
      "Ba trung điểm cạnh, ba chân đường cao và ba trung điểm của AH, BH, CH cùng nằm trên một đường tròn tâm N = (O+H)/2, bán kính R/2.",
      "The three side midpoints, three altitude feet and the midpoints of AH, BH, CH all lie on one circle with center N = (O+H)/2 and radius R/2.",
    ],
    proof: [
      [
        "Phép vị tự tâm H tỉ số 1/2 biến A, B, C thành trung điểm HA, HB, HC và biến đường tròn (O, R) thành đường tròn (N, R/2), với N = (O+H)/2.",
        "The homothety centered at H with ratio 1/2 sends A, B, C to the midpoints of HA, HB, HC, and sends the circle (O, R) to the circle (N, R/2) with N = (O+H)/2.",
      ],
      [
        "Gọi M là trung điểm BC và P là trung điểm AH. Khi đó trung điểm của MP là (A+B+C−O)/2 = N, và MP = R. Vậy M nằm trên đường tròn tâm N bán kính R/2.",
        "Let M be the midpoint of BC and P the midpoint of AH. The midpoint of MP is (A+B+C−O)/2 = N, and MP = R. So M lies on the circle centered at N with radius R/2.",
      ],
      [
        "Gọi D là chân đường cao từ A. Nếu D trùng P hoặc M thì kết luận đã đúng. Nếu không, vì PD thuộc đường cao từ A và DM nằm trên BC, góc PDM bằng 90°, nên D nằm trên đường tròn đường kính MP. Lặp lại cho B và C được đủ chín điểm.",
        "Let D be the foot of the altitude from A. If D coincides with P or M we are done. Otherwise, since PD lies on the altitude from A and DM lies on BC, angle PDM is 90°, so D lies on the circle with diameter MP. Repeating for B and C gives all nine points.",
      ],
    ],
  },
  incircle: {
    title: ["Đường tròn nội tiếp và hệ thức Euler", "Incircle and Euler's relation"],
    statement: [
      "Ba phân giác trong đồng quy tại I, cách đều ba cạnh, nên I là tâm nội tiếp với r = Δ/s. Hệ thức Euler: OI² = R² − 2Rr. Các tiếp điểm chia cạnh thành các tiếp tuyến bằng nhau; từ A độ dài là s−a.",
      "The three internal bisectors meet at I, equidistant from all sides, so I is the incenter with r = Δ/s. Euler's relation: OI² = R² − 2Rr. The touchpoints give equal tangent lengths; from A the length is s−a.",
    ],
    proof: [
      [
        "Điểm trên phân giác góc A cách đều AB và AC; giao với phân giác góc B cách đều BA và BC, nên cách đều cả ba cạnh. Khoảng cách chung là r.",
        "A point on the bisector of angle A is equidistant from AB and AC; its intersection with the bisector of angle B is equidistant from BA and BC, hence from all three sides. The common distance is r.",
      ],
      [
        "Diện tích bằng tổng ba tam giác có đáy là một cạnh và chiều cao r: Δ = (1/2)(a+b+c)r = sr, nên r = Δ/s.",
        "The area is the sum of three triangles with a side as base and height r: Δ = (1/2)(a+b+c)r = sr, so r = Δ/s.",
      ],
      [
        "Euler: tia AI cắt đường tròn ngoại tiếp tại M. Bổ đề incenter–excenter cho MB = MC = MI. Khi đó AI = r/sin(A/2) và IM = MB = 2R sin(A/2). Lũy thừa của I: R² − OI² = AI·IM = 2Rr, suy ra OI² = R² − 2Rr.",
        "Euler: ray AI meets the circumcircle again at M. The incenter–excenter lemma gives MB = MC = MI. Then AI = r/sin(A/2) and IM = MB = 2R sin(A/2). Power of I: R² − OI² = AI·IM = 2Rr, so OI² = R² − 2Rr.",
      ],
      [
        "Hai tiếp tuyến kẻ từ một điểm ngoài đường tròn bằng nhau. Cộng các cặp tiếp tuyến từ A, B, C và dùng a+b+c = 2s được độ dài từ A là s−a, từ B là s−b, từ C là s−c.",
        "Two tangents from an external point to a circle are equal. Summing the tangent pairs from A, B, C and using a+b+c = 2s gives lengths s−a from A, s−b from B and s−c from C.",
      ],
    ],
  },
  orthic: {
    title: ["Tam giác trực tâm", "The orthic triangle"],
    statement: [
      "Tam giác trực tâm nối ba chân đường cao. Với tam giác nhọn, H là tâm đường tròn nội tiếp của tam giác này; mỗi cạnh của nó song song với tiếp tuyến của đường tròn ngoại tiếp tại đỉnh đối diện.",
      "The orthic triangle joins the three altitude feet. For an acute triangle, H is its incenter; each side is parallel to the tangent to the circumcircle at the opposite vertex.",
    ],
    proof: [
      [
        "Xét tam giác nhọn có các chân đường cao D, E, F lần lượt trên BC, CA, AB. Tứ giác AEHF có hai góc vuông tại E và F nên nội tiếp đường tròn đường kính AH.",
        "Consider an acute triangle with feet D, E, F on BC, CA, AB respectively. Quadrilateral AEHF has right angles at E and F, so it is cyclic with diameter AH.",
      ],
      [
        "Trong đường tròn đó, góc HFE bằng góc HAE. Mà góc HAE = 90° − C, nên góc HFE = 90° − C.",
        "In that circle, angle HFE equals angle HAE. Since angle HAE = 90° − C, angle HFE = 90° − C.",
      ],
      [
        "Tương tự tứ giác BFHD nội tiếp, cho góc HFD = 90° − C. Vậy FH chia đôi góc EFD của tam giác trực tâm. Lặp lại ở E và D, H là tâm nội tiếp khi tam giác nhọn.",
        "Likewise quadrilateral BFHD is cyclic and gives angle HFD = 90° − C. So FH bisects angle EFD of the orthic triangle. Repeating at E and D shows H is the incenter for an acute triangle.",
      ],
      [
        "Ta có ∠AEF = ∠AHF = B. Theo định lý góc tạo bởi tiếp tuyến và dây AC, góc giữa tiếp tuyến tại A và AC cũng bằng B. Hai góc so le trong bằng nhau nên EF song song với tiếp tuyến đó. Đổi vai các đỉnh để được hai cạnh còn lại.",
        "We have ∠AEF = ∠AHF = B. By the tangent-chord theorem the tangent at A makes angle B with AC. These alternate interior angles give parallel lines. Cycle the vertices for the remaining sides.",
      ],
    ],
  },
};

type Name = "a" | "b" | "c";

const vertices = ["a", "b", "c"] as const;
const samples: { label: [string, string]; tri: Triangle }[] = [
  { label: ["Nhọn", "Acute"], tri: { a: { x: 130, y: 400 }, b: { x: 540, y: 400 }, c: { x: 315, y: 80 } } },
  { label: ["Vuông", "Right"], tri: { a: { x: 160, y: 360 }, b: { x: 480, y: 360 }, c: { x: 160, y: 120 } } },
  { label: ["Tù", "Obtuse"], tri: { a: { x: 180, y: 240 }, b: { x: 460, y: 240 }, c: { x: 280, y: 130 } } },
  { label: ["Đều", "Equilateral"], tri: { a: { x: 120, y: 400 }, b: { x: 520, y: 400 }, c: { x: 320, y: 400 - 200 * Math.sqrt(3) } } },
];
const bounds = (axis: "x" | "y") => (axis === "x" ? VIEW.w : VIEW.h) - 24;
const saveKey = "bt.composite.v1";

const layerGroups: {label:[string,string]; ids:LayerId[]}[] = [
  {label:["Cạnh và đường","Sides and lines"], ids:["sides","medians","altitudes","bisectors","angleBisectors"]},
  {label:["Đường tròn và tâm","Circles and centers"], ids:["circumcircle","incircle","euler","nine"]},
  {label:["Hình phụ","Auxiliary figures"], ids:["medial","orthic","gergonne"]},
];
const defaultLayers = new Set<LayerId>(["sides","medians","altitudes","bisectors","circumcircle","euler","nine"]);
const coordinates = (tri:Triangle)=>vertices.flatMap(id=>[tri[id].x,tri[id].y]);
const offset=6+LAYERS.length;
function restore() {
  const v = initialFigure("phuc-hop", [...coordinates(samples[0]!.tri),...LAYERS.map(l=>Number(defaultLayers.has(l.id)))],
    values=>!!unpack(values.slice(offset)) && values.slice(0,offset).every((n,i)=>i<6 ? n>=24 && n<=bounds(i%2?"y":"x") : n===0 || n===1));
  return {
    steps:unpack(v.slice(offset))!,
    tri:Object.fromEntries(vertices.map((id,i)=>[id,{x:v[2*i]!,y:v[2*i+1]!}])) as Triangle,
    on:Object.fromEntries(LAYERS.map((l,i)=>[l.id,!!v[6+i]])) as Record<LayerId,boolean>
  };
}

type Drawing = ReturnType<typeof restore>;
type Handle = Name | number;
const layersFor = (enabled: Set<LayerId>) =>
  Object.fromEntries(LAYERS.map(l => [l.id,enabled.has(l.id)])) as Drawing["on"];
const sidesOnly = layersFor(new Set(["sides"]));
const assemblies: { label: [string,string]; tri: Triangle; steps: number[][]; hideSides?: boolean }[] = [
  {
    label: ["Hai tiếp tuyến", "Two tangents"],
    tri: {a:{x:225,y:255},b:{x:225,y:105},c:{x:550,y:255}},
    hideSides:true,
    steps: [[17,0,1,2],[1,0,9],[1,0,100],[18,0,9,2],[18,0,100,2]],
  },
  {
    label: ["Tứ giác trung điểm", "Midpoint quadrilateral"],
    tri: {a:{x:85,y:325}, b:{x:505,y:410}, c:{x:560,y:135}},
    hideSides:true,
    steps: [[free,195,65],[8,0,1,2,9],[0,0,1],[0,1,2],[0,2,9],[0,9,0],[8,11,12,13,14]],
  },
  {
    label: ["Ba hình vuông", "Three squares"],
    tri: {a:{x:240,y:285}, b:{x:400,y:285}, c:{x:320,y:145}},
    steps: [[9,1,0],[9,2,1],[9,0,2]],
  },
  {
    label: ["Hai đường tròn và dây chung", "Two circles and a common chord"],
    tri: {a:{x:230,y:260}, b:{x:410,y:260}, c:{x:320,y:60}},
    steps: [[free,80,260],[free,560,260],[2,0,9],[2,1,10],[13,0,9,1,10],
      [7,0,firstId(4),secondId(4)],[7,1,firstId(4),secondId(4)],[1,firstId(4),secondId(4)]],
  },
];

export function Composite() {
  const vi = useLang() === "vi";
  const t = (a: string, b: string) => (vi ? a : b);
  const [drawing,setDrawing] = useState(restore);
  const {tri,on,steps} = drawing;
  const angleBuild = useAngleBuild(tri,vi,bounds);
  const replay = useStepReplay(steps.length);
  const reviewing = replay.at !== null;
  const shown = steps.slice(0,replay.at ?? steps.length);
  const [past,setPast] = useState<Drawing[]>([]);
  const [future,setFuture] = useState<Drawing[]>([]);
  const dragOrigin = useRef<Drawing | null>(null);
  function edit(patch: Partial<Drawing>, continuation = false) {
    if (reviewing) replay.close();
    if (!continuation) {
      setPast(prev => [...prev.slice(-59), drawing]);
      setFuture([]);
    }
    setDrawing({...drawing,...patch});
    say("");
  }
  function showExample(example: Drawing) {
    replay.close();
    editor.reset();
    // On a fresh board the example can be retraced one step at a time.
    // On a working board one undo always restores the user's whole drawing.
    const stages = steps.length ? [] : example.steps.slice(1).map((_,i) =>
      ({...example,steps:example.steps.slice(0,i+1)}));
    setPast(prev=>[...prev,drawing,...stages].slice(-60));
    setFuture([]);
    setDrawing(example);
    setDrag(null);
    say("");
  }
  function travel(back: boolean) {
    const from = back ? past : future;
    const target = from.at(-1);
    if (!target) return;
    (back ? setPast : setFuture)(from.slice(0,-1));
    (back ? setFuture : setPast)(prev => [...prev,drawing]);
    editor.reset();
    setDrawing(target);
    setDrag(null);
    say("");
  }
  const [message, say] = useState("");
  const [expanded, expand] = useState(false);
  const [group, setGroup] = useState(0);
  const [drag, setDrag] = useState<Handle | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [marker, setMarker] = useState(1);
  useEffect(()=>{
    const node = svg.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    const resize = new ResizeObserver(()=>{
      const factor = node.getScreenCTM()?.a;
      if (factor) setMarker(clamp(.86 / factor,1,2.5));
    });
    resize.observe(node);
    return ()=>resize.disconnect();
  },[]);
  const data = composite(tri);
  const toggle = (id: LayerId) => {
    edit({on:{...on,[id]:!on[id]}});
  };
  function save(load: boolean) {
    try {
      if (load) {
        const stored: { steps?:unknown; tri: Triangle; on: Record<LayerId, boolean> } = JSON.parse(localStorage.getItem(saveKey) ?? "null");
        if (!vertices.every(name => (["x", "y"] as const).every(axis => {
          const v = stored.tri[name][axis];
          return Number.isFinite(v) && v >= 24 && v <= bounds(axis);
        })) || !LAYERS.every(({ id }) => typeof stored.on[id] === "boolean")) throw Error();
        const rows=stored.steps??[];
        if(!validSteps(rows)) throw Error();
        editor.reset();
        edit({steps:rows,tri:stored.tri,on:stored.on});
        setDrag(null);
      } else localStorage.setItem(saveKey, JSON.stringify({ tri, on, steps }));
      say(load ? t("Đã mở hình.", "Figure loaded.") : t("Đã lưu trên thiết bị.", "Saved locally."));
    } catch {
      say(t("Không thể lưu hoặc mở hình. Bản đang vẽ vẫn được giữ.", "Cannot save or open. Current figure preserved."));
    }
  }
  function place(name: Handle, x: number, y: number, continuation = false) {
    if (reviewing || !Number.isFinite(x) || !Number.isFinite(y)) return;
    const p = { x:clamp(x,24,bounds("x")), y:clamp(y,24,bounds("y")) };
    if (name === editor.editing) {
      if (editor.op === free) editor.locate(p);
      return;
    }
    if (typeof name === "number") {
      edit({steps:steps.map((row,i)=>i===name ? [free,Math.round(p.x),Math.round(p.y)] : row)},continuation);
    } else edit({tri:{...tri,[name]:p}},continuation);
  }
  const move = (e: ReactPointerEvent<SVGSVGElement>) => {
    const matrix = svg.current?.getScreenCTM?.();
    if (drag === null || !matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    place(drag, p.x, p.y, dragOrigin.current !== drawing);
  };
  const start = (name: Handle) => (e: ReactPointerEvent<SVGGElement>) => {
    if (reviewing || editor.picking !== null || (editor.editing === name && editor.op !== free)) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragOrigin.current = drawing;
    setDrag(name);
  };
  const fmt = (x: number) => x.toFixed(3);

  const line = (
    key: string,
    p: Pt,
    q: Pt,
    color: string,
    dash?: string,
  ) => (
    <line
      key={key}
      x1={p.x}
      y1={p.y}
      x2={q.x}
      y2={q.y}
      stroke={color}
      strokeWidth="1.6"
      strokeDasharray={dash}
    />
  );

  const figure = data.ok ? data : null;
  const centers: {p: Pt; text: string; color: string; direction?:number}[] = [];
  if (figure) {
    if (on.medians || on.euler) centers.push({ p: figure.centroid, text: "G", color: "#2065a8" });
    if (on.altitudes || on.euler) centers.push({ p: figure.orthocenter, text: "H", color: "#c0392b" });
    if (on.bisectors || on.circumcircle || on.euler) centers.push({ p: figure.circumcenter, text: "O", color: "#6553b5" });
    if (on.nine) centers.push({ p: figure.nineCenter, text: "N", color: "#af5c00" });
    if (on.incircle || on.angleBisectors) centers.push({ p: figure.incenter, text: "I", color: "#ad3075" });
    if (on.gergonne) centers.push({ p: figure.gergonne, text: "T", color: "#167065" });
  }
  // Reserve space around every point, including coincident centers. Labels move,
  // while leader lines continue to meet the exact mathematical coordinates.
  const base=[tri.a,tri.b,tri.c,figure?.centroid,figure?.orthocenter,figure?.circumcenter,
    figure?.incenter,figure?.nineCenter,figure?.gergonne];
  const allShapes = evaluateSteps(base,steps);
  const parent = reviewing ? midpointParent(steps,allShapes,shown.length-1) : -1;
  const guide = replay.guides && parent>=0 ? allShapes[parent]?.vertices : undefined;
  const shapes = allShapes.slice(0,shown.length);
  const editor = useStepEditor(steps,base,allShapes);
  const used=new Set(shown.filter(row=>!hidden(row[0]!)).flatMap(references));
  base.forEach((p,i)=>{
    const text=baseNames[i]!;
    if(i>=3 && p && used.has(i) && !centers.some(c=>c.text===text))
      centers.push({p,text,color:"#08786d"});
  });
  const handles: {name:Handle; text:string; p:Pt; color:string}[] = vertices.map(name=>({
    name, text:name.toUpperCase(), p:tri[name], color:"#0c8873",
  }));
  shapes.forEach((shape,i)=>{
    if (!shape || hidden(steps[i]![0]!)) return;
    const color = stepColor(i);
    const direction = (p:Pt) => shape.center && steps[i]![0]===17
      ? Math.atan2(p.y-shape.center.y,p.x-shape.center.x) : undefined;
    if (shape.point) {
      const entry = {p:shape.point,text:pointName(firstId(i)),color,direction:direction(shape.point)};
      if (steps[i]![0] === free) handles.push({...entry,name:i});
      else centers.push(entry);
    }
    if (shape.second) centers.push({p:shape.second,text:pointName(secondId(i)),color,direction:direction(shape.second)});
  });
  const taken = [...handles, ...centers].map(c => c.p);
  function addFreePoint() {
    editor.reset();
    const spots = [160,320,80,400,240].flatMap(y=>[470,170,550,90,390,250,310].map(x=>({x,y})));
    const p = spots.find(q=>taken.every(v=>distance(v,q)>45)) ?? {x:320,y:240};
    edit({steps:[...steps,[free,p.x,p.y]]});
  }
  function labelPosition(p:Pt, phase:number, degrees?:number) {
    const angle = degrees !== undefined;
    if (p.x < frame.left || p.y < frame.top ||
        p.x > frame.left + frame.width || p.y > frame.top + frame.height) return null;
    const margin = (angle ? 32 : 18)*marker;
    let at: Pt | undefined;
    // Keep acute-angle text away from the rays on narrow screens.
    const radii = angle ? [degrees >= 85 ? Math.max(42,56/marker) : 56,76,96] : [48,72,96,120];
    for (const radius of radii) {
      const r = radius * marker;
      for (let i = 0; i < (angle ? 1 : 16); i++) {
        const theta = phase + i * Math.PI / 8;
        const q = { x: p.x + r * Math.cos(theta), y: p.y + r * Math.sin(theta) };
        if (q.x < frame.left + margin || q.x > frame.left + frame.width - margin ||
            q.y < frame.top + margin || q.y > frame.top + frame.height - margin) continue;
        if (taken.every(v => distance(v, q) >= (angle ? 40 : 34)*marker)) { at = q; break; }
      }
      if (at) break;
    }
    if (!at) return null;
    if (angle) taken.push({x:p.x+24*Math.cos(phase), y:p.y+24*Math.sin(phase)});
    taken.push(at);
    return at;
  }
  const angleLabels = shapes.map((shape,i)=>{
    if (!shape?.angle || hidden(steps[i]![0]!)) return null;
    const {vertex,direction} = shape.angle;
    const at = labelPosition(vertex,direction,shape.angle.degrees);
    if (!at) return null;
    return <text key={i} x={at.x} y={at.y+5*marker} style={{fontSize:14*marker}} textAnchor="middle"
      fill={stepColor(i)} paintOrder="stroke" stroke="var(--sheet)" strokeWidth="5" pointerEvents="none">
      {Number(shape.angle.degrees.toFixed(2))}°
    </text>;
  });
  const vertexLabels = handles.map(({p},i)=>labelPosition(p, [-3*Math.PI/4,Math.PI/4,-Math.PI/4][i%3]!));
  const targets: Target[] = handles.map(({p,text},i)=>({p,text,label:vertexLabels[i] ?? null}));
  const labels = centers.map(({p, text, color, direction}) => {
    const at = labelPosition(p,direction ?? -Math.PI/4);
    targets.push({p,text,label:at});
    if (!at) return null;
    return <g key={text} pointerEvents="none">
      <line x1={p.x} y1={p.y} x2={at.x} y2={at.y} stroke={color} strokeWidth="1.5" />
      <circle cx={p.x} cy={p.y} r="4" fill={color} />
      <circle cx={at.x} cy={at.y} r={(text.length>1?16:11)*marker} fill="white" stroke={color} strokeWidth={1.5*marker} />
      <text x={at.x} y={at.y + 5*marker} style={{fontSize:(text.length>1?13:16)*marker}} textAnchor="middle" fill="#162b39">{text}</text>
    </g>;
  });

  const valueRows: [string, string][] = figure
    ? [
        ["R", fmt(figure.circumradius / UNIT)],
        ["r", fmt(figure.inradius / UNIT)],
        ["OH", fmt(Math.hypot(
          figure.orthocenter.x - figure.circumcenter.x,
          figure.orthocenter.y - figure.circumcenter.y,
        ) / UNIT)],
        ["OG", fmt(Math.hypot(
          figure.centroid.x - figure.circumcenter.x,
          figure.centroid.y - figure.circumcenter.y,
        ) / UNIT)],
        ["HG", fmt(Math.hypot(
          figure.centroid.x - figure.orthocenter.x,
          figure.centroid.y - figure.orthocenter.y,
        ) / UNIT)],
        ["Δ", fmt(figure.area / (UNIT * UNIT))],
        ["P", fmt(figure.perimeter / UNIT)],
      ]
    : [];

  return (
    <section className="geometryStudio compositeStudio">
      <h2>{t("Dựng hình phức hợp nhiều thành phần", "Multi-layer construction")}</h2>
      {figure && <>
        <StudyButton data={polygonStudy("△ABC",[tri.a,tri.b,tri.c].map(p=>({x:p.x/UNIT,y:-p.y/UNIT})),vi)}/>
        <StudyButton data={diskStudy(t("Ngoại tiếp","Circumcircle"),figure.circumradius/UNIT)}/>
      </>}
      <p>
        {t(
          "Thêm điểm tự do, rồi ghép các hình bằng đỉnh chung. Kéo điểm hoặc dùng phím mũi tên để thử.",
          "Add free points and join shapes at shared vertices. Drag points or use the arrow keys to experiment.",
        )}
      </p>
      <div className="read-switch compositePresets" role="group" aria-label={t("Mẫu tam giác", "Triangle presets")}>
        {samples.map(({ label, tri: preset }) => <button key={label[1]} type="button"
          aria-pressed={vertices.every(v => distance(tri[v], preset[v]) < 1e-8)} onClick={() => { edit({tri:preset}); setDrag(null); }}>
          {t(...label)}
        </button>)}
        <button type="button" className="layerToggle" aria-expanded={expanded} aria-controls="composite-layers"
          onClick={() => expand(!expanded)}>
          {expanded ? t("Thu gọn lớp", "Hide layers") : t("Chọn lớp", "Choose layers")} · {LAYERS.filter(l => on[l.id]).length}/{LAYERS.length}
        </button>
      </div>
      <div
        id="composite-layers"
        className={"read-switch compositeLayers" + (expanded ? " expanded" : "")}
        role="group"
        aria-label={t("Các lớp dựng hình", "Construction layers")}
      >
        <select className="layerGroupPicker" aria-label={t("Nhóm lớp dựng hình","Layer group")}
          value={group} onChange={e=>setGroup(+e.target.value)}>
          {layerGroups.map(({label,ids},i)=><option key={i} value={i}>{t(...label)} · {ids.filter(id=>on[id]).length}/{ids.length}</option>)}
        </select>
        {LAYERS.map((layer) => (
          <button
            type="button"
            key={layer.id}
            className={layerGroups[group]!.ids.includes(layer.id) ? "" : "otherGroup"}
            aria-pressed={on[layer.id]}
            onClick={() => toggle(layer.id)}
          >
            {t(layer.vi, layer.en)}
          </button>
        ))}
      </div>
      <div className="assemblyBar read-switch" role="group" aria-label={t("Mẫu ghép hình","Assembly presets")}>
        <strong>{t("Mẫu ghép","Examples")}</strong>
        {assemblies.map(({label,tri,steps,hideSides})=><button type="button" key={label[1]}
          onClick={()=>showExample({tri,steps,on:hideSides ? layersFor(new Set()) : sidesOnly})}>{t(...label)}</button>)}
        <button type="button" onClick={()=>showExample({tri,steps:[[0,1,2],[1,0,9],[2,9,1]],on:sidesOnly})}>
          {t("Mẫu trung tuyến","Median example")}</button>
      </div>
      <div className="studioGrid" onKeyDown={e=>{
        if (e.key==="Escape") {
          if (reviewing) replay.close();
          else if (angleBuild.open) angleBuild.show(false);
          else if (editor.picking!==null) editor.pick(null);
          else editor.reset();
        }
      }}>
        <div>
          <div className="read-switch stepTools">
            {steps.length > 0 && <button type="button" className="stepReplayToggle"
              aria-pressed={reviewing} disabled={editor.editing!==null || editor.picking!==null}
              onClick={()=>{
                setDrag(null);
                if (reviewing) replay.close();
                else { angleBuild.show(false); replay.seek(1); }
              }}>
              {reviewing ? t("Trở lại dựng hình","Back to drawing") : t("Xem từng bước","Review steps")}
            </button>}
            {!reviewing && <>
            {([
              ["angles","Dựng theo hai góc","Build from two angles"],
              ["sides","Dựng theo ba cạnh","Build from three sides"],
              ["included","Hai cạnh và góc xen giữa","Two sides and included angle"],
              ["opposite","Hai cạnh và góc không xen giữa","Two sides and non-included angle"],
              ["height","Đáy, chiều cao hoặc diện tích","Base with height or area"],
              ["medians","Dựng theo ba trung tuyến","Build from three medians"],
              ["altitudes","Dựng theo ba đường cao","Build from three altitudes"],
            ] as const).map(([mode,vn,en])=>
              <button key={mode} type="button" aria-expanded={angleBuild.mode===mode}
                disabled={editor.editing!==null || editor.picking!==null}
                onClick={()=>angleBuild.setMode(angleBuild.mode===mode?null:mode)}>
                {t(vn,en)}
              </button>)}
            <button type="button" disabled={steps.length>=limit || editor.editing!==null} onClick={addFreePoint}>{t("+ Điểm tự do","+ Free point")}</button>
            <button type="button" onClick={()=>edit({on:sidesOnly})}>{t("Chỉ giữ lớp ABC","Keep only ABC layer")}</button>
            </>}
            {reviewing && <small>{t("Bản gốc được giữ nguyên.","Original drawing preserved.")}</small>}
          </div>
          {editor.picking!==null && <div className="stepPrompt" aria-live="polite">
            {editor.op===free ? t("Chạm nơi muốn đặt điểm","Tap to place the point")
              : t("Chọn điểm ","Pick point ")+(editor.picking+1)+"/"+editor.refs.length+
                (editor.picking ? " · "+editor.refs.slice(0,editor.picking).map(pointName).join(" → ") : "")}
            <button type="button" onClick={()=>editor.pick(null)}>{t("Dừng","Stop")}</button>
          </div>}
          {!reviewing && angleBuild.panel(next=>{
            const layer=angleBuild.mode;
            edit({tri:next,on:layer==="medians" || layer==="altitudes"?{...on,[layer]:true}:on});
          })}
          <svg
            data-replay={reviewing}
            data-picking={editor.picking!==null}
            onClick={e=>{
              if (editor.picking===null || editor.op!==free) return;
              const matrix = svg.current?.getScreenCTM?.();
              if (!matrix) return;
              const p = new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
              editor.locate({x:clamp(p.x,24,bounds("x")), y:clamp(p.y,24,bounds("y"))});
            }}
            ref={svg}
            viewBox={[frame.left, frame.top, frame.width, frame.height].join(" ")}
            width="100%"
            role="group"
            aria-label={t("Tam giác ABC và các thành phần đang bật", "Triangle ABC and the active components")}
            style={{ touchAction: reviewing ? "auto" : "none", maxHeight: "70vh" }}
            onPointerMove={move}
            onPointerUp={() => setDrag(null)}
            onPointerCancel={() => setDrag(null)}
            onPointerLeave={() => setDrag(null)}
          >
            {figure && on.medial && (
              <polygon points={figure.midpoints.map(p => [p.x, p.y].join(",")).join(" ")}
                fill="#087a7918" stroke="#087a79" strokeWidth="2" />
            )}
            {figure && on.angleBisectors && figure.angleFeet.map((q, i) =>
              line("angle-" + i, tri[vertices[i]!], q, "#ad3075", "9 5"))}
            {figure && on.gergonne && figure.touch.map((q, i) =>
              line("contact-" + i, tri[vertices[i]!], q, "#167065", "5 3"))}
            {figure && on.circumcircle && (
              <circle
                cx={figure.circumcenter.x}
                cy={figure.circumcenter.y}
                r={figure.circumradius}
                fill="none"
                stroke="#2f7fd1"
                strokeWidth="1.5"
                strokeDasharray="6 5"
              />
            )}
            {figure && on.nine && (
              <circle
                cx={figure.nineCenter.x}
                cy={figure.nineCenter.y}
                r={figure.nineRadius}
                fill="none"
                stroke="#cd7816"
                strokeWidth="1.8"
              />
            )}
            {figure && on.incircle && (
              <circle
                cx={figure.incenter.x}
                cy={figure.incenter.y}
                r={figure.inradius}
                fill="none"
                stroke="#ad3075"
                strokeWidth="1.7"
              />
            )}

            {figure &&
              on.medians &&
              figure.midpoints.map((m, i) =>
                line(
                  `median-${i}`,
                  [tri.a, tri.b, tri.c][i]!,
                  m,
                  "#2f7fd1",
                  "7 4",
                ),
              )}
            {figure &&
              on.altitudes &&
              figure.feet.map((f, i) =>
                line(`altitude-${i}`, [tri.a, tri.b, tri.c][i]!, f, "#c0392b", "5 4"),
              )}
            {figure &&
              on.bisectors &&
              figure.midpoints.map((m, i) => {
                const side = [
                  [tri.b, tri.c],
                  [tri.c, tri.a],
                  [tri.a, tri.b],
                ][i]!;
                const dir = perpendicular(side[0]!, side[1]!);
                const [s, e] = extend(
                  m,
                  { x: m.x + dir.x, y: m.y + dir.y },
                  800,
                );
                return line(`bisector-${i}`, s, e, "#6553b5");
              })}
            {figure && on.euler && (
              <>
                {Math.hypot(
                  figure.orthocenter.x - figure.circumcenter.x,
                  figure.orthocenter.y - figure.circumcenter.y,
                ) > 1e-6 &&
                  (() => {
                    const [s, e] = extend(
                      figure.circumcenter,
                      figure.orthocenter,
                      90,
                    );
                    return line("euler", s, e, "#0c8873", "2 4");
                  })()}
              </>
            )}

            {figure && on.orthic && (
              <polygon
                points={figure.feet.map((p) => `${p.x},${p.y}`).join(" ")}
                fill="#cd781622"
                stroke="#cd7816"
                strokeWidth="1.7"
                strokeDasharray="6 4"
              />
            )}
            {on.sides && (
              <polygon
                points={[tri.a, tri.b, tri.c].map((p) => `${p.x},${p.y}`).join(" ")}
                fill="#1896af18"
                stroke="currentColor"
                strokeWidth="2"
              />
            )}

            {figure &&
              on.nine &&
              figure.ninePoints.map((p, i) => (
                <circle key={`nine-${i}`} cx={p.x} cy={p.y} r="3" fill="#cd7816" />
              ))}
            {figure &&
              (on.incircle || on.gergonne) &&
              figure.touch.map((p, i) => (
                <circle key={`touch-${i}`} cx={p.x} cy={p.y} r="3" fill="#ad3075" />
              ))}

            <g strokeWidth="2.6" fill="none" pointerEvents="none" strokeLinejoin="round">
              {shapes.map((shape,i)=>shape && !hidden(steps[i]![0]!) &&
                <g key={i} data-step={i+1} strokeWidth={replay.at===i+1 ? 4 : undefined} color={stepColor(i)} stroke="currentColor">
                  <StepDrawing shape={shape} kind={kindOf(steps[i]![0]!)}/>
                </g>)}
            </g>
            {guide && <g data-diagonals="" pointerEvents="none">
              {line("ac",guide[0]!,guide[2]!,"#08786d","8 5")}
              {line("bd",guide[1]!,guide[3]!,"#6553b5","8 5")}
            </g>}
            {labels}
            {angleLabels}
            {handles.map(({name,p,text,color},i) => {
              const at = vertexLabels[i]!;
              const nameText = (typeof name === "number" ? t("Điểm tự do ","Free point ") : t("Đỉnh ", "Vertex ")) + text;
              const valueText = "x " + fmt(p.x) + ", y " + fmt(p.y);
              return (
                <g key={name} className="movableVertex" role="group"
                  aria-label={nameText + ", " + valueText}
                  onPointerDown={start(name)}
                  onKeyDown={event => {
                    if (event.key === "Home" || event.key === "End") {
                      event.preventDefault();
                      place(name,event.key === "Home" ? 24 : bounds("x"),p.y);
                      return;
                    }
                    const x = Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft");
                    const y = Number(event.key === "ArrowDown") - Number(event.key === "ArrowUp");
                    if (!x && !y) return;
                    event.preventDefault();
                    const step = event.shiftKey ? 10 : 1;
                    const from = name===editor.editing && editor.op===free ? editor.candidate?.point ?? p : p;
                    place(name, from.x + x * step, from.y + y * step);
                  }}>
                  {at && <line x1={p.x} y1={p.y} x2={at.x} y2={at.y} stroke="currentColor" strokeWidth="1.2" />}
                  <circle className="vertexHit" cx={p.x} cy={p.y} r={19*marker} fill="transparent"
                    tabIndex={reviewing?-1:0} aria-disabled={reviewing || undefined} role="slider" aria-label={nameText} aria-valuemin={24} aria-valuemax={bounds("x")}
                    aria-valuenow={p.x} aria-valuetext={valueText}
                    aria-description={t("Trái phải chỉnh x, lên xuống chỉnh y. Giữ Shift để đi 10 px.","Left and right adjust x, up and down adjust y. Hold Shift for 10 px.")}/>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={6*marker}
                    fill={color}
                    stroke="#fff"
                    strokeWidth="1.5"
                  />
                  {at && <text x={at.x} y={at.y+5*marker} style={{fontSize:16*marker}} textAnchor="middle" fill="currentColor"
                    paintOrder="stroke" stroke="var(--sheet)" strokeWidth="5">
                    {text}
                  </text>}
                </g>
              );
            })}
            {!reviewing && angleBuild.preview}
            {!reviewing && <StepOverlay editor={editor} vi={vi} targets={targets} marker={marker}/>}
            {!!replay.at && !hidden(shown.at(-1)![0]!) && <g data-editor="" pointerEvents="none"
              stroke={stepColor(replay.at-1)} fill="none" strokeWidth={2*marker}>
              {[shapes.at(-1)?.point,shapes.at(-1)?.second].map((p,i)=>p &&
                <circle key={i} cx={p.x} cy={p.y} r={12*marker}/>)}
            </g>}
          </svg>
        </div>
        {reviewing ? <StepReplay parent={parent} vi={vi} rows={steps} shapes={allShapes} replay={replay}/> :
        <StepPanel vi={vi} rows={steps} shapes={shapes} editor={editor} change={steps=>edit({steps})}
          undo={past.length ? ()=>travel(true) : steps.length ? ()=>{
            editor.reset();
            setFuture(prev=>[...prev,drawing]);
            setDrawing({...drawing,steps:steps.slice(0,-1)});
            say("");
          } : undefined}
          redo={future.length ? ()=>travel(false) : undefined}/>}
        <div>
          <ul className="compositeLegend" aria-label={t("Màu sắc các thành phần", "Component colours")}>
            {[
              ["currentColor", "Cạnh tam giác", "Triangle sides"],
              ["#2f7fd1", "Trung tuyến · đường tròn ngoại tiếp", "Medians · circumcircle"],
              ["#c0392b", "Đường cao", "Altitudes"],
              ["#6553b5", "Trung trực", "Perpendicular bisectors"],
              ["#ad3075", "Phân giác · nội tiếp", "Angle bisectors · incircle"],
              ["#0c8873", "Đường Euler", "Euler line"],
              ["#087a79", "Tam giác trung bình", "Medial triangle"],
              ["#167065", "Đường qua T", "Gergonne cevians"],
              ["#cd7816", "Chín điểm · tam giác trực tâm", "Nine points · orthic triangle"],
            ].filter((_,i)=>[on.sides,on.medians || on.circumcircle,on.altitudes,on.bisectors,
              on.angleBisectors || on.incircle,on.euler,on.medial,on.gergonne,on.nine || on.orthic][i])
              .map(([color, viLabel, enLabel]) => (
              <li key={viLabel}>
                <span
                  className="compositeSwatch"
                  style={{ background: color }}
                  aria-hidden="true"
                />
                {t(viLabel!, enLabel!)}
              </li>
            ))}
          </ul>
          <details className="vertexPanel">
            <summary>{t("Tọa độ A, B, C", "Coordinates of A, B, C")}</summary>
            <p>{t("Tọa độ tính theo px từ góc trên trái. Dùng phím mũi tên trên từng đỉnh, giữ Shift để đi 10 px.", "Pixels from the top left. Use arrow keys on a vertex, or Shift and an arrow to move 10 px.")}</p>
            <div className="coeff">
              {vertices.map(id => (["x", "y"] as const).map(axis => (
                <label key={id + axis}>{id.toUpperCase()} · {axis} ≈ {+tri[id][axis].toFixed(2)}
                  <input type="range" disabled={reviewing} aria-label={id.toUpperCase() + " " + axis} min={24} max={bounds(axis)}
                    value={Math.round(tri[id][axis])} onChange={e => {
                      const p = { ...tri[id], [axis]: +e.target.value };
                      place(id, p.x, p.y);
                    }} />
                </label>
              )))}
            </div>
          </details>
          <div className="read-switch">
            <button type="button" onClick={() => { editor.reset(); edit({tri:samples[0]!.tri,steps:[],on:layersFor(defaultLayers)}); setDrag(null); }}>
              {t("Về hình mặc định", "Reset figure")}
            </button>
            <button type="button" onClick={() => save(false)}>{t("Lưu hình", "Save figure")}</button>
            <button type="button" onClick={() => save(true)}>{t("Mở hình", "Load figure")}</button>
            {["SVG", "PNG", "PDF"].map(format => <button key={format} type="button"
              onClick={() => svg.current && download(svg.current, format).catch(() => say(t("Xuất hình thất bại.", "Export failed.")))}>
              {(reviewing ? t("Tải bước này · ","Download step · ") : t("Tải ", "Download ")) + format}
            </button>)}
          </div>
          {reviewing && <small>{t("Lưu và chia sẻ giữ đủ các bước. Tệp tải về chỉ có hình đang xem.","Saving and sharing keep every step. Downloads capture the current view.")}</small>}
          <FigureAddress tool="phuc-hop" values={[...coordinates(tri),...LAYERS.map(l=>Number(on[l.id])),...steps.flat()]} />
          {message && <p role="status">{message}</p>}
        </div>
        <aside>
          {figure ? (
            <>
              <table className="compositeValues">
                <caption>
                  {t("Số đo theo đơn vị quy ước (40 px = 1 đơn vị)", "Measurements in display units (40 px = 1 unit)")}
                </caption>
                <tbody>
                  {valueRows.map(([name, v]) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p role="status">
                {t("Tam giác ABC hợp lệ.", "Triangle ABC is valid.")}{" "}
                {!figure.acute &&
                  t(
                    "Tam giác này không nhọn, nên H không còn là tâm nội tiếp của tam giác trực tâm.",
                    "This triangle is not acute, so H is not the incenter of the orthic triangle.",
                  )}
              </p>
              {on.euler && distance(figure.circumcenter, figure.orthocenter) < 1e-6 &&
                <p>{t("O, G và H trùng nhau. Không có đường Euler duy nhất.", "O, G and H coincide. There is no unique Euler line.")}</p>}
              {labels.includes(null) && <p>{t("Có điểm ngoài khung hoặc thiếu chỗ đặt nhãn.", "Some points are outside the frame or lack space for labels.")}</p>}
              <ul className="compositeChecks">
                {figure.checks.map((check, i) => (
                  <li key={i}>
                    <span aria-hidden="true">{check.error < 1e-6 ? "✓" : "≈"}</span>{" "}
                    {t(...check.label)}{" "}
                    <small>
                      {check.error < 1e-6
                        ? t("(khớp)", "(matches)")
                        : `${t("sai số", "error")} ${check.error.toExponential(1)}`}
                    </small>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p role="status">
              {t(
                "Ba điểm đang thẳng hàng nên hình suy biến. Kéo một đỉnh ra khỏi đường thẳng.",
                "The three points are collinear, so the figure is degenerate. Drag a vertex off the line.",
              )}
            </p>
          )}

          <h3>{t("Tính chất của hình đang bật", "Properties of the active layers")}</h3>
          {figure && LAYERS.filter((layer) => on[layer.id]).map((layer) => {
            const property = PROPERTIES[layer.id];
            return (
              <details key={layer.id}>
                <summary>{t(...property.title)}</summary>
                <p>{t(...property.statement)}</p>
                <p>
                  <strong>{t("Cách chứng minh", "Proof")}</strong>
                </p>
                <ol>
                  {property.proof.map((step, i) => (
                    <li key={i}>{t(...step)}</li>
                  ))}
                </ol>
              </details>
            );
          })}
        </aside>
      </div>
    </section>
  );
}
