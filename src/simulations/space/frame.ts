import type { Lang } from "../../lib/math.ts";
import type { CardId } from "../../content/cards.ts";
import { topicSimulations, type BasicId, type SimulationId } from "../catalog.ts";
import { basics } from "./basics.ts";
import { concepts, isConcept, type ConceptId } from "./concepts.ts";
import { extraTask } from "./extra.ts";
import { isSlice, slices, type SliceId } from "./slices.ts";
<<<<<<< HEAD
import { isView, views, type ViewId } from "./views.ts";
=======
>>>>>>> origin/main
import type { Frame } from "./model.ts";
import { topics } from "./topics.ts";

function isBasic(id: SimulationId): id is BasicId {
  return !Object.hasOwn(topicSimulations, id);
}

function baseFrame(id: SimulationId, a: number, b: number, lang: Lang): Frame {
  if (isConcept(id)) return concepts(id, a, b, lang);
  if (isSlice(id)) return slices(id, a, b, lang);
<<<<<<< HEAD
  if (isView(id)) return views(id, a, b, lang);
  return isBasic(id) ? basics(id as Exclude<BasicId, ConceptId | SliceId | ViewId>, a, b, lang) : topics(id as Exclude<CardId, ConceptId>, a, b, lang);
=======
  return isBasic(id) ? basics(id as Exclude<BasicId, ConceptId | SliceId>, a, b, lang) : topics(id as Exclude<CardId, ConceptId>, a, b, lang);
>>>>>>> origin/main
}

/** Cảnh 3D cùng ba bài vận dụng: hai bài gắn với cảnh và một bài tình huống đời thường. */
export function makeFrame(id: SimulationId, a: number, b: number, lang: Lang): Frame {
  const frame = baseFrame(id, a, b, lang);
  const [first, second] = frame.tasks;
  return { ...frame, tasks: [first, second, extraTask(id, a, b, lang)] };
}
