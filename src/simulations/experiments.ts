import type { SimulationId } from "./catalog.ts";
import type { Experiment } from "./model.ts";
import { basics } from "./basics.tsx";
import { algebra } from "./algebra.tsx";
import { analysis } from "./analysis.tsx";
import { geometry } from "./geometry.tsx";
import { chance } from "./chance.tsx";
import { university } from "./university.tsx";

export const experiments: Record<SimulationId, Experiment> = {
  ...basics, ...algebra, ...analysis, ...geometry, ...chance, ...university,
};
