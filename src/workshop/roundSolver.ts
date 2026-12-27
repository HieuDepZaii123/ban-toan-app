/**
 * Bài tập nón, trụ, cầu: nhận dữ kiện kiểu đề thi (theo a hoặc bằng số), tìm các yếu tố còn lại,
 * diện tích xung quanh, toàn phần, thể tích và các thiết diện hay gặp, kèm lời giải từng bước.
 */
import { parseLength, plain, plainPi, texA } from "./solidSolver.ts";
import { num } from "./triangleSolver.ts";

export type RoundKind = "non" | "tru" | "cau";
type Field = { key: string; label: string; kind: "len" | "deg" | "area"; init: string };
export type RoundMode = { id: string; label: string; fields: Field[] };
export type RoundFact = { label: string; value: string };
export type RoundSolved = {
  kind: RoundKind;
  r: number;
  h: number;
  /** Nửa dây cung của thiết diện (nếu có), để vẽ. */
  chord?: number;
  /** Khoảng cách từ tâm (đáy hoặc cầu) đến vết thiết diện, để vẽ. */
  offset?: number;
  facts: RoundFact[];
  steps: string[];
};

const RAD = Math.PI / 180;
const len = (key: string, label: string, init: string): Field => ({ key, label, kind: "len", init });
const deg = (key: string, label: string, init: string): Field => ({ key, label, kind: "deg", init });

export const ROUND_KINDS: { id: RoundKind; name: string; title: string; modes: RoundMode[]; cut: Field | null; cutLabel: string }[] = [
  {
    id: "non",
    name: "Hình nón",
    title: "Hình nón đỉnh S, tâm đáy O, bán kính đáy r, chiều cao h = SO, đường sinh l = SA.",
    modes: [
      { id: "r-h", label: "Biết r và h", fields: [len("r", "Bán kính đáy r", "a"), len("h", "Chiều cao h", "a√3")] },
      { id: "r-l", label: "Biết r và đường sinh l", fields: [len("r", "Bán kính đáy r", "3a"), len("l", "Đường sinh l", "5a")] },
      { id: "l-dinh", label: "Biết l và góc ở đỉnh", fields: [len("l", "Đường sinh l", "2a"), deg("top", "Góc ở đỉnh", "60")] },
      { id: "r-day", label: "Biết r và góc giữa đường sinh và đáy", fields: [len("r", "Bán kính đáy r", "a"), deg("base", "Góc giữa đường sinh và đáy", "60")] },
      { id: "quay", label: "Quay tam giác ABC vuông tại A quanh AB", fields: [len("ab", "AB (trục quay)", "4a"), len("ac", "AC", "3a")] },
      { id: "thiet-dien", label: "Thiết diện qua trục là tam giác đều cạnh 2r", fields: [len("r", "Bán kính đáy r", "a")] },
    ],
    cut: len("d", "Khoảng cách từ O đến mặt phẳng", "a/2"),
    cutLabel: "Thiết diện qua đỉnh S, cách tâm đáy O một khoảng d",
  },
  {
    id: "tru",
    name: "Hình trụ",
    title: "Hình trụ có hai đáy tâm O, O', bán kính r, chiều cao h = OO'.",
    modes: [
      { id: "r-h", label: "Biết r và h", fields: [len("r", "Bán kính đáy r", "a"), len("h", "Chiều cao h", "2a")] },
      { id: "vuong", label: "Thiết diện qua trục là hình vuông", fields: [len("r", "Bán kính đáy r", "a")] },
      { id: "quay", label: "Quay hình chữ nhật ABCD quanh AB", fields: [len("ab", "AB (trục quay)", "3a"), len("bc", "BC", "a")] },
      { id: "sxq-r", label: "Biết r và diện tích xung quanh", fields: [len("r", "Bán kính đáy r", "a"), { key: "sxq", label: "Diện tích xung quanh (chia cho π)", kind: "area", init: "4a²" }] },
    ],
    cut: len("d", "Khoảng cách từ trục đến mặt phẳng", "a/2"),
    cutLabel: "Thiết diện song song với trục, cách trục một khoảng d",
  },
  {
    id: "cau",
    name: "Mặt cầu",
    title: "Mặt cầu tâm O bán kính R.",
    modes: [
      { id: "R", label: "Biết bán kính R", fields: [len("R", "Bán kính R", "a")] },
      { id: "S", label: "Biết diện tích mặt cầu", fields: [{ key: "S", label: "Diện tích mặt cầu (chia cho π)", kind: "area", init: "16a²" }] },
      { id: "cut-r", label: "Mặt phẳng cách tâm d cắt theo đường tròn bán kính r'", fields: [len("dd", "Khoảng cách d", "a"), len("rr", "Bán kính đường tròn r'", "a√3")] },
    ],
    cut: len("d", "Khoảng cách từ O đến mặt phẳng", "a/2"),
    cutLabel: "Mặt phẳng cách tâm O một khoảng d",
  },
];

/** Đọc diện tích dạng "4a²", "4a^2", "8" (đơn vị a²). */
function parseArea(raw: string, scale: number): number {
  const s = raw.trim().replace(/a\s*(²|\^\s*2)/gi, "a");
  const v = parseLength(s, scale);
  return /a/i.test(s) ? v * scale : v;
}

export function solveRound(kind: RoundKind, mode: string, raw: Record<string, string>, unit: string, cutOn: boolean): { ok: true; solved: RoundSolved } | { ok: false; message: string } {
  const def = ROUND_KINDS.find((k) => k.id === kind);
  if (!def) return { ok: false, message: "Chưa chọn khối." };
  const md = def.modes.find((m) => m.id === mode) ?? def.modes[0]!;
  const unitText = unit.trim();
  const sym = unitText === "" || /^a$/i.test(unitText);
  const scale = sym ? 1 : parseLength(unitText, 1);
  if (!(scale > 0)) return { ok: false, message: "Giá trị của $a$ phải là số dương, hoặc để chữ a." };
  const fields = [...md.fields, ...(cutOn && def.cut ? [def.cut] : [])];
  const v: Record<string, number> = {};
  for (const f of fields) {
    const text = raw[f.key] ?? f.init;
    const x = f.kind === "deg" ? Number(text.replace(",", ".")) : f.kind === "area" ? parseArea(text, scale) : parseLength(text, scale);
    if (!Number.isFinite(x) || x <= 0)
      return { ok: false, message: `Ô "${f.label}" chưa đúng. ${f.kind === "deg" ? "Nhập số đo góc bằng độ." : f.kind === "area" ? "Nhập như 4a² hoặc 12." : "Nhập độ dài như a, 2a, a√3 hoặc a√3/2."}` };
    v[f.key] = x;
  }
  const L = (x: number) => texA(x, 1, sym);
  const A2 = (x: number) => texA(x, 2, sym);
  const A3 = (x: number) => texA(x, 3, sym);
  const steps: string[] = [];
  const facts: RoundFact[] = [];
  const P = (label: string, x: number, power: number) => facts.push({ label, value: plain(x, power, sym) });
  const Ppi = (label: string, x: number, power: number) => facts.push({ label, value: plainPi(x, power, sym) });

  if (kind === "non") {
    let r: number, h: number;
    if (md.id === "r-h") {
      r = v.r!;
      h = v.h!;
    } else if (md.id === "r-l") {
      r = v.r!;
      if (!(v.l! > r)) return { ok: false, message: "Đường sinh phải dài hơn bán kính đáy." };
      h = Math.sqrt(v.l! ** 2 - r * r);
      steps.push(`Tam giác $SOA$ vuông tại $O$: $h = SO = \\sqrt{l^2 - r^2} = ${L(h)}$.`);
    } else if (md.id === "l-dinh") {
      if (!(v.top! > 0 && v.top! < 180)) return { ok: false, message: "Góc ở đỉnh phải lớn hơn 0° và nhỏ hơn 180°." };
      const half = (v.top! / 2) * RAD;
      r = v.l! * Math.sin(half);
      h = v.l! * Math.cos(half);
      steps.push(`Góc ở đỉnh là $\\widehat{ASB} = ${num(v.top!)}^\\circ$ nên $\\widehat{ASO} = ${num(v.top! / 2)}^\\circ$. Tam giác $SOA$ vuông tại $O$: $r = l\\sin ${num(v.top! / 2)}^\\circ = ${L(r)}$, $h = l\\cos ${num(v.top! / 2)}^\\circ = ${L(h)}$.`);
    } else if (md.id === "r-day") {
      if (!(v.base! > 0 && v.base! < 90)) return { ok: false, message: "Góc phải lớn hơn 0° và nhỏ hơn 90°." };
      r = v.r!;
      h = r * Math.tan(v.base! * RAD);
      steps.push(`$SO \\perp$ đáy nên góc giữa đường sinh $SA$ và đáy là $\\widehat{SAO} = ${num(v.base!)}^\\circ$: $h = r\\tan ${num(v.base!)}^\\circ = ${L(h)}$.`);
    } else if (md.id === "quay") {
      h = v.ab!;
      r = v.ac!;
      steps.push(`Quay tam giác $ABC$ vuông tại $A$ quanh cạnh $AB$ được hình nón đỉnh $B$, tâm đáy $A$: chiều cao $h = AB = ${L(h)}$, bán kính đáy $r = AC = ${L(r)}$, đường sinh là $BC$.`);
    } else {
      r = v.r!;
      h = r * Math.sqrt(3);
      steps.push(`Thiết diện qua trục là tam giác đều $SAB$ cạnh $AB = 2r$, nên đường sinh $l = 2r$ và $h = \\frac{2r\\sqrt3}{2} = r\\sqrt3 = ${L(h)}$.`);
    }
    const l = Math.hypot(r, h);
    if (md.id !== "r-l" && md.id !== "l-dinh" && md.id !== "thiet-dien") steps.push(`Đường sinh $l = \\sqrt{r^2 + h^2} = ${L(l)}$.`);
    else if (md.id === "thiet-dien") steps.push(`$l = 2r = ${L(l)}$.`);
    steps.push(
      `Diện tích xung quanh $S_{xq} = \\pi r l = ${A2(r * l)}\\pi$.`,
      `Diện tích toàn phần $S_{tp} = \\pi r l + \\pi r^2 = ${A2(r * l + r * r)}\\pi$.`,
      `Thể tích $V = \\frac{1}{3}\\pi r^2 h = ${A3((r * r * h) / 3)}\\pi$.`,
      `Thiết diện qua trục là tam giác cân $SAB$ có đáy $2r$, chiều cao $h$: diện tích $r\\cdot h = ${A2(r * h)}$.`,
    );
    P("Bán kính đáy r", r, 1);
    P("Chiều cao h", h, 1);
    P("Đường sinh l", l, 1);
    Ppi("Diện tích xung quanh", r * l, 2);
    Ppi("Diện tích toàn phần", r * l + r * r, 2);
    Ppi("Thể tích", (r * r * h) / 3, 3);
    P("Thiết diện qua trục", r * h, 2);
    const angle = (2 * Math.atan(r / h)) / RAD;
    facts.push({ label: "Góc ở đỉnh", value: `${num(angle).replace("{,}", ",")}°` });
    let chord: number | undefined, offset: number | undefined;
    if (cutOn) {
      const d = v.d!;
      if (!(d < h)) return { ok: false, message: "Khoảng cách từ O đến mặt phẳng qua đỉnh phải nhỏ hơn chiều cao h." };
      const x = (d * h) / Math.sqrt(h * h - d * d);
      if (!(x < r)) return { ok: false, message: "Mặt phẳng ở xa tâm quá, không cắt đáy theo một dây cung." };
      const half = Math.sqrt(r * r - x * x), sm = Math.hypot(x, h);
      chord = half;
      offset = x;
      steps.push(
        `Mặt phẳng qua $S$ cắt đáy theo dây $MN$. Gọi $K$ là trung điểm $MN$, $H$ là hình chiếu của $O$ lên $SK$. Vì $MN \\perp OK$ và $MN \\perp SO$ nên $MN \\perp (SOK)$, suy ra $OH \\perp (SMN)$ và $OH = d = ${L(d)}$.`,
        `Tam giác $SOK$ vuông tại $O$ có đường cao $OH$: $\\frac{1}{OH^2} = \\frac{1}{SO^2} + \\frac{1}{OK^2}$, nên $OK = \\frac{d\\cdot h}{\\sqrt{h^2 - d^2}} = ${L(x)}$.`,
        `$KM = \\sqrt{r^2 - OK^2} = ${L(half)}$, $SK = \\sqrt{SO^2 + OK^2} = ${L(sm)}$, nên $S_{SMN} = KM\\cdot SK = ${A2(half * sm)}$.`,
      );
      P("Diện tích thiết diện qua đỉnh", half * sm, 2);
    }
    return { ok: true, solved: { kind, r, h, chord, offset, facts, steps } };
  }

  if (kind === "tru") {
    let r: number, h: number;
    if (md.id === "r-h") {
      r = v.r!;
      h = v.h!;
    } else if (md.id === "vuong") {
      r = v.r!;
      h = 2 * r;
      steps.push(`Thiết diện qua trục là hình chữ nhật có cạnh $2r$ và $h$. Nó là hình vuông nên $h = 2r = ${L(h)}$.`);
    } else if (md.id === "quay") {
      h = v.ab!;
      r = v.bc!;
      steps.push(`Quay hình chữ nhật $ABCD$ quanh cạnh $AB$ được hình trụ có trục $AB$: $h = AB = ${L(h)}$, $r = BC = ${L(r)}$.`);
    } else {
      r = v.r!;
      h = v.sxq! / (2 * r);
      steps.push(`$S_{xq} = 2\\pi r h = ${A2(v.sxq!)}\\pi$ nên $h = \\frac{S_{xq}}{2\\pi r} = ${L(h)}$.`);
    }
    steps.push(
      `Diện tích xung quanh $S_{xq} = 2\\pi r h = ${A2(2 * r * h)}\\pi$.`,
      `Diện tích toàn phần $S_{tp} = 2\\pi r h + 2\\pi r^2 = ${A2(2 * r * h + 2 * r * r)}\\pi$.`,
      `Thể tích $V = \\pi r^2 h = ${A3(r * r * h)}\\pi$.`,
      `Thiết diện qua trục là hình chữ nhật $2r \\times h$, diện tích $2rh = ${A2(2 * r * h)}$.`,
    );
    P("Bán kính đáy r", r, 1);
    P("Chiều cao h", h, 1);
    Ppi("Diện tích xung quanh", 2 * r * h, 2);
    Ppi("Diện tích toàn phần", 2 * r * h + 2 * r * r, 2);
    Ppi("Thể tích", r * r * h, 3);
    P("Thiết diện qua trục", 2 * r * h, 2);
    let chord: number | undefined, offset: number | undefined;
    if (cutOn) {
      const d = v.d!;
      if (!(d < r)) return { ok: false, message: "Khoảng cách từ trục đến mặt phẳng phải nhỏ hơn bán kính đáy." };
      const half = Math.sqrt(r * r - d * d);
      chord = half;
      offset = d;
      steps.push(
        `Mặt phẳng song song với trục cắt hình trụ theo hình chữ nhật $MNN'M'$ với $MN$ là dây của đáy. Khoảng cách từ $O$ đến $MN$ bằng khoảng cách từ trục đến mặt phẳng, tức là $d = ${L(d)}$.`,
        `$MN = 2\\sqrt{r^2 - d^2} = ${L(2 * half)}$, nên diện tích thiết diện là $MN\\cdot h = ${A2(2 * half * h)}$.`,
      );
      P("Diện tích thiết diện song song trục", 2 * half * h, 2);
    }
    return { ok: true, solved: { kind, r, h, chord, offset, facts, steps } };
  }

  let R: number;
  if (md.id === "R") R = v.R!;
  else if (md.id === "S") {
    R = Math.sqrt(v.S! / 4);
    steps.push(`$S = 4\\pi R^2 = ${A2(v.S!)}\\pi$ nên $R = \\sqrt{\\frac{S}{4\\pi}} = ${L(R)}$.`);
  } else {
    R = Math.hypot(v.dd!, v.rr!);
    steps.push(`Gọi $H$ là hình chiếu của $O$ lên mặt phẳng, $M$ là một điểm trên đường tròn giao tuyến. Tam giác $OHM$ vuông tại $H$: $R = OM = \\sqrt{d^2 + r'^2} = ${L(R)}$.`);
  }
  steps.push(`Diện tích mặt cầu $S = 4\\pi R^2 = ${A2(4 * R * R)}\\pi$.`, `Thể tích khối cầu $V = \\frac{4}{3}\\pi R^3 = ${A3((4 * R ** 3) / 3)}\\pi$.`);
  P("Bán kính R", R, 1);
  Ppi("Diện tích mặt cầu", 4 * R * R, 2);
  Ppi("Thể tích khối cầu", (4 * R ** 3) / 3, 3);
  let chord: number | undefined, offset: number | undefined;
  if (cutOn) {
    const d = v.d!;
    if (!(d < R)) return { ok: false, message: "Mặt phẳng cách tâm từ R trở lên thì không cắt mặt cầu theo một đường tròn." };
    const rr = Math.sqrt(R * R - d * d);
    chord = rr;
    offset = d;
    steps.push(`Mặt phẳng cách tâm $d = ${L(d)} < R$ nên cắt mặt cầu theo đường tròn bán kính $r' = \\sqrt{R^2 - d^2} = ${L(rr)}$, diện tích hình tròn $\\pi r'^2 = ${A2(rr * rr)}\\pi$.`);
    P("Bán kính đường tròn giao tuyến", rr, 1);
    Ppi("Diện tích hình tròn giao tuyến", rr * rr, 2);
  }
  return { ok: true, solved: { kind, r: R, h: 2 * R, chord, offset, facts, steps } };
}
