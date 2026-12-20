import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../../lib/store.ts";
import { renderAt } from "../../test/render.tsx";
import { SearchPage } from "./SearchPage.tsx";

beforeEach(() => setLang("en"));

test("reads the query from the URL and groups ranked results", async () => {
  const user = userEvent.setup();
  renderAt("/tim-kiem?q=derivative", <SearchPage />);

  expect(await screen.findByRole("textbox", { name: "Search" })).toHaveValue("derivative");
  expect(await screen.findByText(/results for “derivative”/, {}, { timeout: 20_000 })).toBeInTheDocument();
  const topicsHeading = await screen.findByRole("heading", { name: "Topics" }, { timeout: 20_000 });
  const topics = topicsHeading.closest("section")!;
  expect(within(topics).getByRole("link", { name: /Derivatives/ })).toHaveAttribute("href", "/t/derivative");

  await user.click(screen.getByRole("button", { name: "Clear" }));
  expect(screen.getByRole("textbox", { name: "Search" })).toHaveValue("");
  expect(window.location.pathname + window.location.search).toBe("/tim-kiem");
}, 30_000);

test("offers suggestion chips before a search", () => {
  renderAt("/tim-kiem", <SearchPage />);
  expect(screen.getByRole("button", { name: "Derivative" })).toBeInTheDocument();
});
