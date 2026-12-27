import {derive} from "../src/workshop/linkedFigures.ts";
import type {BoardRequest} from "../src/workshop/boardRequest.ts";

export function ptolemyCases() {
  const cases: {label:string;request:BoardRequest;verified:boolean}[] = [];
  const named = (letters:string, xy:number[][]) =>
    [...letters].map((name,i) => ({name,x:xy[i]![0]!,y:xy[i]![1]!}));
  const roots = named("AB", [[2,1],[12,6]]);
  for (const shape of ["square","rectangle","trapezoid","rhombus"] as const) {
    const {C,D} = derive(shape,roots)!;
    const links = [{shape,anchors:["A","B"],outputs:{C:"C",D:"D"}}];
    const path = [...roots,{name:"C",...C!},{name:"D",...D!}];
    if (shape === "rectangle") path.reverse();
    cases.push({label:shape, request:{kind:"ptolemy", path, links}, verified:shape !== "rhombus"});
  }
  // Two independently drawn secants of the same circle, no polygon preset.
  const inputs = named("ABCDG",[[2,1],[4,3],[0,0],[10,0],[3,6]]);
  const links = [
    {shape:"lineCircle",anchors:[..."ABCD"],outputs:{P:"E",Q:"F"}},
    {shape:"lineCircle",anchors:[..."AGCD"],outputs:{P:"H",Q:"J"}},
  ];
  const points = links.flatMap(({anchors,outputs}) => {
    const meet = derive("lineCircle",anchors.map(n=>inputs.find(p=>p.name===n)!))!;
    return Object.entries(outputs).map(([key,name])=>({name,...meet[key]!}));
  });
  const path = [..."EHFJ"].map(name=>points.find(p=>p.name===name)!);
  cases.push({label:"two secants", request:{kind:"ptolemy",path,links,inputs}, verified:true});
  for (const [label,xy,verified] of [
    ["crossed",[[0,0],[4,4],[4,0],[0,4]],false],
    ["concave",[[0,0],[4,0],[1,1],[0,4]],false],
    ["collinear",[[0,0],[1,0],[2,0],[3,0]],true],
    ["collinear reordered",[[0,0],[2,0],[1,0],[3,0]],false],
    ["coincident neighbors",[[0,0],[0,0],[2,1],[0,3]],true],
    ["coincident opposites",[[0,0],[2,1],[0,0],[0,3]],false],
    ["all equal",[[0,0],[0,0],[0,0],[0,0]],true],
    ["near cyclic",[[0,0],[1,0],[1,1],[0,1.000000000000001]],false],
  ] as [string, number[][], boolean][]) {
    cases.push({label,request:{kind:"ptolemy",path:named("ABCD",xy),links:[]},verified});
  }
  for (const [label,xyz,verified] of [
    ["tetrahedron",[[0,0,0],[2,0,0],[0,2,0],[0,0,2]],false],
    ["vertical square",[[0,0,0],[2,0,0],[2,0,2],[0,0,2]],true],
    ["tilted rectangle",[[1,1,1],[2,2,1],[2,2,4],[1,1,4]],true],
    ["lifted corner",[[0,0,0],[2,0,0],[2,2,0],[0,2,1e-12]],false],
    ["crossed in space",[[1,1,1],[2,2,4],[2,2,1],[1,1,4]],false],
    ["collinear 3D",[[0,0,0],[1,2,3],[2,4,6],[3,6,9]],true],
    ["coincident 3D",[[0,0,3],[0,0,3],[1,2,3],[0,0,0]],true],
    ["same projection",[[0,0,0],[0,0,1],[0,0,0],[0,0,1]],false],
    ["extreme square",[[-1000,0,-1000],[1000,0,-1000],[1000,0,1000],[-1000,0,1000]],true],
  ] as [string, number[][], boolean][]) {
    const path = named("ABCD",xyz).map((p,i)=>({...p,z:xyz[i]![2]!}));
    cases.push({label,request:{kind:"ptolemy",path,links:[]},verified});
  }
  return cases;
}
