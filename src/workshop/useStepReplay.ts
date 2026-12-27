import { firstId, hidden, kindOf, references, type Shape } from "./buildSteps.ts";
import { useEffect, useState } from "react";

// The cursor counts displayed rows. null is editing, zero is the base drawing.
// The saved drawing and its undo history always contain all rows.
export function useStepReplay(count: number) {
  const [at,setAt] = useState<number|null>(null);
  const [running,play] = useState(false);
  const [guides,setGuides] = useState(true);
  const [speed,setSpeed] = useState(1);
  const playing = running && at !== null && at < count;
  useEffect(()=>{
    if (!playing || at === null) return;
    const timer = window.setTimeout(()=>{
      setAt(at+1);
      if (at+1 === count) play(false);
    }, 3000/speed);
    return ()=>window.clearTimeout(timer);
  },[playing,at,count,speed]);
  function seek(n:number|null) {
    play(false);
    setAt(n === null ? null : Math.max(0,Math.min(count,n)));
  }
  function toggle() {
    if (at === null || count === 0) return;
    if (at === count) setAt(0);
    play(!playing);
  }
  return {guides,setGuides,at,playing,seek,toggle,speed,setSpeed,close:()=>seek(null)};
}

// Recognize a quadrilateral of consecutive side midpoints by construction,
// never by a numerical area match. Either orientation and start vertex work.
export function midpointParent(rows:number[][],shapes:(Shape|null)[],i:number) {
  const current = rows[i];
  if (!current || hidden(current[0]!) || kindOf(current[0]!) !== 8 || !shapes[i]) return -1;
  const midpoints = references(current).map(id=>rows[id-firstId(0)]);
  if (midpoints.some(r=>!r || kindOf(r[0]!)!==0)) return -1;
  return rows.findIndex((r,j)=>{
    if (j>=i || hidden(r[0]!) || !shapes[j] || kindOf(r[0]!)!==8) return false;
    const corners = references(r);
    return corners.some((_,start)=>[1,-1].some(dir=>midpoints.every((m,k)=>{
      const side = references(m!);
      return side.includes(corners[(start+dir*k+4)%4]!) &&
        side.includes(corners[(start+dir*(k+1)+4)%4]!);
    })));
  });
}
