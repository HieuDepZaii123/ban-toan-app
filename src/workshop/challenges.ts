import { hasLine, hasPoint, type Board, type P } from "./rulerCompass.ts";

type Text = [vi: string, en: string];

export type Challenge = {
  id: string;
  title: Text;
  task: Text;
  hint: Text;
  /** Fewest steps we know; matching it earns the second star. */
  par: number;
  points: P[];
  lines: [number, number][];
  done: (board: Board) => boolean;
  /** One known solution, by coordinates of the points it uses (checked in tests). */
  solution: ["line" | "circle", P, P][];
};

const deg = Math.PI / 180;

const A1 = { x: 130, y: 170 }, B1 = { x: 230, y: 170 };
const apex = (sign: 1 | -1) => ({ x: 180, y: 170 - sign * 50 * Math.sqrt(3) });

const A2 = { x: 110, y: 140 }, B2 = { x: 250, y: 140 };
const M2 = { x: 180, y: 140 };

const A4 = { x: 150, y: 180 }, B4 = { x: 250, y: 180 };

const A5 = { x: 90, y: 200 }, B5 = { x: 270, y: 200 };
const C5 = { x: 90 + 130 * Math.cos(50 * deg), y: 200 - 130 * Math.sin(50 * deg) };
const D5 = { x: 90 + 180 * Math.cos(50 * deg), y: 200 - 180 * Math.sin(50 * deg) };
const E5 = { x: B5.x + D5.x - A5.x, y: B5.y + D5.y - A5.y };

const A6 = { x: 100, y: 190 }, B6 = { x: 260, y: 200 }, C6 = { x: 170, y: 70 };
function circumcenter(a: P, b: P, c: P): P {
  const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
  const sq = (p: P) => p.x * p.x + p.y * p.y;
  return {
    x: (sq(a) * (b.y - c.y) + sq(b) * (c.y - a.y) + sq(c) * (a.y - b.y)) / d,
    y: (sq(a) * (c.x - b.x) + sq(b) * (a.x - c.x) + sq(c) * (b.x - a.x)) / d,
  };
}
const O6 = circumcenter(A6, B6, C6);
const reflect = (p: P, q: P) => ({ x: 2 * q.x - p.x, y: 2 * q.y - p.y });
const apexOf = (u: P, v: P) => {
  // the intersection of circle(u, through v) and circle(v, through u) on the left of u→v
  const m = { x: (u.x + v.x) / 2, y: (u.y + v.y) / 2 };
  const h = (Math.sqrt(3) / 2);
  return { x: m.x + h * (v.y - u.y), y: m.y - h * (v.x - u.x) };
};

const A7 = { x: 140, y: 190 }, B7 = { x: 220, y: 190 };
const square = (sign: 1 | -1) => ({ c: { x: 220, y: 190 - sign * 80 }, d: { x: 140, y: 190 - sign * 80 } });

export const CHALLENGES: Challenge[] = [
  {
    id: "tam-giac-deu",
    title: ["Tam giác đều", "Equilateral triangle"],
    task: ["Dựng tam giác đều có một cạnh là AB.", "Construct an equilateral triangle on side AB."],
    hint: ["Hai đường tròn bán kính AB, tâm A và tâm B, cắt nhau ở đỉnh thứ ba.", "Two circles of radius AB, centred at A and B, meet at the third vertex."],
    par: 4,
    points: [A1, B1],
    lines: [[0, 1]],
    done: (b) => ([1, -1] as const).some((s) => hasLine(b, A1, apex(s)) && hasLine(b, B1, apex(s))),
    solution: [["circle", A1, B1], ["circle", B1, A1], ["line", A1, apex(1)], ["line", B1, apex(1)]],
  },
  {
    id: "trung-diem",
    title: ["Trung điểm", "Midpoint"],
    task: ["Dựng trung điểm của đoạn AB.", "Construct the midpoint of AB."],
    hint: ["Nối hai giao điểm của đường tròn tâm A qua B và đường tròn tâm B qua A.", "Join the two meeting points of the circle at A through B and the circle at B through A."],
    par: 3,
    points: [A2, B2],
    lines: [[0, 1]],
    done: (b) => hasPoint(b, M2),
    solution: [["circle", A2, B2], ["circle", B2, A2], ["line", apexOf(A2, B2), apexOf(B2, A2)]],
  },
  {
    id: "trung-truc",
    title: ["Đường trung trực", "Perpendicular bisector"],
    task: ["Dựng đường trung trực của đoạn AB.", "Construct the perpendicular bisector of AB."],
    hint: ["Mọi điểm cách đều A và B đều nằm trên đường này. Hai giao điểm của hai đường tròn bằng nhau là hai điểm như vậy.", "Every point equally far from A and B lies on it. Two equal circles give two such points."],
    par: 3,
    points: [A2, B2],
    lines: [],
    done: (b) => hasLine(b, M2, { x: 180, y: 40 }),
    solution: [["circle", A2, B2], ["circle", B2, A2], ["line", apexOf(A2, B2), apexOf(B2, A2)]],
  },
  {
    id: "vuong-goc",
    title: ["Vuông góc tại A", "Perpendicular at A"],
    task: ["Dựng đường thẳng vuông góc với AB tại A.", "Construct the line perpendicular to AB at A."],
    hint: ["Lấy một điểm đối xứng với B qua A trên đường AB, rồi dựng trung trực của hai điểm đó.", "Find the reflection of B through A on line AB, then bisect those two points."],
    par: 4,
    points: [A4, B4],
    lines: [[0, 1]],
    done: (b) => hasLine(b, A4, { x: 150, y: 80 }),
    solution: [
      ["circle", A4, B4],
      ["circle", B4, reflect(B4, A4)],
      ["circle", reflect(B4, A4), B4],
      ["line", apexOf(B4, reflect(B4, A4)), apexOf(reflect(B4, A4), B4)],
    ],
  },
  {
    id: "phan-giac",
    title: ["Phân giác", "Angle bisector"],
    task: ["Dựng tia phân giác của góc BAC.", "Construct the bisector of angle BAC."],
    hint: ["Đặt trên AC một điểm D sao cho AD = AB. Hình thoi có ba đỉnh A, B, D cho đường chéo là phân giác.", "Mark D on AC with AD = AB. The rhombus on A, B, D has the bisector as a diagonal."],
    par: 4,
    points: [A5, B5, C5],
    lines: [[0, 1], [0, 2]],
    done: (b) => hasLine(b, A5, { x: A5.x + 100 * Math.cos(25 * deg), y: A5.y - 100 * Math.sin(25 * deg) }),
    solution: [["circle", A5, B5], ["circle", B5, A5], ["circle", D5, A5], ["line", A5, E5]],
  },
  {
    id: "tam-ngoai-tiep",
    title: ["Tâm đường tròn qua ba điểm", "Centre through three points"],
    task: ["Dựng tâm O của đường tròn đi qua A, B và C.", "Construct the centre O of the circle through A, B and C."],
    hint: ["O nằm trên trung trực của AB và trên trung trực của BC.", "O lies on the bisector of AB and on the bisector of BC."],
    par: 6,
    points: [A6, B6, C6],
    lines: [],
    done: (b) => hasPoint(b, O6),
    solution: [
      ["circle", A6, B6], ["circle", B6, A6], ["line", apexOf(A6, B6), apexOf(B6, A6)],
      ["circle", B6, C6], ["circle", C6, B6], ["line", apexOf(B6, C6), apexOf(C6, B6)],
    ],
  },
  {
    id: "hinh-vuong",
    title: ["Hình vuông", "Square"],
    task: ["Dựng hình vuông có một cạnh là AB.", "Construct a square on side AB."],
    hint: ["Dựng đường vuông góc tại A, lấy D trên đó với AD = AB, rồi tìm đỉnh thứ tư bằng hai đường tròn.", "Raise the perpendicular at A, mark D on it with AD = AB, then find the fourth vertex with two circles."],
    par: 8,
    points: [A7, B7],
    lines: [[0, 1]],
    done: (b) => ([1, -1] as const).some((s) => {
      const { c, d } = square(s);
      return hasLine(b, A7, d) && hasLine(b, B7, c) && hasLine(b, c, d);
    }),
    solution: [
      ["circle", A7, B7],
      ["circle", B7, reflect(B7, A7)],
      ["circle", reflect(B7, A7), B7],
      ["line", apexOf(B7, reflect(B7, A7)), apexOf(reflect(B7, A7), B7)],
      ["circle", square(1).d, A7],
      ["circle", B7, A7],
      ["line", square(1).d, square(1).c],
      ["line", B7, square(1).c],
    ],
  },
];

export function challengeById(id: string | null): Challenge | undefined {
  return CHALLENGES.find((c) => c.id === id);
}
