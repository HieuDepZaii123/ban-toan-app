import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { useLang } from "../ui/useLang.ts";
import { simulationFor, simulationHref, type SimulationId } from "./catalog.ts";
import { Experiment, SimulationShelf } from "./Experiment.tsx";

export default function SimulationDesk({ id, lesson, embedded = false }: {
  id: SimulationId; lesson?: string; embedded?: boolean;
}) {
  const { go } = useRoute();
  const lang = useLang();
  if (embedded) return <div className="stage sim-embedded"><Experiment id={id}/></div>;
  return <SimulationShelf id={id}
    onSelect={next => go(simulationHref(next))}
    back={<A href={lesson ?? simulationFor(id)!.lesson}>{lang === "vi" ? "Về bài học" : "Back to lesson"}</A>}/>;
}
