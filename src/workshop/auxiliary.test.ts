import {bridgePlans} from "./bridgeSearch.ts";
import {expect,test} from "vitest";
import {constructionIssue,examine} from "./analyzeFigure.ts";
import {derive,type FigureLink} from "./linkedFigures.ts";

const links:FigureLink[]=[{shape:"square",anchors:["A","B"],outputs:{C:"C",D:"D",O:"K"},sides:4}];
const a={x:1,y:2},b={x:7,y:4};
const coords:Record<string,{x:number;y:number}>={A:a,B:b,...derive("square",[a,b])!};
const path=(s:string)=>Array.from(s,name=>({...coords[name]!,name}));
test("diameter strategy handles either orientation and requires a construction",()=>{
  for(const order of ["ABBC","BACB","CBAB","BCBA"]){
    const pts=path(order);
    const plan=examine("perpendicular",pts,links)?.auxiliary;
    expect(plan?.strategy?.vi).toContain("đường kính");
    expect(plan?.strategy?.en).toContain("diameter");
    expect(plan?.radius).toBeCloseTo(Math.hypot(coords.C!.x-a.x,coords.C!.y-a.y)/2);
    expect(examine("perpendicular",pts,[])?.status).toBe("observed");
  }
});
test("explain invalid selections and block conflicting point labels",()=>{
  const pts=path("ABBC");
  pts[2]!.x+=1;
  expect(examine("perpendicular",pts,links)).toBeNull();
  expect(constructionIssue("perpendicular",pts,true)).toContain("cùng mang tên B");
  expect(constructionIssue("cyclic",path("ABBC"),false)).toContain("coincident");
  expect(constructionIssue("perpendicular",path("ABBC"),true)).toBeUndefined();
  expect(constructionIssue("parallel",path("ABAD"),true)).toContain("chung điểm đầu");
  const straight=path("ABCD");
  straight[2]={name:"C",x:4,y:3};
  expect(constructionIssue("parallel",straight,true)).toContain("thẳng hàng");
  expect(examine("parallel",[],links)).toBeNull();
});
for(const [kind,order] of [["parallel","ABCD"],["equal","ABBC"],["perpendicular","ACBD"],["cyclic","ABCD"]] as const){
  test("auxiliary "+kind,()=>{
    const before=JSON.stringify(links);
    const result=examine(kind,path(order),links);
    expect(result?.auxiliary?.point.name).toBe("K1");
    expect(result?.auxiliary?.steps.length).toBeGreaterThanOrEqual(3);
    expect(JSON.stringify(links)).toBe(before);
    expect(examine(kind,path(order),[])?.auxiliary).toBeUndefined();
    expect(examine(kind,path(order),[{shape:"mid",anchors:["A","B"],outputs:{M:"Z"},sides:0}])?.status).not.toBe("proved");
  });
}
test("half length via temporary midpoint",()=>{
 const pts=path("AABB");
 pts[1]={name:"M",x:4,y:3};
 pts[2]=pts[0]!;
 expect(examine("half",pts,[{shape:"mid",anchors:["A","B"],outputs:{M:"M"},sides:0}])?.auxiliary).toBeTruthy();
});
test("conflicting coordinates cannot produce an auxiliary proof",()=>{
 const pts=path("ABCD");
 pts[3]!.y+=1;
 expect(examine("cyclic",pts,links)?.auxiliary).toBeUndefined();
});

test("two independent constructions supply a common direction without editing the board",()=>{
  const pts=path("ABBC");
  const snapshot=JSON.stringify([pts,links]);
  const result=examine("perpendicular",pts,links);
  expect(result?.auxiliary?.radius).toBeGreaterThan(0);
  const plan=result?.alternative;
  expect(plan?.construction).toHaveLength(2);
  expect(plan?.bridge?.map(p=>p.name)).toEqual(["U","V"]);
  expect(JSON.stringify([pts,links])).toBe(snapshot);
});
for(const goal of ["midpoint","collinear"] as const)test("three-point bridge "+goal,()=>{
  const pts=path("ACO");
  pts[2]!.name="K";
  expect(examine(goal,pts,links)?.auxiliary?.bridge).toBeTruthy();
  expect(examine(goal,pts,[])?.status).toBe("observed");
});
test("circle membership follows from a linked equilateral triangle only",()=>{
 const pts=[{...a,name:"A"},{...b,name:"B"},{...derive("equilateral",[a,b])!.C!,name:"C"}];
 const graph:FigureLink[]=[{shape:"equilateral",anchors:["A","B"],outputs:{C:"C"},sides:3}];
 expect(examine("circle",pts,graph)?.auxiliary?.bridge).toBeTruthy();
 expect(examine("circle",pts,[{shape:"mid",anchors:["A","B"],outputs:{M:"Z"},sides:0}])?.auxiliary).toBeUndefined();
});

for(const [kind,order] of [["parallel","ABCD"],["equal","ABBC"],["perpendicular","ABBC"],["cyclic","ABCD"]] as const){
  test("resumable depth three search "+kind,()=>{
    const it=bridgePlans(kind,path(order),links,3);
    expect(it.next().value).toEqual({depth:3,tested:1});
    expect(it.next().value).toEqual({depth:3,tested:2});
    for(let n=0;n<2000;n++){
      const item=it.next();
      if(item.done){
        expect(item.value?.construction).toHaveLength(3);
        return;
      }
    }
    throw Error("No three-point construction");
  });
}
test("deep search does not certify free points or unrelated construction links",()=>{
  const it=bridgePlans("parallel",path("ABCD"),[{shape:"mid",anchors:["A","B"],outputs:{M:"Q"},sides:0}]);
  expect(it.next()).toEqual({done:true,value:null});
});
for(const move of ["mirror","parallelLine"] as const){
  test("two-step proof starting with "+move,()=>{
    const pts=path("ABBC");
    const original=JSON.stringify([pts,links]);
    const it=bridgePlans("equal",pts,links,2,move);
    for(let i=0;i<3000;i++){
      const next=it.next();
      if(!next.done)continue;
      const proof=next.value;
      expect(proof?.construction).toHaveLength(2);
      expect(proof?.steps[0]?.en).toContain(move==="mirror"?"Reflect":"Translate");
      expect(proof?.strategy?.vi).toContain("trung gian");
      expect(JSON.stringify([pts,links])).toEqual(original);
      return;
    }
    throw Error("No certified construction in budget");
  });
  test("skip degenerate "+move+" and unrelated links",()=>{
    const flat=path("ABBC").map((p,i)=>({...p,x:i===3?2:i?1:0,y:0}));
    expect(bridgePlans("equal",flat,links,1,move).next()).toEqual({done:true,value:null});
    expect(bridgePlans("equal",path("ABBC"),[],1,move).next()).toEqual({done:true,value:null});
  });
}
