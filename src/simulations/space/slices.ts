/**
 * Mô hình 3D cho ba mô phỏng lát cắt: hình tròn thành hình quạt, hình trụ thành lát hình quạt,
 * hình cầu thành lát tròn. Mỗi cảnh có hai bài vận dụng tính từ chính các lát.
 */
import type { Lang } from "../../lib/math.ts";
import { task, workshop, type Frame, type Point } from "./model.ts";

export const sliceIds = ["sectors", "cylinder", "sphere"] as const;
export type SliceId = (typeof sliceIds)[number];

export function isSlice(id: string): id is SliceId {
  return (sliceIds as readonly string[]).includes(id);
}

const CYL_R = 2;

/** Đỉnh thứ k của đa giác đều n cạnh nội tiếp, tâm (cx; cz), nằm ở cao độ y. */
function corner(cx: number, cz: number, r: number, n: number, k: number, y: number): Point {
  const angle = (2 * Math.PI * k) / n;
  return [cx + r * Math.cos(angle), y, cz + r * Math.sin(angle)];
}

export function slices(id: SliceId, a: number, b: number, lang: Lang): Frame {
  const { frame, t, face, rod, box } = workshop(lang);
  switch (id) {
    case "sectors": {
      const n = 2 * a, r = b;
      const angle = (2 * Math.PI) / n, chord = 2 * r * Math.sin(angle / 2), depth = r * Math.cos(angle / 2);
      for (let k = 0; k < n; k++)
        face([[-r - 1, 0, 0], corner(-r - 1, 0, r, n, k, 0), corner(-r - 1, 0, r, n, k + 1, 0)], k < n / 2 ? "jade" : "gold");
      for (let k = 0; k < n / 2; k++) {
        const x = 1 + k * chord;
        face([[x + chord / 2, 0.02, -depth / 2], [x, 0.02, depth / 2], [x + chord, 0.02, depth / 2]], "gold");
        face([[x + chord, 0.02, depth / 2], [x + chord / 2, 0.02, -depth / 2], [x + 1.5 * chord, 0.02, -depth / 2]], "jade");
      }
      box(0, -0.08, 0, 2 * r + 3 + (n / 2 + 1) * chord, 0.12, 2 * r + 1, "mist");
      const area = (n / 2) * r * r * Math.sin(angle);
      return frame(
        t(
          `Hình tròn bán kính ${r} chia thành ${n} tam giác cân chung đỉnh ở tâm. Bên phải, các tam giác xếp xen kẽ thành một dải gần hình chữ nhật.`,
          `A disc of radius ${r} split into ${n} isosceles triangles meeting at the centre. On the right they are laid alternately into a near-rectangle.`,
        ),
        task(
          t("Tổng diện tích các tam giác là bao nhiêu?", "What is the total area of the triangles?"),
          area,
          t("Mỗi tam giác có hai cạnh bằng r và góc xen 360° : n.", "Each triangle has two sides r with 360° : n between them."),
          `${n} × ½ × ${r}² × sin(360° : ${n})`,
        ),
        task(
          t("Diện tích hình tròn πr² lớn hơn tổng đó bao nhiêu?", "By how much does the disc's area πr² exceed that total?"),
          Math.PI * r * r - area,
          t("Phần dư là các mảnh nhỏ giữa dây cung và cung tròn.", "The leftover is the thin pieces between each chord and its arc."),
          `π × ${r}² − ${t("tổng các tam giác", "triangles")}`,
        ),
      );
    }
    case "cylinder": {
      const n = 2 * a, h = b, r = CYL_R;
      for (let k = 0; k < n; k++) {
        const colour = k % 2 ? "jade" : "gold";
        const p = corner(0, 0, r, n, k, 0), q = corner(0, 0, r, n, k + 1, 0);
        const pt = corner(0, 0, r, n, k, h), qt = corner(0, 0, r, n, k + 1, h);
        face([[0, h, 0], pt, qt], colour);
        face([p, q, qt, pt], colour);
      }
      rod([0, 0, 0], [0, h, 0], "slate", 0.04);
      const prisms = (n / 2) * r * r * Math.sin((2 * Math.PI) / n) * h;
      return frame(
        t(
          `Hình trụ bán kính 2, cao ${h}, cắt thành ${n} lát hình quạt. Mỗi lát được thay bằng một lăng trụ đáy tam giác.`,
          `A cylinder of radius 2 and height ${h} cut into ${n} wedges. Each wedge is replaced by a prism on a triangle.`,
        ),
        task(
          t("Tổng thể tích các lăng trụ là bao nhiêu?", "What is the total volume of the prisms?"),
          prisms,
          t("Thể tích lăng trụ bằng diện tích đáy nhân chiều cao.", "A prism's volume is its base area times its height."),
          `${n} × ½ × 2² × sin(360° : ${n}) × ${h}`,
        ),
        task(
          t("Thể tích đúng πr²h của hình trụ là bao nhiêu?", "What is the cylinder's exact volume πr²h?"),
          Math.PI * r * r * h,
          t("Mọi lát cắt ngang là hình tròn diện tích πr², nhân với chiều cao.", "Every horizontal slice is a disc of area πr²; multiply by the height."),
          `π × 2² × ${h}`,
        ),
      );
    }
    case "sphere": {
      const n = a, r = b, dz = (2 * r) / n;
      let total = 0;
      for (let i = 0; i < n; i++) {
        const z = -r + (i + 0.5) * dz, radius = Math.sqrt(r * r - z * z);
        total += Math.PI * radius * radius * dz;
        rod([0, r + z - dz / 2 + 0.02, 0], [0, r + z + dz / 2 - 0.02, 0], i % 2 ? "jade" : "blue", radius);
      }
      const exact = (4 / 3) * Math.PI * r ** 3;
      return frame(
        t(
          `Hình cầu bán kính ${r} cắt thành ${n} lát tròn cùng bề dày. Bán kính mỗi lát lấy ở giữa lát.`,
          `A ball of radius ${r} cut into ${n} discs of equal thickness. Each disc's radius is taken at its middle.`,
        ),
        task(
          t("Tổng thể tích các lát tròn là bao nhiêu?", "What is the total volume of the discs?"),
          total,
          t("Lát ở độ cao z có thể tích π(r² − z²) nhân bề dày.", "The disc at height z holds π(r² − z²) times its thickness."),
          `Σ π × (${r}² − z²) × ${t("bề dày", "thickness")}`,
        ),
        task(
          t("Tổng các lát lớn hơn thể tích đúng 4/3·πr³ bao nhiêu phần trăm?", "By what percentage does the total exceed the exact 4/3·πr³?"),
          (100 * (total - exact)) / exact,
          t("Lấy phần chênh chia cho 4/3·πr³ rồi nhân 100.", "Divide the difference by 4/3·πr³ and multiply by 100."),
          `(${t("tổng", "total")} − 4/3 × π × ${r}³) : (4/3 × π × ${r}³) × 100`,
        ),
      );
    }
  }
}
