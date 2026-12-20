import type { Lang } from "../../lib/math.ts";
import { topicSimulations, type BasicId, type SimulationId } from "../catalog.ts";
import { basics } from "./basics.ts";
import { topics } from "./topics.ts";

function isBasic(id: SimulationId): id is BasicId {
  return !Object.hasOwn(topicSimulations, id);
}

export function makeFrame(id: SimulationId, a: number, b: number, lang: Lang) {
  return isBasic(id) ? basics(id, a, b, lang) : topics(id, a, b, lang);
}
