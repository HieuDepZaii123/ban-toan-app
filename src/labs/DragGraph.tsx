import { useRef, type ComponentProps, type PointerEvent, type PointerEventHandler } from "react";
import { Graph } from "./Graph.tsx";

/** Shared drag lifecycle; each lab retains its own hit testing and math. */
export function DragGraph({ onStart, onDrag, ...graph }: ComponentProps<typeof Graph> & {
  onStart: (event: PointerEvent<HTMLDivElement>) => boolean | undefined;
  onDrag: PointerEventHandler<HTMLDivElement>;
}) {
  const pointer = useRef<number | null>(null);
  const start: PointerEventHandler<HTMLDivElement> = (event) => {
    if (pointer.current !== null || !onStart(event)) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointer.current = event.pointerId;
  };
  const stop: PointerEventHandler<HTMLDivElement> = (event) => {
    if (event.pointerId === pointer.current) pointer.current = null;
  };
  return <div className="graph-wrap" onPointerDown={start}
    onPointerMove={event => { if (pointer.current === event.pointerId) onDrag(event); }}
    onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}>
    <Graph {...graph} />
  </div>;
}
