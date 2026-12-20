import { ExperimentSession } from "../../simulations/Experiment.tsx";
import { useLang } from "../../ui/useLang.ts";
import { lessonExperiments } from "./catalog.ts";

export default function LessonExperiment({ slug }: { slug: string }) {
  const lang = useLang();
  const spec = lessonExperiments[slug];
  if (!spec) return <p>{lang === "vi" ? "Bài này chưa có mô phỏng." : "No simulation for this lesson yet."}</p>;
  const i = lang === "vi" ? 0 : 1;
  const title = spec.title[i];
  return (
    <div className="sim-shell">
      <ExperimentSession key={slug} id={"grade:" + slug} title={title} spec={spec} />
    </div>
  );
}
