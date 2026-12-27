import { useState } from "react";
import {
  baseNames, evaluateSteps, firstId, free, hidden, kindOf, limit, operations,
  secondId, toggleCode, validSteps, type Shape,
} from "./buildSteps.ts";
import type { Pt } from "./plane.ts";

const initial = () => ({
  op: 0, ids: [0,1,2,3], xy: ["450","160"], editing: null as number | null,
  picking: null as number | null, preview: false,
});

export function useStepEditor(rows: number[][], base: (Pt | undefined)[], shapes: (Shape | null)[]) {
  const [state,set] = useState(initial);
  const {op,ids,xy,editing,picking,preview} = state;
  const patch = (fields: Partial<typeof state>) => set(old=>({...old,...fields}));
  const index = editing ?? rows.length;
  const count = operations[op]![2];
  const options = baseNames.flatMap((_,i) => base[i] ? [i] : []);
  shapes.slice(0,index).forEach((shape,i) => {
    if (shape?.point) options.push(firstId(i));
    if (shape?.second) options.push(secondId(i));
  });
  const refs = ids.slice(0,count);
  const code = editing !== null && hidden(rows[editing]![0]!) ? toggleCode(op) : op;
  const row = [code,...(op === free ? xy.map(Number) : refs)];
  const next = editing === null ? [...rows,row] : rows.map((r,i)=>i===index ? row : r);
  const full = index >= limit;
  const structureOK = validSteps(next);
  const computed = structureOK ? evaluateSteps(base,next) : [];
  const candidate = computed[index];
  // Keep all currently defined dependents intact, including a second intersection
  // that would disappear if a secant became tangent.
  const broken = candidate ? shapes.findIndex((shape,i)=>i>index && shape && !computed[i]) : -1;
  const incompatible = editing !== null && !structureOK &&
    (op === free ? validSteps([row]) : refs.every(id=>options.includes(id)));
  const valid = !!candidate && broken < 0;

  function begin(i: number) {
    const [raw,...args] = rows[i]!;
    const kind = kindOf(raw!);
    const fields = initial();
    if (kind === free) fields.xy = args.map(String);
    else fields.ids.splice(0,args.length,...args);
    set({...fields,op:kind,editing:i,preview:true});
  }
  function choose(slot: number, id: number) {
    if (!options.includes(id)) return;
    const updated = ids.map((v,i)=>i===slot ? id : v);
    patch({ids:updated,preview:true,picking:picking !== null && slot+1<count ? slot+1 : null});
  }
  function locate(p: Pt) {
    const xy = [p.x,p.y].map(Math.round).map(String);
    patch({xy,preview:true,picking:null});
  }
  function finish() {
    if (editing !== null) set(initial());
    else patch({preview:false,picking:null,...(op===free ?
      {xy:xy.map((v,i)=>String(24+(Number(v)-24+(i?47:61))%(i?433:593)))} : {})});
  }

  return {
    op,refs,xy,editing,picking,options,full,next,valid,broken,incompatible,
    candidate:preview ? candidate : undefined,
    begin,choose,locate,finish,
    reset:()=>set(initial()),
    selectOp:(op:number)=>patch({op,picking:null,preview:true}),
    setXY:(xy:string[])=>patch({xy,picking:null,preview:true}),
    pick:(slot:number|null)=>patch({picking:slot,preview:slot===null ? preview : true}),
  };
}

export type StepEditor = ReturnType<typeof useStepEditor>;
