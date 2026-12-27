import type { Labs } from "./lab.tsx";
import { foundation } from "./foundation.tsx";
import { algebra } from "./algebra.tsx";
import { calculus } from "./calculus.tsx";
import { spatial } from "./spatial.tsx";
import { primary } from "./primary.tsx";
import { middle } from "./middle.tsx";
import { upper } from "./upper.tsx";

// Loaded only for a lesson simulation. Do not import the twelve grade books here.
export const lessonExperiments: Labs = { ...primary, ...middle, ...upper, ...foundation, ...algebra, ...calculus, ...spatial };
