import { memo, useEffect, useRef } from "react";
import type { Scenes } from "./drawing.tsx";
import { primary } from "./primary.tsx";
import { middle } from "./middle.tsx";
import { upper } from "./upper.tsx";
import { moi } from "./moi.tsx";
import { mountDiagram } from "./motion.ts";
import "./illustrations.css";

const scenes: Scenes = { ...primary, ...middle, ...upper, ...moi };

export const ApplicationFigure = memo(function ApplicationFigure({ lesson }: { lesson: string }) {
  const host = useRef<HTMLElement>(null);
  const scene = scenes[lesson];
  useEffect(() => {
    if (host.current) return mountDiagram(host.current);
  }, [lesson]);
  if (!scene) return null;
  const [description, draw] = scene;
  return (
    <figure ref={host} key={lesson} className="exercise-sketch">
      <svg role="img" aria-label={description} viewBox="0 0 360 176" width="360" height="176"
        strokeLinecap="round" strokeLinejoin="round" focusable="false">
        {draw()}
      </svg>
      <div className="sketch-controls" hidden>
        <button type="button">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="currentColor">
            <path d="M4 2L16 9L4 16Z" />
            <path d="M3 2H7V16H3ZM11 2H15V16H11Z" />
          </svg>
          <span>Phát lại</span>
        </button>
        <input type="range" aria-label="Tiến trình hình minh họa" min="0" max="100" defaultValue="100" />
      </div>
    </figure>
  );
});
