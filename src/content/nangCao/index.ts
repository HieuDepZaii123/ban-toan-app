import type { Check } from "../dang/types.ts";
import { analyticNangCao } from "./analytic.ts";
import { calculusAdvancedNangCao } from "./calculus-advanced.ts";
import { comboNangCao } from "./combo.ts";
import { derivativeNangCao } from "./derivative.ts";
import { distributionsNangCao } from "./distributions.ts";
import { expNangCao } from "./exp.ts";
import { ineqNangCao } from "./ineq.ts";
import { integralNangCao } from "./integral.ts";
import { limitNangCao } from "./limit.ts";
import { linearAlgebraNangCao } from "./linear-algebra.ts";
import { probabilityAdvancedNangCao } from "./probability-advanced.ts";
import { probabilityNangCao } from "./probability.ts";
import { quadraticNangCao } from "./quadratic.ts";
import { sequenceNangCao } from "./sequence.ts";
import { surveyNangCao } from "./survey.ts";
import { thongKeNangCao } from "./thong-ke.ts";
import { triangleNangCao } from "./triangle.ts";
import { trigNangCao } from "./trig.ts";
import type { TopicNangCao } from "./types.ts";
import { vectorNangCao } from "./vector.ts";

/** Mọi chủ đề cùng lúc, cho test. Trang chỉ tải một chủ đề qua load.ts. */
export const allNangCao: TopicNangCao[] = [
  quadraticNangCao, ineqNangCao, expNangCao, sequenceNangCao, trigNangCao, limitNangCao,
  derivativeNangCao, surveyNangCao, integralNangCao, vectorNangCao, analyticNangCao, triangleNangCao,
  comboNangCao, probabilityNangCao, thongKeNangCao, linearAlgebraNangCao, calculusAdvancedNangCao,
  probabilityAdvancedNangCao, distributionsNangCao,
];

export function nangCaoChecks(topic: TopicNangCao): Check[] {
  return topic.huong.flatMap((huong) => huong.bai.flatMap((item) => [
    ...(item.check ? [item.check] : []),
    ...(item.checks ?? []),
  ]));
}
