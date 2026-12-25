import type { Lang } from "../../lib/math.ts";
import type { CardId } from "../../content/cards.ts";
import { topicSimulations, type BasicId, type SimulationId } from "../catalog.ts";
import { basics } from "./basics.ts";
import { concepts, isConcept, type ConceptId } from "./concepts.ts";
import { topics } from "./topics.ts";

function isBasic(id: SimulationId): id is BasicId {
  return !Object.hasOwn(topicSimulations, id);
}

export function makeFrame(id: SimulationId, a: number, b: number, lang: Lang) {
  if (isConcept(id)) return concepts(id, a, b, lang);
  return isBasic(id) ? basics(id as Exclude<BasicId, ConceptId>, a, b, lang) : topics(id as Exclude<CardId, ConceptId>, a, b, lang);
}
