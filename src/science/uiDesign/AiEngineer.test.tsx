import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test } from "vitest";
import { AiEngineer } from "./AiEngineer.tsx";

const click = (name:string) => fireEvent.click(screen.getByRole("button",{name}));
test.each(["vi","en","fr","ja"] as const)("AI lab renders in %s",lang=>{
  render(<AiEngineer lang={lang}/>);
  expect(screen.getByText("sqrt(x+2)=x")).toBeVisible();
});
test("checks extraneous roots and keeps hints separate",()=>{
  render(<AiEngineer lang="en"/>);
  click("Use solver output");
  const output=screen.getByRole("status");
  expect(output).toHaveTextContent("is excluded");
  expect(output).toHaveTextContent("satisfies the original");
  click("Hint only");
  expect(output).toBeEmptyDOMElement();
  click("Use solver output");
  expect(output).toHaveTextContent("Keep these restrictions");
  expect(output).not.toHaveTextContent("satisfies the original");
});
test("asks for missing input and withholds conflicting answers",()=>{
  render(<AiEngineer lang="en"/>);
  click("Missing right side");
  click("Use solver output");
  const output=screen.getByRole("status");
  expect(output).toHaveTextContent("Try again");
  click("Ask for clarification");
  expect(output).toHaveTextContent("Good choice");
  click("Solvers disagree");
  click("Withhold confirmation");
  expect(output).toHaveTextContent("Good choice");
  expect(output).not.toHaveTextContent("satisfies the original");
});
