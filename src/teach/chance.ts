import type { ChanceSim } from "./model.ts";

type Text = [vi: string, en: string];

/** Xác suất lý thuyết của biến cố, dạng phân số tối giản và số thập phân. */
export function theory(sim: ChanceSim): { num: number; den: number; value: number } {
  let num = 0;
  let den = 1;
  if (sim.setup === "coin") [num, den] = [1, 2];
  else if (sim.setup === "die") {
    den = 6;
    for (let face = 1; face <= 6; face += 1) if (dieHit(sim, face)) num += 1;
  } else if (sim.setup === "dice2") {
    den = 36;
    for (let a = 1; a <= 6; a += 1) for (let b = 1; b <= 6; b += 1) if (diceHit(sim, a, b)) num += 1;
  } else {
    const total = sim.red + sim.blue;
    if (sim.draws === 1) [num, den] = [sim.red, total];
    else [num, den] = [sim.red * (sim.red - 1), total * (total - 1)];
  }
  const g = gcd(num, den);
  return { num: num / g, den: den / g, value: den === 0 ? 0 : num / den };
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a), y = Math.abs(b);
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

const dieHit = (sim: ChanceSim, face: number) =>
  sim.rule === "even" ? face % 2 === 0 : sim.rule === "ge" ? face >= sim.k : face === sim.k;

const diceHit = (sim: ChanceSim, a: number, b: number) =>
  sim.rule === "double" ? a === b : sim.rule === "ge" ? a + b >= sim.k : a + b === sim.k;

export type Trial = { hit: boolean; shown: string };

/** Một lần thử. `rng` trả số trong [0, 1). */
export function trial(sim: ChanceSim, rng: () => number): Trial {
  const roll = () => 1 + Math.floor(rng() * 6);
  if (sim.setup === "coin") {
    const heads = rng() < 0.5;
    return { hit: heads, shown: heads ? "S" : "N" };
  }
  if (sim.setup === "die") {
    const face = roll();
    return { hit: dieHit(sim, face), shown: String(face) };
  }
  if (sim.setup === "dice2") {
    const a = roll(), b = roll();
    return { hit: diceHit(sim, a, b), shown: `${a}+${b}` };
  }
  const bag = [...Array(sim.red).fill("Đ"), ...Array(sim.blue).fill("X")] as string[];
  const picked: string[] = [];
  for (let at = 0; at < sim.draws; at += 1) {
    const index = Math.floor(rng() * bag.length);
    picked.push(bag.splice(index, 1)[0] ?? "X");
  }
  return { hit: picked.every((ball) => ball === "Đ"), shown: picked.join("") };
}

/** Lời mô tả thí nghiệm và biến cố, hai thứ tiếng. */
export function describeChance(sim: ChanceSim): { setup: Text; event: Text } {
  if (sim.setup === "coin") return { setup: ["Tung một đồng xu", "Flip a coin"], event: ["Ra mặt sấp", "Heads"] };
  if (sim.setup === "die") {
    const event: Text = sim.rule === "even" ? ["Ra mặt chẵn", "An even face"] : sim.rule === "ge" ? [`Ra mặt từ ${sim.k} chấm trở lên`, `A face of ${sim.k} or more`] : [`Ra mặt ${sim.k} chấm`, `A ${sim.k}`];
    return { setup: ["Gieo một con xúc xắc", "Roll one die"], event };
  }
  if (sim.setup === "dice2") {
    const event: Text = sim.rule === "double" ? ["Hai mặt giống nhau", "A double"] : sim.rule === "ge" ? [`Tổng từ ${sim.k} trở lên`, `A total of ${sim.k} or more`] : [`Tổng bằng ${sim.k}`, `A total of ${sim.k}`];
    return { setup: ["Gieo hai con xúc xắc", "Roll two dice"], event };
  }
  const bag: Text = [`Hộp có ${sim.red} bi đỏ và ${sim.blue} bi xanh`, `A box with ${sim.red} red and ${sim.blue} blue balls`];
  return sim.draws === 1
    ? { setup: [`${bag[0]}, rút 1 viên`, `${bag[1]}, draw 1`], event: ["Rút được bi đỏ", "The ball is red"] }
    : { setup: [`${bag[0]}, rút lần lượt 2 viên không hoàn lại`, `${bag[1]}, draw 2 without replacement`], event: ["Cả hai viên đều đỏ", "Both balls are red"] };
}
