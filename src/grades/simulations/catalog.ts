import type { Labs } from "./lab.tsx";
import { primary } from "./primary.tsx";
import { middle } from "./middle.tsx";
import { upper } from "./upper.tsx";

// Loaded only for a lesson simulation. Do not import the twelve grade books here.
export const lessonExperiments: Labs = { ...primary, ...middle, ...upper };
