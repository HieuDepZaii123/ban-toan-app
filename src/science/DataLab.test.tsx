import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { DataLab } from "./DataLab.tsx";
import { analyseColumn } from "./dataAnalysis.ts";

test("delivery example keeps original indices and population statistics",()=>{
  const d = analyseColumn("20 2 3 3 4 4 5 5",false);
  expect(d).toMatchObject({ q1:3,q3:5,low:0,high:8,flagged:[{index:1,value:20}],
    all:{mean:5.75,median:4},clean:{n:7,sum:26} });
});

test("odd halves omit the centre and fences are inclusive",()=>{
  expect(analyseColumn("1 2 4 6 7",false)).toMatchObject({q1:1.5,q3:6.5});
  expect(analyseColumn("0.2 0.3 0.3 0.4 0.4 0.5 0.5 0.8",false)).toMatchObject({high:0.8,flagged:[]});
  expect(analyseColumn("1 1 1 1",false)).toMatchObject({iqr:0,all:{sd:0}});
});

test("reject malformed and oversized data without silently dropping observations",()=>{
  expect(analyseColumn("1 2 3",false)).toHaveProperty("error","small");
  expect(analyseColumn("1,2,,4,5",true)).toMatchObject({error:"invalid",index:3});
  expect(analyseColumn("1 2 NaN 4",false)).toMatchObject({error:"invalid",index:3});
  expect(analyseColumn("1 ".repeat(1001),false)).toHaveProperty("error","limit");
  expect(analyseColumn("1,5; 2; 3; 4",false)).toMatchObject({all:{sum:10.5}});
});

test("empty and separator-only input asks for enough values",()=>{
  for (const raw of ["", "   \n\t", ";", ";; ; "]) {
    expect(analyseColumn(raw,false)).toEqual({error:"small"});
    expect(analyseColumn(raw,true)).toEqual({error:"small"});
  }
  for (const raw of [",", ",,,", " , ; "]) {
    expect(analyseColumn(raw,true)).toEqual({error:"small"});
    expect(analyseColumn(raw,false)).toMatchObject({error:"invalid",index:1});
  }
});

test("trailing separators end the last field without adding a value",()=>{
  expect(analyseColumn("1 2 3 4;",false)).toMatchObject({all:{n:4,sum:10},flagged:[]});
  expect(analyseColumn("1; 2; 3; 4; ",false)).toMatchObject({all:{n:4,sum:10}});
  expect(analyseColumn("1,2,3,4,",true)).toMatchObject({all:{n:4,sum:10}});
  expect(analyseColumn("1, 2, 3, 4; ",true)).toMatchObject({all:{n:4,sum:10}});
  expect(analyseColumn("1,2,,4,5",true)).toMatchObject({error:"invalid",index:3});
  expect(analyseColumn("1 2 3 4 ".repeat(250) + " ;",false)).toMatchObject({all:{n:1000}});
  expect(analyseColumn("1,2,3,4,".repeat(250),true)).toMatchObject({all:{n:1000}});
});

test("accept decimal shorthand and the typographic minus sign",()=>{
  expect(analyseColumn(".5 1.5 2.5 3.",false)).toMatchObject({all:{n:4,sum:7.5}});
  expect(analyseColumn("\u22121,5; 0; 1; 2,5",false)).toMatchObject({all:{n:4,sum:2}});
  expect(analyseColumn("\u22121.5,0,1,2.5",true)).toMatchObject({all:{n:4,sum:2}});
  expect(analyseColumn("1.23456 2 3 4",false)).toMatchObject({error:"invalid",index:1});
});

test("a decimal comma needs a following digit, so comma-separated lists are not misread",()=>{
  expect(analyseColumn("1,5 2,5 3,5 4,5",false)).toMatchObject({all:{n:4,sum:12}});
  expect(analyseColumn("1, 5 2, 5 3, 5 4, 5",false)).toMatchObject({error:"invalid",index:1});
  expect(analyseColumn("1, 2, 3, 4",false)).toMatchObject({error:"invalid",index:1});
  expect(analyseColumn("1 2 3 4,",false)).toMatchObject({error:"invalid",index:4});
  expect(analyseColumn("1, 2, 3, 4",true)).toMatchObject({all:{n:4,sum:10}});
  expect(analyseColumn("1 2 3 4,",true)).toMatchObject({all:{n:4,sum:10}});
  expect(analyseColumn("1 2 3 4.",false)).toMatchObject({all:{n:4,sum:10}});
});

test("Vietnamese comparison keeps the verified loss in the original data",()=>{
  render(<DataLab lang="vi" />);
  expect(screen.getByText("5,75")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:/Lãi lỗ/}));
  expect(screen.getByText(/Tổng đổi dấu/)).toBeVisible();
  expect(screen.getByText("-4")).toBeVisible();
  expect(screen.getByText("11")).toBeVisible();
  expect(screen.getByRole("textbox")).toHaveValue("3 -1 2 1 -2 3 2 -15 1 2");
});

test("empty input shows the minimum count error and a trailing separator stays valid",()=>{
  render(<DataLab lang="vi" />);
  fireEvent.change(screen.getByRole("textbox"),{target:{value:"   "}});
  expect(screen.getByRole("alert")).toHaveTextContent("Cần ít nhất 4 số.");
  fireEvent.change(screen.getByRole("textbox"),{target:{value:"2 3 3 4 4 5 5 20;"}});
  expect(screen.queryByRole("alert")).toBeNull();
  expect(screen.getByRole("status")).toHaveTextContent("1 / 8");
});

test("box plot names every part and errors are tied to the input",()=>{
  render(<DataLab lang="en" />);
  expect(screen.getByRole("img")).toHaveAccessibleName("Box plot · left whisker 2 · Q1 3 · median 4 · Q3 5 · right whisker 5 · fences [0 … 8] · 1 value outside fences: #8 = 20");
  const input = screen.getByRole("textbox");
  fireEvent.change(input,{target:{value:"1 2 x 4"}});
  expect(input).toHaveAttribute("aria-invalid","true");
  expect(input).toHaveAttribute("aria-describedby","column-help column-alert");
  expect(screen.getByRole("alert")).toHaveAttribute("id","column-alert");
  fireEvent.change(input,{target:{value:"1 2 3 4"}});
  expect(input).not.toHaveAttribute("aria-invalid");
  expect(input).toHaveAttribute("aria-describedby","column-help");
});

test("English comma mode restores the plot after invalid input",()=>{
  render(<DataLab lang="en" />);
  fireEvent.change(screen.getByRole("textbox"),{target:{value:"2,2,2,2"}});
  expect(screen.getByRole("alert")).toBeVisible();
  expect(screen.queryByRole("img")).toBeNull();
  fireEvent.click(screen.getByRole("checkbox"));
  expect(screen.getByRole("img",{name:/Box plot/})).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent("0 / 4");
});
