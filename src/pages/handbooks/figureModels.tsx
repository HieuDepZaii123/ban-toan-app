import { algebraFigures } from "./algebraFigures.tsx";
import { calculusFigures } from "./calculusFigures.tsx";
import { geometryFigures } from "./geometryFigures.tsx";
import { universityFigures } from "./universityFigures.tsx";
import { appliedFigures } from "./appliedFigures.tsx";
import type { Diagram } from "./plotTools.tsx";

export const figures: Record<string, Diagram> = {
  ...algebraFigures, ...calculusFigures, ...geometryFigures, ...universityFigures, ...appliedFigures,
};
