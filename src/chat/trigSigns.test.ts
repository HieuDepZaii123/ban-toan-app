import { expect, test } from "vitest";
import { localReply } from "./localTutor.ts";
import { trigSigns } from "../../server/chat/trigSigns.ts";
import { tutorMath } from "../../server/chat/tutorMath.ts";

const questions = [
  ["Tại 157°, sin và cos mang dấu gì?", "sin > 0, cos < 0"],
  ["Cho mình hỏi cos(-91,5 độ) âm hay dương?", "cos < 0"],
  ["Sin của góc 3π/4 mang dấu nào?", "sin > 0"],
  ["Is cosine positive at -7π/3?", "cos > 0"],
  ["What are the signs of sine and cosine in the third quadrant?", "sin < 0, cos < 0"],
  ["Nếu tia cuối nằm ở góc phần tư thứ tư thì cos và sin có dấu gì?", "cos > 0, sin < 0"],
  ["Góc tham chiếu 38 độ, ở phần tư II, xét dấu sin và cos.", "sin > 0, cos < 0"],
  ["In quadrant IV, with a reference angle of 19 degrees, what sign does sine have?", "sin < 0"],
  ["Xét dấu cos tại 810 độ.", "cos = 0"],
  ["Is sin(-π) negative?", "sin = 0"],
  ["Xét dấu $\\sin(\\frac{5\\pi}{6})$.", "sin > 0"],
  ["At 179.99999999999999999 degrees, what is the sign of sine?", "sin > 0"],
] as const;

test.each(questions)("%s", (content,expected)=>{
  const turns = [{role:"user" as const,content}];
  expect(tutorMath(turns,"vi","solve",null)?.fallback).toContain(expected);
  expect(localReply(turns,"vi","solve",null)).toContain(expected);
});

test("hint and follow-up do not give away the result",()=>{
  const turns = [{role:"user" as const, content:questions[0][0]}];
  const first = localReply(turns,"vi","hint",null);
  expect(first).toContain("tia cuối");
  const cue = localReply([...turns,{role:"assistant",content:first},{role:"user",content:"tiếp tục"}],"vi","hint",null);
  expect(cue).toContain("tung độ");
  expect(first+cue).not.toMatch(/[<>]/);
});

test("skip unsupported and conflicting inputs",()=>{
  for(const s of ["sin 30 có dấu gì?", "Dấu sin(π/0)?","sign of cos(2x) at x=105°",
    "sign of sin 45° + cos 23°", "sign of sin in quadrant I at 300°",
    "Dấu của sin khi góc tham chiếu 40°?", "Dấu sin khi x không thuộc phần tư I?",
    "sign of sin in quadrant II or quadrant III", "sin(45°) bằng bao nhiêu?",
    "sign of -cos(35°)", "sign of sin(x) cos(x) at 145°","sign of sin(x+30°)"]) {
    expect(trigSigns(s,false,false),s).toBeUndefined();
  }
});

test("every integer degree over four rotations, including the axes",()=>{
  const rel=(n:number)=>Math.abs(n)<1e-12?"= 0":n>0?"> 0":"< 0";
  for(let i=-720;i<=720;i++){
    const t=i*Math.PI/180;
    const result="sin "+rel(Math.sin(t))+", cos "+rel(Math.cos(t));
    for(const angle of [i+"°",i+"π/180"])
      expect(trigSigns("signs of sin and cos at "+angle,true,false),angle).toContain(result);
  }
});
