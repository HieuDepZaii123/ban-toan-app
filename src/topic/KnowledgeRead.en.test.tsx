import { render, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { RouteProvider } from "../lib/route.tsx";
import { KnowledgeRead } from "./KnowledgeRead.tsx";

test("the English topic knowledge pack renders translated prose and story", async () => {
  setLang("en");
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
  expect(container.textContent).toContain("The story of this topic");
  expect(container.textContent).toContain("A student selling iced tea wants to know which price");
  expect(container.textContent).toContain("vertex formula on Bàn Toán");
});

test("the Vietnamese topic knowledge pack tells the benefit and the Bàn Toán link", async () => {
  setLang("vi");
  window.history.replaceState(null, "", "/t/quadratic");
  const { container } = render(
    <RouteProvider>
      <KnowledgeRead topicId="quadratic" />
    </RouteProvider>,
  );
  await waitFor(
    () => expect(container.textContent).toContain("Câu chuyện kiến thức"),
    { timeout: 20_000 },
  );
  expect(container.textContent).toContain("Một bạn bán trà đá muốn biết đặt giá nào");
  expect(container.textContent).toContain("công thức đỉnh parabol trên Bàn Toán");
});
