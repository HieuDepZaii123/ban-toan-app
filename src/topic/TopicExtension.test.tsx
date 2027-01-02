import { fireEvent, screen, within } from "@testing-library/react";
import katex from "katex";
import { expect, test } from "vitest";
import { extensions } from "../content/extensions/index.ts";
import { KNOWLEDGE_IDS, UNIVERSITY_IDS } from "../content/knowledge/index.ts";
import { renderAt } from "../test/render.tsx";
import { setLang } from "../lib/store.ts";
import { KnowledgeRead } from "./KnowledgeRead.tsx";
import { TopicExtension } from "./TopicExtension.tsx";

const count = (n: number, condition: (i: number) => boolean) =>
  Array.from({length:n}, (_, i) => i+1).filter(condition).length;
const differences = (a: number, b: number, c: number, step: number) => (a-2*b+c)/(2*step**2);
const tank = (n: number): number => n === 0 ? 0 : tank(n-1)/2+4;
const dot = (a: number[], b: number[]) => a.reduce((s,x,i)=>s+x*b[i]!,0);
const chord = (r: number, d: number) => 2*Math.sqrt((r-d)*(r+d));
const det = (a: number,b: number,c: number,d: number) => a*d-b*c;
const survival = (t: number) => Math.exp(-Math.log(2)*t/5);

// Independent calculations on the question data. Use equivalent formulas
// or enumeration to catch mismatches between the worked text and the grader.
const checks: Record<keyof typeof extensions, [number, number]> = {
  quadratic: [differences(1,5,15,1), differences(5,9,-3,2)],
  ineq: [10**2-14*6, Math.max(...Array.from({length:9},(_,i)=>(12+i)*(8-i)))],
  exp: [120-120/2, Math.log2(100/12.5)],
  sequence: [4/(1-0.75), tank(3)],
  trig: [Math.hypot(5,12), 3*Math.sin(Math.PI/2)-4*Math.cos(Math.PI/2)],
  limit: [1+count(100,n=>4/n>=0.05), 1+count(100,n=>2/n**2>0.02)],
  derivative: [2*15*(-0.1), 10.2**2-10**2-2*10*0.2],
  survey: [[-1,2].filter(x=>x**3-3*x===2).length, [-2,-1,0,1,2].filter(m=>108-27*m*m>0).length],
  integral: [Math.abs(-2)+Math.abs(2), 2+4**2/2-2*4],
  "calculus-advanced": [dot([3,4],[0.6,0.8]),dot([3,4],[0.8,-0.6])],
  // Along y=x and y=x² the simplified functions extend continuously to x=0.
  calculus: [0, 1/(1+1)],
  vector: [dot([3,4],[1,5]),dot([-3,7],[4,0])],
  analytic: [chord(13,5), Math.sqrt(10**2-6**2)],
  triangle: [27*8/27, 20/Math.cbrt(64)],
  "linear-algebra": [6*Math.abs(det(1,2,3,1)), Math.abs(det(1,1,2,2))],
  linalg: [dot([2,1],[4,2])/5, (5-1)**2/2],
  discrete: [17-11, 12-3],
  combo: [7*6*5/6*3, 3*5*4*3/6],
  probability: [1-10/40, 1-60/(60+50*0.8)],
  "thong-ke": [14/20*100, (90+30+30)/3],
  "probability-advanced": [4/10, 6*4/12],
  distributions: [survival(10), survival(22)/survival(7)],
  stats: [1.96*Math.sqrt(64/64), 1+count(200,n=>1.96*10/Math.sqrt(n)>2)],
  stochastic: [Math.sqrt(3)**2, (-3)**2-2],
};

test("every topic and university course has a complete extension", () => {
  expect(Object.keys(extensions).sort()).toEqual([...KNOWLEDGE_IDS,...UNIVERSITY_IDS].sort());
});

for (const id of Object.keys(checks) as (keyof typeof checks)[]) {
  test(id + " has valid bilingual maths and both answers agree with the calculations", () => {
    const lesson = extensions[id];
    expect(lesson.exercises).toHaveLength(2);
    lesson.exercises.forEach((q, i) => expect(q.answer).toBeCloseTo(checks[id][i]!, 9));
    const texts = [lesson.title, lesson.reasoning, lesson.example, lesson.caution,
      ...lesson.exercises.flatMap(q=>[q.vi,q.en])].flat();
    for (const line of texts) {
      expect(line.trim()).not.toBe("");
      const parts = line.split("$");
      expect(parts.length % 2).toBe(1);
      parts.forEach((part, i) => {
        if (i % 2) katex.renderToString(part, {strict:"error",throwOnError:true});
      });
    }
  });
}

test("the reading offers two independently graded extension exercises", async () => {
  setLang("vi");
  const view = renderAt("/t/integral", <KnowledgeRead topicId="integral"/>);
  const summary = await screen.findByText(/Khi vật quay đầu/, {selector: "summary"}, {timeout:15000});
  fireEvent.click(summary);
  const panel = within(summary.closest("details")!);
  fireEvent.click(panel.getByRole("button", {name:/Bài tập vận dụng/}));
  const submit = (value: string) => {
    fireEvent.change(panel.getByRole("textbox"),{target:{value}});
    fireEvent.click(panel.getByText("Kiểm tra"));
  };
  submit("0");
  expect(panel.getByRole("status")).toHaveTextContent("Chưa đúng");
  fireEvent.click(panel.getByText("Gợi ý"));
  expect(panel.getByText(/Cộng diện tích/)).toBeVisible();
  submit("4");
  expect(panel.getByRole("status")).toHaveTextContent("Chính xác");
  fireEvent.click(panel.getByText("Bài 2"));
  expect(panel.getByRole("textbox")).toHaveValue("");
  submit("4/2");
  expect(panel.getByRole("status")).toHaveTextContent("Chính xác");
  expect(view.container.querySelector(".kn-extension .katex-error")).toBeNull();
},20000);

test("university extension works in English", () => {
  renderAt("/en/dai-hoc/stats", <TopicExtension topicId="stats"/>);
  fireEvent.click(screen.getByText(/How much data halves/));
  fireEvent.click(screen.getByRole("button",{name:/Apply it/}));
  expect(screen.getByRole("form")).toHaveTextContent("what is the margin?");
});
