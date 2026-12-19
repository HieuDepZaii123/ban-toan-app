import { render, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import { RouteProvider } from "../lib/route.tsx";
import { KnowledgeRead } from "./KnowledgeRead.tsx";

test("the English topic knowledge pack renders translated prose", async () => {
  window.history.replaceState(null, "", "/en/t/quadratic");
  const { container } = render(
    <RouteProvider>
      <KnowledgeRead topicId="quadratic" />
    </RouteProvider>,
  );
  await waitFor(
    () => expect(container.textContent).toContain("A quadratic function is a function of the form"),
    { timeout: 20_000 },
  );
  expect(container.textContent).toContain("Quadratic functions");
  expect(container.textContent).not.toContain("Hàm số bậc hai");
});
