import { algebraStudies } from "./algebra.ts";
import { calcStudies } from "./calc.ts";
import { spaceStudies } from "./space.ts";
import { statsStudies } from "./thong-ke.ts";
import { linearAlgebraStudies } from "./linear-algebra.ts";
import { calculusAdvancedStudies } from "./calculus-advanced.ts";
import { probabilityAdvancedStudies } from "./probability-advanced.ts";
import type { Study } from "./types.ts";

export const allStudies: Study[] = [...algebraStudies, ...calcStudies, ...spaceStudies, ...statsStudies, ...linearAlgebraStudies, ...calculusAdvancedStudies, ...probabilityAdvancedStudies];

export function studiesFor(topic: string): Study[] {
  return allStudies.filter((study) => study.topic === topic);
}
