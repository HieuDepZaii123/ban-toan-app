import { useMemo, useState } from "react";
import type { regionsOf } from "./freePath.ts";
import { splitPolygon } from "./splitPolygon.ts";

export type Regions = ReturnType<typeof regionsOf>;
export function useAreaSplit(regions: Regions, scale: number) {
  const [open, setOpen] = useState(false);
  const [boundary, setBoundary] = useState("");
  const [index, select] = useState(0);
  const region = regions.find(r => JSON.stringify(r.names) === boundary) ?? regions[0];
  const split = useMemo(() => open && region && !region.metrics.issue
    ? splitPolygon(region.vertices, scale) : null, [open, region, scale]);
  function choose(names?: string[]) {
    setBoundary(JSON.stringify(names ?? []));
    select(0);
  }
  return {open, region, split, index: split?.parts[index] ? index : 0, select, choose,
    toggle() { setOpen(!open); choose(); }};
}
