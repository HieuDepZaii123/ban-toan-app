import { cards } from "../content/cards.ts";
import { algebraDives } from "./content/algebra.ts";
import { analysisDives } from "./content/analysis.ts";
import { chanceDives } from "./content/chance.ts";
import { geometryDives } from "./content/geometry.ts";
import type { Dive, ThptId } from "./types.ts";

const all: readonly Dive[] = [...algebraDives, ...analysisDives, ...geometryDives, ...chanceDives];
const byId = new Map<string, Dive>(all.map((dive) => [dive.id, dive]));

/** The fifteen deep dives, in the order of the topic cards on the home page. */
export const DIVES: readonly Dive[] = cards.flatMap((card) => byId.get(card.id) ?? []);

export function diveOf(id: string | null | undefined): Dive | undefined {
  return id ? byId.get(id) : undefined;
}

/** Topics that build directly on `id`. */
export function unlockedBy(id: ThptId): ThptId[] {
  return DIVES.filter((dive) => dive.needs.some(([need]) => need === id)).map((dive) => dive.id);
}

export function isThptId(id: string): id is ThptId {
  return byId.has(id);
}
