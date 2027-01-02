import { algebra } from "./algebra.ts";
import { analysis } from "./analysis.ts";
import { geometry } from "./geometry.ts";
import { chance } from "./chance.ts";
import type { Extension } from "./types.ts";
import type { CardId } from "../cards.ts";

export const extensions = {
  ...algebra, ...analysis, ...geometry, ...chance,
} satisfies Record<CardId | "linalg" | "calculus" | "discrete" | "stats" | "stochastic", Extension>;
