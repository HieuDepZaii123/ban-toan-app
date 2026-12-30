import type { ComponentType } from "react";
import type { Lang } from "../../lib/math.ts";
import type { Bi, ThptId } from "../types.ts";
import { BounceBall, FoldPaper, IneqSpeeds, QuadraticShot } from "./algebra.tsx";
import { BoxCut, Compounding, Darts, FerrisWheel, GradientDescent } from "./analysis.tsx";
import { MontyHall, Casting, Salaries } from "./chance.tsx";
import { MatrixHouse, Pizza, RiverDrink } from "./geometry.tsx";

export type Experiment = { title: Bi; View: ComponentType<{ lang: Lang }> };

/** One hands-on experiment per topic. */
export const EXPERIMENTS: Record<ThptId, Experiment> = {
  quadratic: { title: ["Ném rổ bằng parabol", "Shoot hoops with a parabola"], View: QuadraticShot },
  ineq: { title: ["Cuộc đua của bốn trung bình", "The race of the four means"], View: IneqSpeeds },
  exp: { title: ["Gấp giấy tới Mặt Trăng", "Fold paper to the Moon"], View: FoldPaper },
  sequence: { title: ["Nảy vô số lần, dừng sau vài giây", "Endless bounces, a finite wait"], View: BounceBall },
  trig: { title: ["Một chuyến đu quay", "A ride on the big wheel"], View: FerrisWheel },
  limit: { title: ["Săn số e bằng lãi kép", "Hunting e with compound interest"], View: Compounding },
  derivative: { title: ["Dạy máy trượt xuống đáy", "Teach a machine to roll downhill"], View: GradientDescent },
  survey: { title: ["Gấp chiếc hộp to nhất", "Fold the roomiest box"], View: BoxCut },
  integral: { title: ["Phi tiêu đo diện tích", "Measure an area with darts"], View: Darts },
  vector: { title: ["Ma trận bóp méo ngôi nhà", "A matrix reshapes a house"], View: MatrixHouse },
  analytic: { title: ["Đường ngắn nhất ghé sông", "The shortest way past a river"], View: RiverDrink },
  triangle: { title: ["Một bánh lớn hay hai bánh nhỏ?", "One big pizza or two small ones?"], View: Pizza },
  combo: { title: ["Chọn đội hay phân vai?", "Pick a team or assign roles?"], View: Casting },
  probability: { title: ["Ba cánh cửa và một chiếc xe", "Three doors and one car"], View: MontyHall },
  "thong-ke": { title: ["Sếp kéo trung bình đi đâu?", "Where does the boss drag the average?"], View: Salaries },
};
