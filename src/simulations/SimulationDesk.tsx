import { lazy, Suspense } from "react";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { useLang } from "../ui/useLang.ts";
import { simulationFor, simulationHref, type SimulationId } from "./catalog.ts";
import { Experiment, SimulationShelf } from "./Experiment.tsx";

const SpaceLesson = lazy(() => import("./space/SpaceLesson.tsx"));

export default function SimulationDesk({
  id,
  lesson,
  embedded = false,
}: {
  id: SimulationId;
  lesson?: string;
  embedded?: boolean;
}) {
  const { go, search } = useRoute();
  const en = useLang() === "en";
  if (embedded)
    return (
      <div className="stage sim-embedded">
        <Experiment id={id} />
      </div>
    );
  const space = new URLSearchParams(search).get("view") === "3d";
  const back = lesson ?? simulationFor(id)!.lesson;
  const flat = back + "?tab=mo-phong";
  return (
    <SimulationShelf
      id={id}
      space={space}
      onSelect={(next) => go(simulationHref(next) + (space ? "&view=3d" : ""))}
      back={<A href={back}>{en ? "Back to lesson" : "Về bài học"}</A>}
    >
      <nav className="sim-modes" aria-label={en ? "Simulation mode" : "Chế độ mô phỏng"}>
        <A href={flat} aria-current={!space ? "page" : undefined}>
          {en ? "2D model" : "Mô phỏng 2D"}
        </A>
        <A href={flat + "&view=3d"} aria-current={space ? "page" : undefined}>
          {en ? "3D & practice" : "3D và bài tập vận dụng"}
        </A>
      </nav>
      {space ? (
        <Suspense fallback={<p>{en ? "Loading…" : "Đang tải…"}</p>}>
          <SpaceLesson key={id} id={id} />
        </Suspense>
      ) : (
        <Experiment id={id} />
      )}
    </SimulationShelf>
  );
}
