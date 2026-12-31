import { expect, test } from "vitest";
import { localReply } from "./localTutor.ts";
import { tutorMath } from "../../server/chat/tutorMath.ts";
import { lineThroughPoints } from "../../server/chat/lineThroughPoints.ts";
const question =
  "Cho điểm A(1;2) và điểm B(2;4). Viết phương trình đường thẳng đi qua 2 điểm A, B.";
const turns = [{ role: "user" as const, content: question }];
test("same two derivations in local and server solve modes", () => {
  const reply = localReply(turns, "vi", "solve", "ask");
  expect(tutorMath(turns, "vi", "solve", "ask")).toMatchObject({
    verified: true,
    fallback: reply,
  });
  for (const step of [
    "\\frac{4-2}{2-1}=2",
    "y-2=2(x-1)",
    "a+b=2",
    "2a+b=4",
    "a=2",
    "b=2-2\\cdot 1=0",
    "Đáp số: $y=2x$",
  ])
    expect(reply).toContain(step);
});
test("hint stays a hint", () => {
  const hint = localReply(turns, "vi", "hint", "guide");
  expect(hint).toContain("khử $b$");
  expect(hint).not.toContain("y=2x");
});
test.each([
  ["A(3;1) và B(3;-2)", "$x=3$"],
  ["A(3;1) và B(3;1)", "vô số"],
  ["M(1;3) và N(-1;3)", "$y=3$"],
  ["A(0, 1), B(2, 2)", "$y=\\frac{1}{2}x+1$"],
  ["A(-2;1) và B(0;-3)", "$y=-2x-3$"],
  ["A(0,5;1) và B(1,5;3)", "$y=2x$"],
  ["A(2;4) và B(1;2)", "$y=2x$"],
  ["A(1;0) và B(2;0)", "$y=0$"],
])("coordinates %s", (pair, expected) => {
  expect(
    lineThroughPoints("Viết phương trình đường thẳng qua " + pair, false),
  ).toContain(expected);
});
test.each([
  "qua A(1;2) và vuông góc với AB, B(2;4)",
  "qua A(1;2), B(2;4), C(3;5)",
  "qua A(1;2;3), B(3;4;5)",
  "qua A(1;2)",
])("decline other tasks %s", (s) => {
  expect(
    lineThroughPoints("Viết phương trình đường thẳng " + s, false),
  ).toBeUndefined();
});
