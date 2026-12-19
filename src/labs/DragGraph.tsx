import type { ComponentProps, PointerEventHandler, RefObject } from "react";
import { Graph } from "./Graph.tsx";

/** Shared drag lifecycle; each lab retains its own hit testing and math. */
export function DragGraph({ dragging, onPointerDown, onDrag, ...graph }: ComponentProps<typeof Graph> & {
  dragging: RefObject<boolean>;
  onPointerDown: PointerEventHandler<HTMLDivElement>;
  onDrag: PointerEventHandler<HTMLDivElement>;
}) {
  const stop = () => { const ref = dragging; ref.current = false; };
  return <div className="graph-wrap" onPointerDown={onPointerDown}
    onPointerMove={event => { if (dragging.current) onDrag(event); }}
    onPointerUp={stop} onPointerCancel={stop}>
    <Graph {...graph} />
  </div>;
}
