import { fold } from "../lib/text.ts";
import { simulationHref, type SimulationId } from "../simulations/catalog.ts";
import { skills, topics, type Level, type Skill } from "./adaptiveTasks.ts";
import { exact, same } from "./exactNumber.ts";

export const prerequisites: Record<Skill, Skill[]> = {
  sums: [], fractions: ["sums"], triangle: ["sums"], linear: ["fractions"],
  probability: ["fractions"], quadratic: ["linear"], derivative: ["quadratic"],
};

const experiments: Record<Skill, SimulationId> = {
  sums: "add", fractions: "fractions", linear: "motion", triangle: "angles",
  probability: "probability", quadratic: "discriminant", derivative: "derivative",
};

type Tracks = Partial<Record<Skill, { recent: string }>>;
export type State = "new" | "learning" | "weak" | "solid";

/** Read only the last three first tries, so old mistakes do not stick forever. */
export function skillState(tracks: Tracks, skill: Skill): State {
  const last = (tracks[skill]?.recent ?? "").slice(-3);
  if (!last) return "new";
  if (last.replace(/1/g, "").length >= 2) return "weak";
  return last === "111" ? "solid" : "learning";
}

/** A prerequisite worth checking. It is a lead to test, not a diagnosis. */
export function gapFor(tracks: Tracks, skill: Skill): Skill | undefined {
  if (skillState(tracks, skill) !== "weak") return;
  return prerequisites[skill].find(key => skillState(tracks, key) !== "solid");
}

export function nextStep(tracks: Tracks): Skill | undefined {
  const weak = skills.find(key => skillState(tracks, key) === "weak");
  if (weak) return gapFor(tracks, weak) ?? weak;
  return skills.find(key => skillState(tracks, key) !== "solid"
    && prerequisites[key].every(before => skillState(tracks, before) === "solid"));
}

const stateNames: Record<State, [string, string]> = {
  new: ["Chưa kiểm tra", "Not checked"], learning: ["Đang luyện", "In progress"],
  weak: ["Cần ôn", "Needs review"], solid: ["Đã vững", "Solid"],
};

export function roadmap(tracks: Tracks, en: boolean) {
  const at = en ? 1 : 0;
  return skills.map(skill => ({
    skill, state: skillState(tracks, skill), title: topics[skill][at], label: stateNames[skillState(tracks, skill)][at],
    needs: prerequisites[skill].map(key => topics[key][at]).join(", "),
  }));
}

export function simulationLink(skill: Skill, en: boolean) {
  return `[${en ? "Explore with a simulation" : "Khám phá bằng mô phỏng"}](${simulationHref(experiments[skill])})`;
}

/** Name the likely slip behind a wrong value without revealing the answer. */
export function diagnose(skill: Skill, level: Level, draw: number, value: { n: bigint; d: bigint }, en: boolean) {
  const i = draw % 12, a = i + 2, b = 3 + (3 * i) % 7, c = a + b;
  const u = 20 + 5 * i, v = 45 + 2 * i;
  const is = (n: number, d = 1) => same(value, exact(BigInt(n), BigInt(d)));
  const say = (vi: string, eng: string) => en ? eng : vi;
  if (skill === "sums" && level === 2 && is(c + 10 + b)) return say("Bạn vừa cộng, còn đề yêu cầu trừ.", "You added, but this is a subtraction.");
  if (skill === "fractions") {
    if (level === 1 && is(a, c)) return say("Đó là phần đã ăn. Đề hỏi phần còn lại.", "That is the eaten part. The question asks what remains.");
    if (level === 2 && is(2, 3 * a)) return say("Có vẻ bạn cộng cả mẫu số. Hãy quy đồng trước, rồi chỉ cộng tử số.", "It looks like the denominators were added. Find a common denominator first.");
  }
  if (skill === "linear" && level === 2 && is(a * b)) return say("Đó mới là giá trị của cả cụm hệ số nhân x. Còn một phép chia nữa.", "That is the whole x term. One division is still left.");
  if (skill === "triangle") {
    if (level === 1 && is(u + v)) return say("Đó là tổng hai góc đã biết. Góc còn lại là phần bù cho đủ 180°.", "That is the sum of the known angles. Find what is left of 180°.");
    if (level === 2 && is(180 - u)) return say("Đó là tổng của hai góc đáy, chưa phải một góc.", "That is both base angles together.");
  }
  if (skill === "probability") {
    if (level === 1 && is(a, b)) return say("Bạn đang so bi đỏ với bi xanh. Mẫu số phải là tổng số bi.", "You compared red with blue. Divide by the total.");
    if (level === 2 && is(a, c)) return say("Một bi đã được rút ra. Đếm lại cả túi.", "One ball is already gone. Recount the bag.");
    if (level === 3 && is(a * b, c * (c - 1))) return say("Bạn mới tính một thứ tự. Còn thứ tự ngược lại.", "You counted one order only.");
  }
  if (skill === "quadratic") {
    if (level === 1 && is(a + c)) return say("Kiểm tra dấu đứng trước số hạng chứa x.", "Check the sign in front of the x term.");
    if (level === 3 && is(c)) return say("Đó là một nghiệm, nhưng đề hỏi nghiệm nhỏ hơn.", "That is a root, but not the smaller one.");
  }
  if (skill === "derivative" && is(level === 1 ? a * a : level === 2 ? b * a * a - a : (a + b) ** 3))
    return say("Đó là f(a). Hãy lấy đạo hàm trước rồi mới thay số.", "That is f(a). Differentiate first, then substitute.");
}

/** Pick a practice topic for a free-form problem. Undefined when unsure. */
export function similarSkill(problem: string): Skill | undefined {
  const s = fold(problem).toLowerCase();
  if (/dao ham|derivative|differentiate/.test(s)) return "derivative";
  if (/xac suat|probability/.test(s)) return "probability";
  if (/bat phuong|inequality|<|>|≤|≥|\bhe\b|system|tich phan|integr|gioi han|limit|sin|cos|tan|log|√/.test(s)) return;
  if (/x\s*(?:\^\s*2|²)/.test(s)) return /=/.test(s) ? "quadratic" : undefined;
  if (/tam giac|triangle/.test(s)) return /goc|angle|°/.test(s) ? "triangle" : undefined;
  if (/x/.test(s) && /=/.test(s) && !/[y^³]/.test(s)) return "linear";
  if (/\d\s*\/\s*\d\s*[+-]\s*\d+\s*\/\s*\d/.test(s)) return "fractions";
}
