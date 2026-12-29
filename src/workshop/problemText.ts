/**
 * Đọc một đề hình học phẳng viết bằng tiếng Việt như trong sách: "Cho tam giác ABC,
 * M là trung điểm AB, N là trung điểm AC. Chứng minh MN ∥ BC." Kết quả là các điểm,
 * các phép dựng (dùng chung với bảng dựng hình) và các điều cần chứng minh.
 */
import { derive, type FigureLink, type Named } from "./linkedFigures.ts";
import type { Relation } from "./symbolic.ts";
import { examine } from "./analyzeFigure.ts";
import type { ExampleBoard } from "./theoremExamples.ts";

export type ProblemGoal = { kind: Relation; names: string[]; text: string; group?: string; alt?: string[] };
export type ProblemCircle = { center: string; through: string };
export type Problem = {
  points: Named[];
  links: FigureLink[];
  segs: [string, string][];
  circles: ProblemCircle[];
  hidden: string[];
  givens: string[];
  goals: ProblemGoal[];
  errors: string[];
};

const P = "([A-Z]\\d?'?)";
const PAIR = `${P}${P}`;
const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** Bỏ dấu từng chữ, giữ nguyên độ dài để cắt câu gốc theo đúng vị trí. */
function foldChar(c: string) {
  const f = c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
  return f.length === 1 ? f : c;
}

/**
 * Chuẩn hóa đề: bản "folded" có từ khóa viết thường không dấu, tên điểm (chữ in hoa) giữ nguyên;
 * bản "orig" là câu gốc cùng độ dài, dùng để báo lỗi bằng đúng chữ người dùng gõ.
 */
function prepare(text: string) {
  const orig = text
    .replace(/\r/g, "")
    .replace(/[“”"]/g, "")
    .replace(/\/\/|∥/g, " ∥ ")
    .replace(/⊥|⟂/g, " ⊥ ")
    .replace(/[ \t]+/g, " ")
    .trim();
  const folded = [...orig]
    .map(foldChar)
    .join("")
    .replace(/\b([a-z]+)\b/gi, (w) => (/^[A-Z]\d?'?$/.test(w) || /^[A-Z]{2,4}$/.test(w) ? w : w.toLowerCase()));
  return folded.length === orig.length ? { folded, orig } : { folded, orig: folded };
}

/** Cắt cả hai bản theo cùng chỗ, bỏ chữ nối ở đầu và dấu câu ở cuối. */
function pieces(folded0: string, orig: string, re: RegExp, lead: RegExp) {
  const out: { f: string; o: string }[] = [];
  // Dấu phẩy trong danh sách tên điểm ("A, B, C thuộc (O)") không phải chỗ ngắt câu.
  const folded = folded0.replace(/(?<=(?:^|[,(\uE000.\n] ?|\b(?:cho|lay|goi|va|minh|rang|biet) )[A-Z]\d?'?),(?= ?[A-Z]\d?'?(?:,| va | thang| la | lan | thuoc| nam| tren| cung| o tren|\)))/g, "\uE000");
  let from = 0;
  const g = new RegExp(re.source, "g");
  const take = (end: number) => {
    let f = folded.slice(from, end), o = orig.slice(from, end);
    const l = lead.exec(f)?.[0].length ?? 0;
    const t = /[\s.,;:]+$/.exec(f)?.[0].length ?? 0;
    f = f.slice(l, f.length - t);
    o = o.slice(l, o.length - t);
    const ls = f.length - f.trimStart().length;
    if (f.trim()) out.push({ f: f.trim().replace(/\uE000/g, ","), o: o.slice(ls).trim() });
  };
  for (let m = g.exec(folded); m; m = g.exec(folded)) {
    if (m[0].length === 0) {
      g.lastIndex++;
      continue;
    }
    // Không cắt bên trong dấu ngoặc, ví dụ "(A, B là các tiếp điểm)".
    const before = folded.slice(from, m.index);
    if ((before.match(/\(/g)?.length ?? 0) > (before.match(/\)/g)?.length ?? 0)) continue;
    take(m.index);
    from = m.index + m[0].length;
  }
  take(folded.length);
  return out;
}

type Ctx = {
  pts: Map<string, Named>;
  links: FigureLink[];
  segs: [string, string][];
  circles: ProblemCircle[];
  hidden: string[];
  givens: string[];
  errors: string[];
  triangles: string[][];
  onCircle: Map<string, number>;
  reserved: Set<string>;
};

function seg(ctx: Ctx, a: string, b: string) {
  if (a === b) return;
  if (!ctx.segs.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) ctx.segs.push([a, b]);
}
function outline(ctx: Ctx, names: string[]) {
  names.forEach((n, i) => seg(ctx, n, names[(i + 1) % names.length]!));
}
function has(ctx: Ctx, ...names: string[]) {
  const miss = names.find((n) => !ctx.pts.has(n));
  if (miss) ctx.errors.push(`Chưa có điểm ${miss}. Hãy cho điểm này trước khi dùng.`);
  return !miss;
}
function fresh(ctx: Ctx, name: string, why: string) {
  if (ctx.pts.has(name)) {
    ctx.errors.push(`Điểm ${name} đã có rồi, không thể ${why}. Hãy đặt tên khác.`);
    return false;
  }
  return true;
}
function free(ctx: Ctx, name: string, x: number, y: number) {
  ctx.pts.set(name, { name, x, y });
}
/** Chạy một phép dựng và thêm các điểm ra vào bảng. */
function link(ctx: Ctx, shape: FigureLink["shape"], anchors: string[], outputs: Record<string, string>, sides = 0) {
  if (!has(ctx, ...anchors)) return false;
  const made = derive(shape, anchors.map((a) => ctx.pts.get(a)!), sides);
  if (!made || Object.keys(outputs).some((k) => !made[k])) {
    ctx.errors.push(`Không dựng được ${Object.values(outputs).join(", ")}: hình bị suy biến (ví dụ ba điểm thẳng hàng hoặc hai đường song song).`);
    return false;
  }
  for (const [k, target] of Object.entries(outputs)) {
    const p = made[k]!;
    ctx.pts.set(target, { name: target, x: p.x, y: p.y });
  }
  ctx.links.push({ shape, sides, anchors, outputs });
  return true;
}
/** Điểm phụ: lấy một chữ cái chưa xuất hiện trong đề, để lời chứng minh vẫn đọc được. */
function helper(ctx: Ctx) {
  const used = new Set([...ctx.pts.keys(), ...ctx.reserved]);
  const n = [..."KLPQRSTUVXYEFGJ"].find((x) => !used.has(x)) ?? [...ALPHA].map((x) => x + "1").find((x) => !used.has(x)) ?? "Z1";
  ctx.reserved.add(n);
  return n;
}

// Vị trí đẹp cho các điểm tự do, theo tọa độ màn hình (trục y hướng xuống).
const TRI: [number, number][] = [[250, 70], [90, 330], [450, 330]];
const QUAD: [number, number][] = [[140, 80], [420, 60], [470, 330], [80, 310]];

function triangle(ctx: Ctx, n: string[], kind: string, at?: string) {
  const [A, B, C] = n as [string, string, string];
  if (n.some((x) => ctx.pts.has(x))) {
    if (!has(ctx, ...n)) return;
  } else if (!kind) {
    n.forEach((x, i) => free(ctx, x, ...TRI[i]!));
  } else {
    const apex = at && n.includes(at) ? at : A;
    const [y, z] = n.filter((x) => x !== apex) as [string, string];
    if (kind === "deu") {
      free(ctx, B, 110, 330);
      free(ctx, C, 430, 330);
      link(ctx, "equilateral", [C, B], { C: A });
    } else if (kind === "can") {
      free(ctx, y, 100, 330);
      free(ctx, z, 440, 330);
      link(ctx, "isosceles", [z, y], { C: apex });
    } else {
      free(ctx, apex, 120, 330);
      free(ctx, y, 460, 330);
      link(ctx, kind === "vuong can" ? "rightIso" : "right", [apex, y], { C: z });
    }
  }
  outline(ctx, n);
  ctx.triangles.push(n);
}

const QUADS: Record<string, { shape: FigureLink["shape"]; free: number; vi: string }> = {
  "hinh binh hanh": { shape: "parallel", free: 3, vi: "hình bình hành" },
  "hinh chu nhat": { shape: "rectangle", free: 2, vi: "hình chữ nhật" },
  "hinh vuong": { shape: "square", free: 2, vi: "hình vuông" },
  "hinh thoi": { shape: "rhombus", free: 2, vi: "hình thoi" },
  "hinh thang can": { shape: "trapezoid", free: 2, vi: "hình thang cân" },
};

function quad(ctx: Ctx, kind: string, n: string[]) {
  if (n.some((x) => ctx.pts.has(x))) {
    ctx.errors.push(`Tứ giác ${n.join("")} dùng lại điểm đã có. Hãy đặt tên khác.`);
    return;
  }
  const [A, B, C, D] = n as [string, string, string, string];
  const q = QUADS[kind];
  if (!q) {
    n.forEach((x, i) => free(ctx, x, ...QUAD[i]!));
  } else if (q.free === 3) {
    free(ctx, A, 170, 90);
    free(ctx, B, 470, 90);
    free(ctx, C, 390, 320);
    link(ctx, "parallel", [A, B, C], { D });
  } else {
    // Các hình mẫu dựng trên cạnh AB theo chiều ngược kim đồng hồ trên màn hình.
    free(ctx, A, 130, 330);
    free(ctx, B, 430, 330);
    link(ctx, q.shape, [A, B], { C, D });
  }
  outline(ctx, n);
}

function hypothesis(ctx: Ctx, s0: string, said = s0): boolean {
  const s = s0.replace(/^(cho|goi|lay|ke|ve|dung|biet|voi)\s+/, "").replace(/^(cho|goi|lay|ke)\s+/, "");
  let m: RegExpExecArray | null;

  if ((m = new RegExp(`^tam giac ${P}${P}${P}(?: (?:co ba goc )?nhon)?(?: (vuong can|vuong|can) tai ${P}| (deu))?(?: noi tiep (?:duong tron )?\\(?${P}\\)?)?$`).exec(s))) {
    const n = [m[1]!, m[2]!, m[3]!];
    if (m[7] && ctx.circles.some((k) => k.center === m![7]) && !m[4] && !m[6]) {
      for (const X of n) onCircle(ctx, m[7], X);
      outline(ctx, n);
      ctx.triangles.push(n);
      ctx.givens.push(`Tam giác ${n.join("")} nội tiếp (${m[7]})`);
      return true;
    }
    triangle(ctx, n, m[6] ? "deu" : m[4] ?? "", m[5]);
    ctx.givens.push(`Tam giác ${n.join("")}${m[6] ? " đều" : m[4] ? ` ${m[4] === "vuong" ? "vuông" : m[4] === "can" ? "cân" : "vuông cân"} tại ${m[5]}` : ""}`);
    if (m[7]) circumcenter(ctx, m[7], n);
    return true;
  }
  if ((m = new RegExp(`^(tu giac|hinh binh hanh|hinh chu nhat|hinh vuong|hinh thoi|hinh thang can) ${P}${P}${P}${P}$`).exec(s))) {
    quad(ctx, m[1]!, [m[2]!, m[3]!, m[4]!, m[5]!]);
    ctx.givens.push(`${QUADS[m[1]!]?.vi ?? "tứ giác"} ${m[2]}${m[3]}${m[4]}${m[5]}`.replace(/^./, (c) => c.toUpperCase()));
    return true;
  }
  if ((m = new RegExp(`^(${P}(?:, ?${P})+) (?:lan luot )?la trung diem (?:cua )?(?:cac (?:doan (?:thang )?|canh) )?(${PAIR}(?:, ?${PAIR})+)$`).exec(s))) {
    const names = m[1]!.split(/, ?/);
    const pairs = m[m.length - 1 - 0] ? s.slice(s.lastIndexOf("trung diem")).match(/[A-Z]\d?'?[A-Z]\d?'?/g) ?? [] : [];
    if (names.length !== pairs.length) {
      ctx.errors.push(`Có ${names.length} điểm nhưng ${pairs.length} đoạn thẳng trong câu "${said}".`);
      return true;
    }
    names.forEach((n, i) => {
      const [a, b] = pairs[i]!.match(/[A-Z]\d?'?/g)! as [string, string];
      if (fresh(ctx, n, "làm trung điểm") && link(ctx, "mid", [a, b], { M: n })) {
        seg(ctx, a, b);
        ctx.givens.push(`${n} là trung điểm ${a}${b}`);
      }
    });
    return true;
  }
  if ((m = new RegExp(`^${P} la trung diem (?:cua )?(?:doan (?:thang )?|canh )?${PAIR}$`).exec(s))) {
    if (fresh(ctx, m[1]!, "làm trung điểm") && link(ctx, "mid", [m[2]!, m[3]!], { M: m[1]! })) {
      seg(ctx, m[2]!, m[3]!);
      ctx.givens.push(`${m[1]} là trung điểm ${m[2]}${m[3]}`);
    }
    return true;
  }
  if ((m = new RegExp(`^${P} la hinh chieu (?:vuong goc )?(?:cua )?${P} (?:len|tren|xuong) (?:duong thang |canh )?${PAIR}$`).exec(s)) ||
      (m = new RegExp(`^${P}${P} (?:⊥|vuong goc (?:voi )?)\\s*${PAIR}(?: \\(?(?:tai ${P}|${P} (?:thuoc|tren) ${PAIR})\\)?)?$`).exec(s))) {
    let H: string, A: string, B: string, C: string;
    if (s.includes("hinh chieu")) [H, A, B, C] = [m[1]!, m[2]!, m[3]!, m[4]!];
    else {
      const named = m[5] ?? m[6];
      // "AH ⊥ BC" với H chưa có: H là chân đường vuông góc từ A.
      if (ctx.pts.has(m[2]!) && !ctx.pts.has(m[1]!)) [H, A] = [m[1]!, m[2]!];
      else [H, A] = [named ?? m[2]!, m[1]!];
      [B, C] = [m[3]!, m[4]!];
    }
    if (fresh(ctx, H, "làm chân đường vuông góc") && link(ctx, "perp", [B, C, A], { H })) {
      seg(ctx, A, H);
      seg(ctx, B, H);
      seg(ctx, C, H);
      ctx.givens.push(`${A}${H} ⊥ ${B}${C} tại ${H}`);
    }
    return true;
  }
  // Đường cao, trung tuyến, phân giác: "AH là đường cao", "đường cao AH", "AM là trung tuyến của tam giác ABC".
  const CEV = "(cao|trung tuyen|phan giac(?: trong)?)";
  if ((m = new RegExp(`^${P}${P} la (?:duong )?${CEV}(?: (?:cua )?(?:goc ${P}|tam giac ${P}${P}${P}))?$`).exec(s))) {
    cevian(ctx, m[1]!, m[2]!, m[3]!, m[5] ? [m[5], m[6]!, m[7]!] : undefined);
    return true;
  }
  // "đường cao AH", "các đường cao BE và CF cắt nhau tại H", "ba trung tuyến AM, BN, CP".
  if ((m = new RegExp(`^(?:cac |hai |ba )?(?:duong )?${CEV} (${PAIR}(?:(?:, ?| va )${PAIR})*)(?: (?:cua )?tam giac ${P}${P}${P})?(?: cat nhau tai ${P})?$`).exec(s))) {
    const kind = m[1]!;
    const pairs = m[2]!.match(/[A-Z]\d?'?[A-Z]\d?'?/g) ?? [];
    const tm = /tam giac ([A-Z]\d?'?)([A-Z]\d?'?)([A-Z]\d?'?)/.exec(s);
    const meet = / cat nhau tai ([A-Z]\d?'?)$/.exec(s)?.[1];
    const made = pairs.map((pq) => {
      const [A, X] = pq.match(/[A-Z]\d?'?/g)! as [string, string];
      return cevian(ctx, A, X, kind, tm ? [tm[1]!, tm[2]!, tm[3]!] : undefined) ? [A, X] : null;
    });
    if (meet) {
      const [u, v] = made;
      if (!u || !v) ctx.errors.push(`Cần hai đường để lấy giao điểm ${meet}.`);
      else if (fresh(ctx, meet, "làm giao điểm") && link(ctx, "intersect", [...u, ...v], { P: meet })) {
        for (const x of [...u, ...v]) seg(ctx, x, meet);
        ctx.givens.push(`${u.join("")} cắt ${v.join("")} tại ${meet}`);
      }
    }
    return true;
  }
  // "D, E lần lượt là hình chiếu của H lên AB, AC".
  if ((m = new RegExp(`^(${P}(?:, ?${P})+) (?:lan luot )?la hinh chieu (?:vuong goc )?(?:cua )?${P} (?:len|tren|xuong) (?:cac )?(?:duong thang |canh )?(${PAIR}(?:, ?${PAIR})+)$`).exec(s))) {
    const names = m[1]!.split(/, ?/);
    const from = s.match(/hinh chieu (?:vuong goc )?(?:cua )?([A-Z]\d?'?)/)![1]!;
    const pairs = s.slice(s.search(/ (?:len|tren|xuong) /)).match(/[A-Z]\d?'?[A-Z]\d?'?/g) ?? [];
    if (names.length !== pairs.length) {
      ctx.errors.push(`Có ${names.length} điểm nhưng ${pairs.length} đường thẳng trong câu "${said}".`);
      return true;
    }
    names.forEach((n, i) => {
      const [x, y] = pairs[i]!.match(/[A-Z]\d?'?/g)! as [string, string];
      if (fresh(ctx, n, "làm hình chiếu") && link(ctx, "perp", [x, y, from], { H: n })) {
        seg(ctx, from, n);
        seg(ctx, x, n);
        seg(ctx, y, n);
        ctx.givens.push(`${n} là hình chiếu của ${from} lên ${x}${y}`);
      }
    });
    return true;
  }
  if ((m = new RegExp(`^${P} la giao (?:diem )?(?:cua )?(?:hai )?(?:duong thang |doan thang |doan )?${PAIR} va ${PAIR}$`).exec(s)) ||
      (m = new RegExp(`^${PAIR} (?:cat|giao) ${PAIR} tai ${P}$`).exec(s))) {
    const I = s.startsWith(m[1]! + " la") ? m[1]! : m[5]!;
    const [a, b, c, d] = s.startsWith(m[1]! + " la") ? [m[2]!, m[3]!, m[4]!, m[5]!] : [m[1]!, m[2]!, m[3]!, m[4]!];
    if (fresh(ctx, I, "làm giao điểm") && link(ctx, "intersect", [a, b, c, d], { P: I })) {
      for (const x of [a, b, c, d]) seg(ctx, x, I);
      ctx.givens.push(`${I} là giao điểm của ${a}${b} và ${c}${d}`);
    }
    return true;
  }
  if ((m = new RegExp(`^${P} (?:la diem )?doi xung (?:voi |cua )?${P} qua (?:diem )?${P}$`).exec(s)) ||
      (m = new RegExp(`^tren tia doi (?:cua )?tia ${P}${P} (?:lay )?(?:diem )?${P} sao cho ${P}${P} = ${P}${P}$`).exec(s))) {
    let D: string, A: string, M: string;
    if (s.startsWith("tren tia doi")) [M, A, D] = [m[1]!, m[2]!, m[3]!];
    else [D, A, M] = [m[1]!, m[2]!, m[3]!];
    if (fresh(ctx, D, "làm điểm đối xứng") && link(ctx, "halfTurn", [M, A], { Q: D })) {
      seg(ctx, A, D);
      ctx.givens.push(`${D} đối xứng với ${A} qua ${M}`);
    }
    return true;
  }
  if ((m = new RegExp(`^${P} (?:la diem )?doi xung (?:voi |cua )?${P} qua (?:duong thang |canh )?${PAIR}$`).exec(s))) {
    const [D, A, B, C] = [m[1]!, m[2]!, m[3]!, m[4]!];
    if (fresh(ctx, D, "làm điểm đối xứng") && link(ctx, "mirror", [B, C, A], { Q: D })) {
      seg(ctx, A, D);
      ctx.givens.push(`${D} đối xứng với ${A} qua ${B}${C}`);
    }
    return true;
  }
  if ((m = new RegExp(`^${P} la (trong tam|truc tam|tam duong tron ngoai tiep)(?: (?:cua )?(?:tam giac )?${P}${P}${P})?$`).exec(s))) {
    const tri = m[3] ? [m[3], m[4]!, m[5]!] : ctx.triangles[ctx.triangles.length - 1];
    if (!tri) {
      ctx.errors.push(`Chưa có tam giác nào để lấy ${m[2] === "trong tam" ? "trọng tâm" : m[2] === "truc tam" ? "trực tâm" : "tâm đường tròn ngoại tiếp"}.`);
      return true;
    }
    const [X, kind, n] = [m[1]!, m[2]!, tri];
    if (kind === "tam duong tron ngoai tiep") circumcenter(ctx, X, n);
    else if (fresh(ctx, X, "làm tâm") && link(ctx, "centers", n, { [kind === "trong tam" ? "G" : "H"]: X })) {
      if (kind === "trong tam") for (const v of n) seg(ctx, v, X);
      else for (const v of n) seg(ctx, v, X);
      ctx.givens.push(`${X} là ${kind === "trong tam" ? "trọng tâm" : "trực tâm"} tam giác ${n.join("")}`);
    }
    return true;
  }
  // "Cho đường tròn (O)", "đường tròn (O; R)", "đường tròn tâm O".
  if ((m = new RegExp(`^duong tron (?:tam ${P}|\\(${P}(?:; ?R)?\\))(?: ban kinh R)?$`).exec(s))) {
    circleAt(ctx, m[1] ?? m[2]!);
    return true;
  }
  if ((m = new RegExp(`^duong tron (?:tam ${P}|\\(${P}\\)) duong kinh ${PAIR}$`).exec(s))) {
    const O = m[1] ?? m[2]!;
    return hypothesis(ctx, `duong tron (${O})`) && hypothesis(ctx, `${m[3]}${m[4]} la duong kinh cua (${O})`);
  }
  // "dây AB", "dây cung CD của (O)", "hai dây AB và CD cắt nhau tại I".
  if ((m = new RegExp(`^(?:mot |hai |cac )?day (?:cung )?${PAIR}(?: va ${PAIR})?(?: (?:cua|thuoc) (?:duong tron )?\\(?${P}\\)?)?(?: cat nhau tai ${P})?$`).exec(s))) {
    const O = m[5] ?? ctx.circles[ctx.circles.length - 1]?.center;
    if (!O) {
      ctx.errors.push(`Chưa có đường tròn để lấy dây ${m[1]}${m[2]}.`);
      return true;
    }
    const ends = [m[1]!, m[2]!, ...(m[3] ? [m[3], m[4]!] : [])];
    // Hai dây cắt nhau: đặt bốn đầu mút xen kẽ trên đường tròn.
    const at = m[6] && m[3] ? [120, 330, 215, 35] : [];
    ends.forEach((X, i) => {
      if (!ctx.pts.has(X)) onCircle(ctx, O, X, at[i]);
    });
    seg(ctx, m[1]!, m[2]!);
    if (m[3]) seg(ctx, m[3], m[4]!);
    if (m[6] && m[3] && fresh(ctx, m[6], "làm giao điểm") && link(ctx, "intersect", ends, { P: m[6] })) {
      ctx.givens.push(`${m[1]}${m[2]} cắt ${m[3]}${m[4]} tại ${m[6]}`);
    }
    return true;
  }
  // "A, B là hai điểm thuộc (O)", "lấy C trên (O)", "C là điểm bất kì trên đường tròn (O)".
  if ((m = new RegExp(`^(${P}(?:, ?${P})*(?: va ${P})?) (?:la )?(?:hai |ba |bon |cac )?(?:diem )?(?:bat ki |bat ky |tuy y |phan biet |di dong )?(?:thuoc|nam tren|tren|o tren) (?:duong tron )?\\(?${P}\\)?(?: \\(.*\\))?$`).exec(s))) {
    const O = m[m.length - 1]!;
    const names = m[1]!.split(/, ?| va /).filter(Boolean);
    if (!ctx.circles.some((k) => k.center === O) && !circleAt(ctx, O)) return true;
    for (const X of names) onCircle(ctx, O, X);
    return true;
  }
  // "M nằm ngoài (O)", "điểm M ở ngoài đường tròn (O)".
  if ((m = new RegExp(`^(?:diem )?${P} (?:nam |o )?ngoai (?:duong tron )?\\(?${P}\\)?$`).exec(s))) {
    const [M, O] = [m[1]!, m[2]!];
    if (!circleAt(ctx, O) || !fresh(ctx, M, "làm điểm ngoài đường tròn")) return true;
    const c = ctx.circles.find((k) => k.center === O)!;
    const o = ctx.pts.get(O)!, t = c.through ? ctx.pts.get(c.through)! : null;
    const R = t ? Math.hypot(t.x - o.x, t.y - o.y) : RADIUS;
    free(ctx, M, o.x + 2.3 * R, o.y + 0.35 * R);
    ctx.givens.push(`${M} nằm ngoài (${O})`);
    return true;
  }
  // "Từ M kẻ hai tiếp tuyến MA, MB với (O) (A, B là các tiếp điểm)".
  if ((m = new RegExp(`^(?:tu (?:diem )?${P},? )?(?:ke |ve )?(?:hai )?tiep tuyen ${P}${P}, ?${P}${P} (?:voi|den|toi|cua) (?:duong tron )?\\(?${P}\\)?(?: \\(.*\\))?$`).exec(s))) {
    const [M, A, M2, B, O] = [m[2]!, m[3]!, m[4]!, m[5]!, m[6]!];
    if (M2 !== M || (m[1] && m[1] !== M)) {
      ctx.errors.push(`Hai tiếp tuyến phải cùng đi qua một điểm, ví dụ MA, MB.`);
      return true;
    }
    const c = ctx.circles.find((k) => k.center === O);
    if (!c) {
      ctx.errors.push(`Chưa có đường tròn (${O}).`);
      return true;
    }
    if (!has(ctx, M) || !fresh(ctx, A, "làm tiếp điểm") || !fresh(ctx, B, "làm tiếp điểm")) return true;
    if (link(ctx, "tangents", [O, throughOf(ctx, O)!, M], { T: A, U: B })) {
      seg(ctx, M, A);
      seg(ctx, M, B);
      seg(ctx, O, A);
      seg(ctx, O, B);
      ctx.givens.push(`${M}${A}, ${M}${B} là hai tiếp tuyến của (${O}) tại ${A}, ${B}`);
    }
    return true;
  }
  if ((m = new RegExp(`^${PAIR} la duong kinh (?:cua )?(?:duong tron )?\\(?${P}\\)?$`).exec(s))) {
    const [A, B, O] = [m[1]!, m[2]!, m[3]!];
    if (ctx.circles.some((k) => k.center === O)) {
      if ((ctx.pts.has(A) || onCircle(ctx, O, A)) && fresh(ctx, B, "làm đầu mút đường kính") && link(ctx, "halfTurn", [O, A], { Q: B })) {
        seg(ctx, A, B);
        ctx.givens.push(`${A}${B} là đường kính của (${O})`);
      }
      return true;
    }
    if (!ctx.pts.has(A) && !ctx.pts.has(B)) {
      free(ctx, A, 110, 230);
      free(ctx, B, 430, 230);
    }
    if (fresh(ctx, O, "làm tâm") && link(ctx, "mid", [A, B], { M: O })) {
      seg(ctx, A, B);
      ctx.circles.push({ center: O, through: A });
      ctx.givens.push(`${A}${B} là đường kính của (${O})`);
    }
    return true;
  }
  if ((m = new RegExp(`^(?:duong thang )?${PAIR} cat (?:duong tron )?\\(?${P}\\)? (?:tai (?:diem )?(?:thu hai )?)?${P}(?: khac ${P})?$`).exec(s))) {
    const [A, B, O, X] = [m[1]!, m[2]!, m[3]!, m[4]!];
    const c = ctx.circles.find((k) => k.center === O);
    if (!c) {
      ctx.errors.push(`Chưa có đường tròn (${O}).`);
      return true;
    }
    if (!fresh(ctx, X, "làm giao điểm") || !has(ctx, A, B)) return true;
    const T = throughOf(ctx, O)!;
    const made = derive("lineCircle", [A, B, O, T].map((n) => ctx.pts.get(n)!));
    if (!made) {
      ctx.errors.push(`Đường thẳng ${A}${B} không cắt (${O}).`);
      return true;
    }
    // Lấy giao điểm khác các điểm đã có trên đường tròn.
    const known = [A, B].map((n) => ctx.pts.get(n)!);
    const pick = (["P", "Q"] as const).find((k) => made[k] && known.every((p) => Math.hypot(p.x - made[k]!.x, p.y - made[k]!.y) > 1e-6));
    if (!pick) {
      ctx.errors.push(`Đường thẳng ${A}${B} không cắt (${O}) tại điểm mới.`);
      return true;
    }
    link(ctx, "lineCircle", [A, B, O, T], { [pick]: X });
    seg(ctx, A, X);
    seg(ctx, B, X);
    ctx.givens.push(`${A}${B} cắt (${O}) tại ${X}`);
    return true;
  }
  if ((m = new RegExp(`^(?:duong thang )?qua ${P},? (?:ke |ve )?(?:duong thang )?(song song|vuong goc) (?:voi )?${PAIR},? cat (?:canh |duong thang )?${PAIR} tai ${P}$`).exec(s))) {
    const [M, kind, B, C, X, Y, N] = [m[1]!, m[2]!, m[3]!, m[4]!, m[5]!, m[6]!, m[7]!];
    if (!fresh(ctx, N, "làm giao điểm")) return true;
    const h = helper(ctx);
    ctx.givens.push(`Lấy thêm điểm ${h} trên đường thẳng qua ${M} ${kind === "song song" ? "song song" : "vuông góc"} với ${B}${C}`);
    const ok = kind === "song song" ? link(ctx, "parallelLine", [B, C, M], { D: h }) : link(ctx, "perp", [B, C, M], { H: h });
    if (ok && link(ctx, "intersect", [M, h, X, Y], { P: N })) {
      seg(ctx, M, N);
      seg(ctx, X, N);
      seg(ctx, Y, N);
      ctx.givens.push(`Đường thẳng qua ${M} ${kind === "song song" ? "song song" : "vuông góc"} với ${B}${C} cắt ${X}${Y} tại ${N}`);
    }
    return true;
  }
  if ((m = new RegExp(`^(?:noi |ve )?(?:doan thang |doan )?${PAIR}$`).exec(s))) {
    if (has(ctx, m[1]!, m[2]!)) seg(ctx, m[1]!, m[2]!);
    return true;
  }
  return false;
}

const CIRCLE_ANGLES = [125, 235, 320, 45, 180, 270, 90, 0];
/** Đặt một điểm mới trên đường tròn (O), mỗi điểm một góc khác nhau cho hình dễ nhìn. */
function onCircle(ctx: Ctx, O: string, X: string, deg?: number) {
  const c = ctx.circles.find((k) => k.center === O);
  if (!c) {
    ctx.errors.push(`Chưa có đường tròn (${O}). Hãy cho đường tròn trước, ví dụ "Cho đường tròn (${O})".`);
    return false;
  }
  if (!fresh(ctx, X, "đặt trên đường tròn")) return false;
  const used = ctx.onCircle.get(O) ?? 0;
  if (!c.through) {
    const o = ctx.pts.get(O)!;
    const r = ((deg ?? CIRCLE_ANGLES[0]!) * Math.PI) / 180;
    free(ctx, X, o.x + RADIUS * Math.cos(r), o.y - RADIUS * Math.sin(r));
    c.through = X;
    ctx.onCircle.set(O, 1);
    ctx.givens.push(`${X} thuộc (${O})`);
    return true;
  }
  const through = ctx.pts.get(c.through)!, center = ctx.pts.get(O)!;
  // Góc của điểm đi qua đã có, tính theo cùng chiều với phép quay của bảng dựng hình.
  const base = (Math.atan2(-(through.y - center.y), through.x - center.x) * 180) / Math.PI;
  const angle = (((deg ?? CIRCLE_ANGLES[used % CIRCLE_ANGLES.length]!) - base) % 360 + 360) % 360 || 200;
  ctx.onCircle.set(O, used + 1);
  if (!link(ctx, "turn", [O, c.through], { Q: X }, angle)) return false;
  ctx.givens.push(`${X} thuộc (${O})`);
  return true;
}
function circleAt(ctx: Ctx, O: string) {
  if (ctx.circles.some((k) => k.center === O)) return true;
  if (!fresh(ctx, O, "làm tâm đường tròn")) return false;
  free(ctx, O, 280, 220);
  ctx.circles.push({ center: O, through: "" });
  ctx.onCircle.set(O, 0);
  ctx.givens.push(`Đường tròn (${O})`);
  return true;
}
const RADIUS = 150;
/** Điểm cố định trên đường tròn dùng làm bán kính; nếu đề chưa có, lấy thêm một điểm phụ. */
function throughOf(ctx: Ctx, O: string) {
  const c = ctx.circles.find((k) => k.center === O);
  if (!c) return undefined;
  if (!c.through) {
    const t = helper(ctx);
    const o = ctx.pts.get(O)!;
    free(ctx, t, o.x - RADIUS * 0.6, o.y + RADIUS * 0.8);
    c.through = t;
    ctx.givens.push(`Lấy thêm điểm ${t} trên (${O}) để vẽ bán kính`);
  }
  return c.through;
}

const CEV_WORD: Record<string, string> = { cao: "đường cao", "trung tuyen": "trung tuyến", "phan giac": "phân giác", "phan giac trong": "phân giác" };
function cevian(ctx: Ctx, A: string, X: string, kind: string, tri0?: string[]) {
  const tri = tri0 ?? ctx.triangles.find((t) => t.includes(A));
  const [B, C] = (tri ?? []).filter((x) => x !== A);
  const word = CEV_WORD[kind] ?? kind;
  if (!B || !C) {
    ctx.errors.push(`Không biết ${A}${X} là ${word} của tam giác nào. Hãy cho tam giác trước.`);
    return false;
  }
  if (!fresh(ctx, X, `làm chân ${word}`)) return false;
  const ok =
    kind === "cao" ? link(ctx, "perp", [B, C, A], { H: X }) : kind === "trung tuyen" ? link(ctx, "mid", [B, C], { M: X }) : link(ctx, "bisect", [B, A, C], { D: X });
  if (ok) {
    seg(ctx, A, X);
    seg(ctx, B, X);
    seg(ctx, C, X);
    ctx.givens.push(`${A}${X} là ${word} của tam giác ${tri!.join("")}`);
  }
  return ok;
}

function circumcenter(ctx: Ctx, O: string, n: string[]) {
  if (fresh(ctx, O, "làm tâm đường tròn ngoại tiếp") && link(ctx, "centers", n, { O })) {
    ctx.circles.push({ center: O, through: n[0]! });
    ctx.givens.push(`${O} là tâm đường tròn ngoại tiếp tam giác ${n.join("")}`);
  }
}

function goal(s0: string, out: ProblemGoal[]): boolean {
  const s = s0.replace(/^(rang|la|:)\s*/, "").trim();
  let m: RegExpExecArray | null;
  const push = (kind: Relation, names: string[], text: string, group?: string) => out.push({ kind, names, text, ...(group ? { group } : {}) });
  if ((m = new RegExp(`^${PAIR} (?:∥|song song (?:voi )?)\\s*${PAIR}$`).exec(s))) {
    push("parallel", [m[1]!, m[2]!, m[3]!, m[4]!], `${m[1]}${m[2]} ∥ ${m[3]}${m[4]}`);
    return true;
  }
  if ((m = new RegExp(`^${PAIR} (?:⊥|vuong goc (?:voi )?)\\s*${PAIR}$`).exec(s))) {
    push("perpendicular", [m[1]!, m[2]!, m[3]!, m[4]!], `${m[1]}${m[2]} ⊥ ${m[3]}${m[4]}`);
    return true;
  }
  if ((m = new RegExp(`^${PAIR} = (?:1/2 ?${PAIR}|${PAIR} ?/ ?2|${PAIR} ?: ?2)$`).exec(s))) {
    const [c, d] = m[3] ? [m[3], m[4]!] : m[5] ? [m[5], m[6]!] : [m[7]!, m[8]!];
    push("half", [m[1]!, m[2]!, c, d], `${m[1]}${m[2]} = ${c}${d}/2`);
    return true;
  }
  if ((m = new RegExp(`^${PAIR} = 2 ?${PAIR}$`).exec(s))) {
    push("half", [m[3]!, m[4]!, m[1]!, m[2]!], `${m[1]}${m[2]} = 2${m[3]}${m[4]}`);
    return true;
  }
  if ((m = new RegExp(`^2 ?${PAIR} = ${PAIR}$`).exec(s))) {
    push("half", [m[1]!, m[2]!, m[3]!, m[4]!], `${m[1]}${m[2]} = ${m[3]}${m[4]}/2`);
    return true;
  }
  if ((m = new RegExp(`^${PAIR} = ${PAIR}$`).exec(s))) {
    push("equal", [m[1]!, m[2]!, m[3]!, m[4]!], `${m[1]}${m[2]} = ${m[3]}${m[4]}`);
    return true;
  }
  const ANG = `(?:goc |∠ ?|\\\\widehat\\{?)${P}${P}${P}\\}?`;
  if ((m = new RegExp(`^${ANG} = ${ANG}$`).exec(s))) {
    const [a, b, c, d, e, f] = [m[1]!, m[2]!, m[3]!, m[4]!, m[5]!, m[6]!];
    push("angle", [a, b, c, d, e, f], `∠${a}${b}${c} = ∠${d}${e}${f}`);
    out[out.length - 1]!.alt = [a, b, c, f, e, d];
    return true;
  }
  if ((m = new RegExp(`^${P}${P} la (?:tia |duong )?phan giac (?:cua )?goc ${P}${P}${P}$`).exec(s))) {
    const [v, x, a, b, c] = [m[1]!, m[2]!, m[3]!, m[4]!, m[5]!];
    if (b !== v) return false;
    push("angle", [a, v, x, x, v, c], `∠${a}${v}${x} = ∠${x}${v}${c}`, `${v}${x} là phân giác góc ${a}${b}${c}`);
    out[out.length - 1]!.alt = [a, v, x, c, v, x];
    return true;
  }
  if ((m = new RegExp(`^${P}, ?${P},? (?:va )?${P} thang hang$`).exec(s))) {
    push("collinear", [m[1]!, m[2]!, m[3]!], `${m[1]}, ${m[2]}, ${m[3]} thẳng hàng`);
    return true;
  }
  if ((m = new RegExp(`^${P} la trung diem (?:cua )?(?:doan (?:thang )?)?${PAIR}$`).exec(s))) {
    push("midpoint", [m[2]!, m[3]!, m[1]!], `${m[1]} là trung điểm ${m[2]}${m[3]}`);
    return true;
  }
  if ((m = new RegExp(`^(?:tu giac )?${P}${P}${P}${P} (?:la )?(?:tu giac )?noi tiep(?: (?:duoc )?(?:trong )?(?:mot )?duong tron)?$`).exec(s)) ||
      (m = new RegExp(`^(?:bon diem )?${P}, ?${P}, ?${P},? (?:va )?${P} (?:cung )?(?:thuoc|nam tren) (?:mot )?duong tron$`).exec(s))) {
    push("cyclic", [m[1]!, m[2]!, m[3]!, m[4]!], `${m[1]}, ${m[2]}, ${m[3]}, ${m[4]} cùng thuộc một đường tròn`);
    return true;
  }
  if ((m = new RegExp(`^tam giac ${P}${P}${P} can tai ${P}$`).exec(s))) {
    const [y, z] = [m[1]!, m[2]!, m[3]!].filter((x) => x !== m![4]);
    if (!y || !z) return false;
    push("equal", [m[4]!, y, m[4]!, z], `${m[4]}${y} = ${m[4]}${z}`, `Tam giác ${m[1]}${m[2]}${m[3]} cân tại ${m[4]}`);
    return true;
  }
  if ((m = new RegExp(`^tam giac ${P}${P}${P} vuong tai ${P}$`).exec(s))) {
    const [y, z] = [m[1]!, m[2]!, m[3]!].filter((x) => x !== m![4]);
    if (!y || !z) return false;
    push("perpendicular", [m[4]!, y, m[4]!, z], `${m[4]}${y} ⊥ ${m[4]}${z}`, `Tam giác ${m[1]}${m[2]}${m[3]} vuông tại ${m[4]}`);
    return true;
  }
  if ((m = new RegExp(`^(?:tu giac )?${P}${P}${P}${P} la hinh (binh hanh|chu nhat|thoi|vuong)$`).exec(s))) {
    const [A, B, C, D] = [m[1]!, m[2]!, m[3]!, m[4]!];
    const kind = m[5]!;
    const name = `${A}${B}${C}${D} là hình ${{ "binh hanh": "bình hành", "chu nhat": "chữ nhật", thoi: "thoi", vuong: "vuông" }[kind]}`;
    push("parallel", [A, B, D, C], `${A}${B} ∥ ${D}${C}`, name);
    push("parallel", [A, D, B, C], `${A}${D} ∥ ${B}${C}`, name);
    if (kind === "chu nhat" || kind === "vuong") push("perpendicular", [A, B, A, D], `${A}${B} ⊥ ${A}${D}`, name);
    if (kind === "thoi" || kind === "vuong") push("equal", [A, B, A, D], `${A}${B} = ${A}${D}`, name);
    return true;
  }
  return false;
}

/** Tách đề thành từng mệnh đề và đọc lần lượt. */
export function parseProblem(text: string): Problem {
  const ctx: Ctx = { pts: new Map(), links: [], segs: [], circles: [], hidden: [], givens: [], errors: [], triangles: [], onCircle: new Map(), reserved: new Set() };
  const goals: ProblemGoal[] = [];
  const { folded, orig } = prepare(text);
  for (const x of folded.match(/[A-Z]\d?'?/g) ?? []) ctx.reserved.add(x);
  const proveAt = folded.search(/\b(hay chung minh|chung minh|c\/m)\b/);
  const cut = proveAt < 0 ? folded.length : proveAt;
  const hypo = pieces(
    folded.slice(0, cut),
    orig.slice(0, cut),
    /\n|[.;]\s*(?=[A-Za-z]|$)|,\s*(?=(?:cho|goi|lay|ke|ve|dung|tren|tu|biet|va|cac|hai|ba|diem|day|duong thang|duong tron|qua|duong cao|duong trung tuyen|trung tuyen|phan giac|duong phan giac)\b)|,\s*(?=[A-Z]\d?'? (?!lan luot)|[A-Z]{2,4} (?!voi |den |toi |cua ))|,\s*(?=(?:[A-Z]\d?'?\uE000 ?)+(?:va )?[A-Z]\d?'? (?:la|thuoc|nam|lan luot|tren|o tren))|\s+va\s+(?=[A-Z]\d?'? la\b)|\b[a-e]\)\s*/,
    /^(?:va|,)?\s*/,
  );
  for (const p of hypo) if (!hypothesis(ctx, p.f, p.o)) ctx.errors.push(`Chưa hiểu câu "${p.o}".`);
  if (proveAt >= 0) {
    const wants = pieces(
      folded.slice(cut),
      orig.slice(cut),
      /\n|;|\.\s*|\b[a-e]\)\s*|\s+va\s+(?=(?:[A-Z]{2}|[A-Z]\d?'?[,\uE000]|goc|∠|tam giac|tu giac|[A-Z]\d?'? la))|,\s*(?=(?:[A-Z]{2}|tam giac|tu giac))/,
      /^(?:(?:va|,|hay|chung minh|c\/m|rang|:)\s*)*/,
    );
    for (const w of wants) if (!goal(w.f, goals)) ctx.errors.push(`Chưa hiểu điều cần chứng minh "${w.o}".`);
  }
  for (const g of goals) for (const n of g.names) if (!ctx.pts.has(n)) ctx.errors.push(`Điều cần chứng minh nhắc tới ${n}, nhưng đề chưa cho điểm này.`);
  const goalsOk = goals.filter((g) => g.names.every((n) => ctx.pts.has(n)));
  for (const g of goalsOk) if (g.kind !== "collinear" && g.kind !== "cyclic" && g.kind !== "midpoint") {
    seg(ctx, g.names[0]!, g.names[1]!);
    seg(ctx, g.names[2]!, g.names[3]!);
  }
  return {
    points: [...ctx.pts.values()],
    links: ctx.links,
    segs: ctx.segs,
    circles: ctx.circles,
    hidden: ctx.hidden,
    givens: ctx.givens,
    goals: goalsOk,
    errors: [...new Set(ctx.errors)],
  };
}

/** Chứng minh một ý; với góc, thử cả hai chiều vì đề viết góc không định hướng. */
export function proveGoal(pb: Problem, g: ProblemGoal) {
  const at = (names: string[]) => names.map((n) => pb.points.find((p) => p.name === n)!);
  const first = examine(g.kind, at(g.names), pb.links);
  if (!g.alt || (first && first.status !== "different")) return first;
  return examine(g.kind, at(g.alt), pb.links) ?? first;
}

/** Chuyển hình của đề sang dạng bảng dựng hình dùng để mở và kéo thử. */
export function toBoard(pb: Problem): ExampleBoard {
  const index = new Map(pb.points.map((p, i) => [p.name, i]));
  const segs = pb.segs
    .map(([a, b]) => [index.get(a)!, index.get(b)!] as const)
    .map(([x, y]) => ({ a: Math.min(x, y), b: Math.max(x, y) }));
  const circles = pb.circles.map((c) => ({ a: index.get(c.center)!, b: index.get(c.through)! }));
  return { points: pb.points.map((p) => ({ ...p })), segs, circles, links: pb.links.map((l) => ({ ...l, anchors: [...l.anchors], outputs: { ...l.outputs } })) };
}


export const PROBLEM_PRESETS: { label: string; text: string }[] = [
  { label: "Đường trung bình", text: "Cho tam giác ABC, M là trung điểm AB, N là trung điểm AC. Chứng minh MN ∥ BC và MN = 1/2 BC." },
  { label: "Trung tuyến tam giác vuông", text: "Cho tam giác ABC vuông tại A, M là trung điểm BC. Chứng minh MA = MB." },
  { label: "Hình bình hành từ trung điểm", text: "Cho tam giác ABC, M là trung điểm BC. D đối xứng với A qua M. Chứng minh ABDC là hình bình hành." },
  { label: "Varignon", text: "Cho tứ giác ABCD. M, N, P, Q lần lượt là trung điểm AB, BC, CD, DA. Chứng minh MNPQ là hình bình hành." },
  { label: "Hai đường cao", text: "Cho tam giác ABC, AD vuông góc BC tại D, BE vuông góc AC tại E, AD cắt BE tại H. Chứng minh CH ⊥ AB và A, B, D, E cùng thuộc một đường tròn." },
  { label: "Hai tiếp tuyến", text: "Cho đường tròn (O), điểm M nằm ngoài (O). Từ M kẻ hai tiếp tuyến MA, MB với (O) (A, B là các tiếp điểm). Chứng minh MA = MB và OM ⊥ AB." },
  { label: "Góc chắn đường kính", text: "Cho đường tròn (O), AB là đường kính của (O), C thuộc (O). Chứng minh AC ⊥ BC." },
  { label: "Góc ở đáy tam giác cân", text: "Cho tam giác ABC cân tại A, AM là trung tuyến. Chứng minh góc ABC = góc ACB và AM là phân giác góc BAC." },
  { label: "Góc nội tiếp chắn nửa đường tròn", text: "Cho tam giác ABC nội tiếp đường tròn (O), D đối xứng với A qua O. Chứng minh DB ⊥ AB và DC ⊥ AC." },
];
