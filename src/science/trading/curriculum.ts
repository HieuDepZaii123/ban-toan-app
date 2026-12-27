import { analysis } from "./analysis.ts";
import { execution } from "./execution.ts";
import { research } from "./research.ts";
import type { Level, Unit } from "./reading.ts";

export const tradingUnits: Record<Level, Unit[]> = { basic: execution, exam: analysis, adv: research };
