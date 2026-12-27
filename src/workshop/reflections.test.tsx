import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { PlaneShop } from "./PlaneShop.tsx";
import { clearPlaneDraft } from "./planeDraft.ts";

beforeEach(() => clearPlaneDraft());
import { derive, moveLinked, type FigureLink } from "./linkedFigures.ts";
import { deduce, explainSynthetic } from "./deductive.ts";
import { certify } from "./symbolic.ts";

const mirror: FigureLink = { shape:"mirror", anchors:[..."ABC"], outputs:{H:"H",Q:"D"}, sides:0 };
const turn: FigureLink = { shape:"halfTurn", anchors:[..."AD"], outputs:{Q:"E"}, sides:0 };
const points = [[0,0],[4,4],[1,3],[2,2],[3,1],[-3,-1]].map(([x,y],i) =>
  ({ name:"ABCHDE"[i]!, x:x!, y:y! }));

test("oblique reflection and a dependent half-turn follow a drag atomically", () => {
  expect(derive("mirror",points.slice(0,3))).toEqual({ H:{x:2,y:2}, Q:{x:3,y:1} });
  const links = [mirror,turn];
  expect(moveLinked(points,links,"B",{x:4,y:0})?.slice(3)).toEqual([
    {name:"H",x:1,y:0},{name:"D",x:1,y:-3},{name:"E",x:-1,y:3},
  ]);
  expect(moveLinked(points,links,"D",{x:4,y:0})).toBeNull();
  expect(moveLinked(points,links,"B",{x:0,y:0})).toBeNull();
  expect(moveLinked(points,links,"C",{x:3,y:3})).toBeNull();
  expect(derive("halfTurn",[points[0]!,points[0]!])).toBeNull();
});

test("synthetic proofs agree with exact algebra, including a reversed axis", () => {
  const links: FigureLink[] = [mirror,turn,
    {...mirror, anchors:[..."BAF"], outputs:{H:"J",Q:"K"}},
    {...turn, anchors:[..."AF"], outputs:{Q:"L"}},
    {shape:"mid",anchors:[..."AB"],outputs:{M:"M"},sides:0},
  ];
  const db = deduce(links);
  for (const [kind,names] of [
    ["equal","CFDK"],["equal","DFEL"],["equal","MCMD"],["equal","BCBD"],
    ["midpoint","CDH"],["midpoint","DEA"],["perpendicular","ABCD"],
  ] as const) {
    expect(explainSynthetic(kind,[...names],db)?.length,names).toBeGreaterThan(0);
    expect(certify(kind,[...names],links).zero,names).toBe(true);
  }
  expect(explainSynthetic("equal",[..."CFDL"],db)).toBeNull();
  expect(certify("equal",[..."CFDL"],links).zero).toBe(false);
});

test("an intersection on a constructed perpendicular bisector is equidistant", () => {
  const links: FigureLink[] = [
    {shape:"mediatrix",anchors:[..."AB"],outputs:{M:"M",P:"P"},sides:0},
    {shape:"intersect",anchors:[..."MPCD"],outputs:{P:"X"},sides:0},
  ];
  expect(explainSynthetic("equal",[..."XAXB"],deduce(links))?.at(-1)?.vi).toContain("trung trực");
  expect(certify("equal",[..."XAXB"],links).zero).toBe(true);
});

test.each([
  ["Reflect across line",[[48,96],[144,96],[72,96]],"C lies on the axis and is its own image."],
  ["Reflect about point",[[96,96],[96,96]],"The center is its own image."],
  ["Reflect across line",[[48,96],[144,96],[72,48]],"AB perpendicularly bisects CE at D."],
  ["Reflect about point",[[96,96],[144,96]],"A is the midpoint of BC."],
] as const)("board tool %s", (name,taps,message) => {
  vi.spyOn(HTMLCanvasElement.prototype,"getContext").mockReturnValue(null);
  setLang("en");
  const {container} = render(<PlaneShop/>);
  fireEvent.click(screen.getByRole("button",{name}));
  for (const [clientX,clientY] of taps)
    fireEvent.pointerDown(container.querySelector("canvas")!,{clientX,clientY});
  expect(screen.getByRole("status")).toHaveTextContent(message);
});
