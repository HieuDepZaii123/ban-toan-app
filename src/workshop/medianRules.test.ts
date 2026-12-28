import { expect, test } from "vitest";
import { boardDeductions, examine, probeCounterexample } from "./analyzeFigure.ts";
import { deduce, explainSynthetic } from "./deductive.ts";
import { derive, type FigureLink } from "./linkedFigures.ts";
import { certify } from "./symbolic.ts";

function link(shape: FigureLink["shape"], anchors: string, outputs: FigureLink["outputs"]): FigureLink {
  return { shape, anchors: [...anchors], outputs, sides: 0 };
}

test.each(["AB","BA"])("right angle and independently constructed midpoint of %s", base => {
  const links = [link("rectangle","AP",{C:"B",D:"D"}),link("mid",base,{M:"M"})];
  const db = deduce(links);
  for (const [goal,order] of [["half","PMAB"],["circle","MAP"],["equal","MPMB"]] as const) {
    expect(explainSynthetic(goal,[...order],db)?.length).toBeGreaterThan(1);
    expect(certify(goal,[...order],links).zero).toBe(true);
  }
});

test.each(["AB","BA"])("the radius may be on either side of the equality %s", base => {
  const links = [link("mediatrix",base,{M:"N",P:"O"}),link("halfTurn","OB",{Q:"C"})];
  const db = deduce(links);
  const proof = explainSynthetic("perpendicular",[..."ABAC"],db);
  expect(proof?.at(-1)?.vi).toContain("tại A");
  expect(proof?.at(-1)?.en).toContain("at A");
  expect(certify("perpendicular",[..."ABAC"],links).zero).toBe(true);
});

test.each(["perp","mirror"] as const)("a certified isosceles altitude is a median (%s)", shape => {
  const links = [link("square","AB",{C:"C",D:"D"}),link(shape,"CAB",{H:"H"})];
  const db = deduce(links);
  const proof = explainSynthetic("midpoint",[..."ACH"],db);
  expect(proof?.length).toBeGreaterThanOrEqual(4);
  expect(proof?.at(-1)?.vi).toContain("trung tuyến");
  expect(certify("midpoint",[..."ACH"],links).zero).toBe(true);
  expect(explainSynthetic("midpoint",[..."ACH"],deduce(links,f => f.kind !== "equal"))).toBeNull();
});

test("a symmetric snapshot alone proves neither the midpoint nor a right angle", () => {
  const base = [{name:"A",x:0,y:0},{name:"B",x:8,y:0},{name:"P",x:4,y:4}];
  const links = [link("perp","ABP",{H:"H"})];
  const points = [...base,{name:"H",...derive("perp",base)!.H!}];
  const db = boardDeductions(points,links);
  expect(examine("midpoint",[points[0]!,points[1]!,points[3]!],links,db)?.status).toBe("observed");
  expect(probeCounterexample("midpoint",[..."ABH"],points,links).unstable).toBe(true);
  expect(explainSynthetic("perpendicular",[..."PAPB"],db)).toBeNull();
  expect(explainSynthetic("half",[..."PMAB"],deduce([link("mid","AB",{M:"M"})]))).toBeNull();
});
