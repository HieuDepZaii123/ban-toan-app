import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { AiArchitecture } from "./AiArchitecture.tsx";

const click = (name:string)=>fireEvent.click(screen.getByRole("button",{name}));
const input = (value:string)=>fireEvent.change(screen.getByRole("textbox"),{target:{value}});
test.each(["vi","en","fr","ja"] as const)("architecture projects in %s",lang=>{
  render(<AiArchitecture lang={lang}/>);
  expect(screen.getAllByRole("listitem")).toHaveLength(7);
  input("");
  expect(screen.getByRole("alert")).toBeVisible();
  input(Array(11).fill("x=0").join("\n"));
  expect(screen.getAllByRole("button")[1]).toBeDisabled();
  input("x".repeat(81));
  expect(screen.getByRole("alert")).toBeVisible();
});
test.each(["1. ", "1.", "1)"])("keeps navigation for empty item %j",prefix=>{
  render(<AiArchitecture lang="en"/>);
  input(prefix+"\n2. sqrt(x+1)=3");
  click("2. Route a question");
  expect(screen.getByText("Review input")).toBeVisible();
  click("#2");
  expect(screen.getByText("Response returned")).toBeVisible();
  click("#1");
  expect(screen.getByText("Review input")).toBeVisible();
  click("3. Batch evaluation");
  click("Run batch");
  expect(screen.getByText(/Response returned · 1\/2/)).toBeVisible();
});
test("routes, counts and invalidates stale results",()=>{
  render(<AiArchitecture lang="en"/>);
  click("2. Route a question");
  expect(screen.getByText("Response returned")).toBeVisible();
  fireEvent.click(screen.getByRole("checkbox"));
  expect(document.body).not.toHaveTextContent("satisfies the original");
  click("#2");
  expect(screen.getByText("Review input")).toBeVisible();
  click("3. Batch evaluation");
  click("Run batch");
  expect(screen.getByText(/Response returned · 1\/3/)).toBeVisible();
  click("1. Split an exam");
  input("sqrt(x+1)=3\nx=abc");
  click("3. Batch evaluation");
  expect(screen.queryByText(/Response returned · 1\/3/)).toBeNull();
  click("Run batch");
  expect(screen.getByText(/Response returned · 1\/2/)).toBeVisible();
  expect(screen.getByText(/Human review/)).toBeVisible();
});
