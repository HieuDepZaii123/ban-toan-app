import { useState } from "react";
import { figureText } from "./figureText.ts";
import { t, type Edition } from "./language.ts";
import { figures } from "./figureModels.tsx";
import { fmt } from "./plotTools.tsx";
import { Graphic } from "./plots.tsx";

export function InteractiveFigure({ id, lang }: {id: string; lang: Edition}) {
  const model = figures[id];
  const [value, setValue] = useState(model?.start ?? 0);
  if (!model) return null;
  const format = lang === "vi" || lang === "fr" ? "vi" : "en";
  const { art, result: raw } = model.draw(value, lang === "vi" ? "vi" : "en");
  const local = figureText(id, lang, raw);
  const result = lang === "fr" ? local.result.replace(/(\d)\.(?=\d)/g, "$1,") : local.result;
  const name = local.name ?? t(lang, ...model.label);
  const description = local.description ?? t(lang, ...model.description);
  const slider = "hb-input-" + id;
  return <figure className="hb-figure">
    <Graphic art={art} caption={description + " " + result}/>
    <figcaption>
      <p>{description}</p>
      <label htmlFor={slider}>{name} <b>{fmt(value,format,4)}</b></label>
      <input id={slider} type="range" min={model.min} max={model.max} step={model.step}
        value={value} onChange={e => setValue(e.currentTarget.valueAsNumber)}
        aria-valuetext={fmt(value,format,4)}/>
      <div><output htmlFor={slider}>{result}</output>
        <button type="button" onClick={()=>setValue(model.start)}>{t(lang,"Đặt lại","Reset")}</button>
      </div>
    </figcaption>
  </figure>;
}

export function StaticFigure({ id, lang }: {id: string; lang: Edition}) {
  const model = figures[id];
  if (!model) return null;
  const { art, result: raw } = model.draw(model.start, lang === "vi" ? "vi" : "en");
  const local = figureText(id, lang, raw);
  const result = lang === "fr" ? local.result.replace(/(\d)\.(?=\d)/g, "$1,") : local.result;
  const description = local.description ?? t(lang, ...model.description);
  return <figure className="hb-figure hb-figure-static">
    <Graphic art={art} caption={description + " " + result}/>
    <figcaption>
      <p>{description}</p>
      <output>{result}</output>
    </figcaption>
  </figure>;
}
