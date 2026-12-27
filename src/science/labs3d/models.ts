/** All distances in the calculations are physical. Renderer scale is kept separate. */
export const subjects = {
  "vat-ly": ["membrane", "helix"],
  hoa: ["molecule", "crystal"],
  "sinh-hoc": ["cells", "leaf"],
} as const;

export type Subject = keyof typeof subjects;
export type Experiment = (typeof subjects)[Subject][number];
export type Level = "basic" | "exam" | "adv";
export type Pair = readonly [string, string];
export type Vector = [number, number, number];
export type Settings = readonly [number, number, number];
export const isLabSubject = (id: string): id is Subject => Object.hasOwn(subjects, id);

export const molecules = [
  { symbol: "H₂O", centre: "O", outer: "H", bonds: 2, lone: 2, angle: 104.5, name: ["Nước", "Water"], shape: ["Gấp khúc", "Bent"] },
  { symbol: "CO₂", centre: "C", outer: "O", bonds: 2, lone: 0, angle: 180, name: ["Cacbon đioxit", "Carbon dioxide"], shape: ["Thẳng", "Linear"] },
  { symbol: "NH₃", centre: "N", outer: "H", bonds: 3, lone: 1, angle: 107, name: ["Amoniac", "Ammonia"], shape: ["Chóp tam giác", "Trigonal pyramidal"] },
  { symbol: "CH₄", centre: "C", outer: "H", bonds: 4, lone: 0, angle: Math.acos(-1 / 3) * 180 / Math.PI, name: ["Metan", "Methane"], shape: ["Tứ diện đều", "Tetrahedral"] },
] as const;
export const lattices = [
  { tag: "SC", name: ["Lập phương đơn giản", "Simple cubic"], coordination: 6, radius: 1 / 2, path: ["Cạnh", "Edge"] },
  { tag: "BCC", name: ["Lập phương tâm khối", "Body-centred cubic"], coordination: 8, radius: Math.sqrt(3) / 4, path: ["Chéo khối", "Body diagonal"] },
  { tag: "FCC", name: ["Lập phương tâm mặt", "Face-centred cubic"], coordination: 12, radius: Math.sqrt(2) / 4, path: ["Chéo mặt", "Face diagonal"] },
] as const;

type Slider = { label: Pair; min: number; max: number; step: number; unit: string };
type Selector = { label: Pair; options: readonly Pair[] };
export type Control = Slider | Selector;
type ExperimentSpec = {
  title: Pair; question: Pair; defaults: Settings; controls: [Control, Control, Control?];
  source: string; url: string;
};
const range = (label: Pair, min: number, max: number, step = 1, unit = ""): Slider => ({ label, min, max, step, unit });
const symbols = (items: string[]): Pair[] => items.map(item => [item, item]);
export const specs: Record<Experiment, ExperimentSpec> = {
  membrane: {
    title: ["Màng rung", "Vibrating membrane"],
    question: ["Vì sao có những đường trên màng luôn đứng yên?", "Why do some lines on the membrane never move?"],
    defaults: [2, 1, 40],
    controls: [
      range(["Số bụng theo x · m", "Lobes along x · m"], 1, 4),
      range(["Số bụng theo z · n", "Lobes along z · n"], 1, 4),
      range(["Tốc độ sóng · c", "Wave speed · c"], 20, 60, 5, "m/s"),
    ],
    source: "Penn State", url: "https://www.acs.psu.edu/drussell/Demos/rect-membrane/rect-mem.html",
  },
  helix: {
    title: ["Proton trong từ trường", "Proton in a magnetic field"],
    question: ["Khi nào quỹ đạo tròn trở thành đường xoắn ốc?", "When does a circular path become a helix?"],
    defaults: [15, 20, 0],
    controls: [
      range(["Cảm ứng từ · B", "Magnetic field · B"], 10, 30, 1, "mT"),
      range(["Tốc độ dọc trục · v∥", "Axial speed · v∥"], 0, 24, 2, "km/s"),
      { label: ["Chiều từ trường", "Field direction"], options: [["Hướng lên", "Upward"], ["Hướng xuống", "Downward"]] },
    ],
    source: "OpenStax · University Physics 2", url: "https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field",
  },
  molecule: {
    title: ["Hình dạng phân tử", "Molecular shape"],
    question: ["Cùng có ba nguyên tử, vì sao H₂O gấp khúc còn CO₂ thẳng?", "Both have three atoms. Why is H₂O bent while CO₂ is linear?"],
    defaults: [0, 1, 0],
    controls: [
      { label: ["Phân tử", "Molecule"], options: symbols(molecules.map(m => m.symbol)) },
      { label: ["Lớp minh họa", "Overlay"], options: [["Liên kết", "Bonds"], ["Góc và cặp e tự do", "Angle and lone pairs"]] },
    ],
    source: "OpenStax · Chemistry 2e", url: "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity",
  },
  crystal: {
    title: ["Ô mạng tinh thể", "Crystal unit cell"],
    question: ["Vì sao tám quả cầu ở các đỉnh chỉ góp đúng một nguyên tử?", "Why do eight corner spheres count as just one atom?"],
    defaults: [1, 48, 0],
    controls: [
      { label: ["Kiểu mạng lập phương", "Cubic lattice"], options: symbols(lattices.map(l => l.tag)) },
      range(["Bán kính hiển thị", "Displayed radius"], 30, 100, 2, "%"),
    ],
    source: "OpenStax · Chemistry 2e", url: "https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids",
  },
  cells: {
    title: ["Diện tích màng tế bào", "Cell surface area"],
    question: ["Cùng tổng thể tích, nhiều tế bào nhỏ có thêm bao nhiêu diện tích màng?", "At fixed total volume, how much more surface do smaller cells have?"],
    defaults: [24, 2, 0],
    controls: [
      range(["Cạnh khối ban đầu · L", "Original edge · L"], 12, 36, 6, "µm"),
      range(["Số phần mỗi cạnh · n", "Divisions per edge · n"], 1, 4),
    ],
    source: "OpenStax · Biology 2e", url: "https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells",
  },
  leaf: {
    title: ["Lá đón ánh sáng", "Light on a leaf"],
    question: ["Nghiêng lá đi 60° thì vệt bóng đổi ra sao?", "What happens to the shadow when the leaf tilts by 60°?"],
    defaults: [30, 800, 0],
    controls: [
      range(["Góc nghiêng · θ", "Leaf tilt · θ"], 0, 90, 5, "°"),
      range(["Bức xạ trực tiếp · I", "Direct irradiance · I"], 200, 1000, 50, "W/m²"),
    ],
    source: "University of Utah · Plant Physiology", url: "https://ecophys.utah.edu/uploads/3/1/8/3/31835701/413.pdf#page=2",
  },
};

function validInput(id: Experiment, values: Settings) {
  specs[id].controls.forEach((control, i) => {
    if (!control) return;
    const v = values[i]!;
    const ok = "options" in control ? Number.isInteger(v) && !!control.options[v]
      : v >= control.min && v <= control.max && Number.isInteger((v - control.min) / control.step);
    if (!ok) throw new RangeError(id + " / " + i);
  });
}

/** Square membrane, 1 m on each side. Phase is measured in complete oscillations. */
export function displacement(m: number, n: number, x: number, z: number, phase: number) {
  return Math.sin(m * Math.PI * x) * Math.sin(n * Math.PI * z) * Math.cos(2 * Math.PI * phase);
}

/** The first two vectors determine the marked angle. Negative y points towards the base. */
export function bondVectors(molecule: (typeof molecules)[number]): Vector[] {
  const radians = molecule.angle * Math.PI / 180;
  if (molecule.bonds === 2) {
    const x = Math.sin(radians / 2), y = -Math.cos(radians / 2);
    return [[-x, y, 0], [x, y, 0]];
  }
  // Three equivalent base vectors separated by 120° in azimuth have dot product (3y²−1)/2.
  const y = -Math.sqrt((1 + 2 * Math.cos(radians)) / 3);
  const r = Math.sqrt(1 - y * y);
  const result: Vector[] = [0, 1, 2].map(i => {
    const az = (2 * i - 1) * Math.PI / 3;
    return [r * Math.sin(az), y, r * Math.cos(az)];
  });
  if (molecule.bonds === 4) result.push([0, 1, 0]);
  return result;
}

export function latticePoints(tag: (typeof lattices)[number]["tag"]) {
  const points: { position: Vector; share: number }[] = [];
  for (const x of [-.5, .5]) for (const y of [-.5, .5]) for (const z of [-.5, .5]) {
    points.push({ position: [x, y, z], share: 1 / 8 });
  }
  if (tag === "BCC") points.push({ position: [0, 0, 0], share: 1 });
  if (tag === "FCC") for (let axis = 0; axis < 3; axis++) for (const sign of [-.5, .5]) {
    const position: Vector = [0, 0, 0];
    position[axis] = sign;
    points.push({ position, share: 1 / 2 });
  }
  return points;
}

export function modelFor(id: Experiment, values: Settings) {
  validInput(id, values);
  const [a, b, c] = values;
  switch (id) {
    case "membrane":
      return { id, m: a, n: b, speed: c, frequency: c * Math.hypot(a, b) / 2, lobes: a * b, nodes: a + b - 2 } as const;
    case "helix": {
      // q/m ≈ 9.57883×10⁷ C/kg for a proton. Inputs in mT and km/s.
      const omega = 9.57883e7 * (a * 1e-3);
      const period = 2 * Math.PI / omega;
      return { id, field: a, axial: b, turns: b === 0 ? 1 : 2, direction: c === 0 ? 1 : -1, radiusCm: 120000 / omega * 100,
        periodUs: period * 1e6, pitchCm: b * 1000 * period * 100 } as const;
    }
    case "molecule": {
      const atom = molecules[a]!;
      return { id, atom, vectors: bondVectors(atom), overlay: !!b } as const;
    }
    case "crystal": {
      const lattice = lattices[a]!;
      const points = latticePoints(lattice.tag);
      const atoms = points.reduce((n, p) => n + p.share, 0);
      return { id, lattice, points, atoms, display: b / 100, fraction: atoms * 4 * Math.PI * lattice.radius ** 3 / 3 } as const;
    }
    case "cells": {
      const edge = a / b;
      return { id, side: a, n: b, edge, count: b ** 3, totalArea: 6 * a ** 2 * b,
        totalVolume: a ** 3, ratio: 6 / edge } as const;
    }
    case "leaf": {
      // A flat blade with area 100 cm² = 0.01 m². Avoid a spurious residual at grazing incidence.
      const angle = a * Math.PI / 180;
      const fraction = a === 90 ? 0 : Math.cos(angle);
      return { id, tilt: a, irradiance: b, angle, fraction, area: 100 * fraction, power: .01 * b * fraction } as const;
    }
  }
}
export type Model = ReturnType<typeof modelFor>;
export type ModelOf<T extends Experiment> = Extract<Model, { id: T }>;

/** Each sweep is one period of the membrane or the entire visible proton path. */
export function timeline(model: Model) {
  if (model.id === "membrane") return { end: 1000 / model.frequency, unit: "ms" };
  if (model.id === "helix") return { end: model.periodUs * model.turns, unit: "µs" };
  return null;
}

/** Centre the two turns on the origin. The starting tangent always points towards +z and +y. */
export function protonPosition(model: ModelOf<"helix">, turns: number): Vector {
  const t = turns * 2 * Math.PI;
  return [model.direction * model.radiusCm * Math.cos(t), (turns - 1) * model.pitchCm, model.radiusCm * Math.sin(t)];
}
