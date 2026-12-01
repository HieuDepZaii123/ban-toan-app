import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { QuickSearch } from "./QuickSearch.tsx";

beforeEach(() => setLang("en"));

test("opens with / and finds a topic from any page", async () => {
  const user = userEvent.setup();
  renderAt("/", <QuickSearch />);

  await user.keyboard("/");
  const dialog = await screen.findByRole("dialog", { name: "Search" }, { timeout: 20_000 });
  const input = within(dialog).getByRole("textbox", { name: "Search" });
  await user.type(input, "derivative");

  await within(dialog).findByText("Topics", {}, { timeout: 10_000 });
  const hit = within(dialog).getAllByRole("link", { name: /Derivatives/ })[0]!;
  expect(hit).toHaveAttribute("href", "/t/derivative");

  await user.keyboard("{Enter}");
  await waitFor(() => expect(window.location.pathname).toBe("/t/derivative"));
}, 30_000);

test("Escape closes the quick search panel", async () => {
  const user = userEvent.setup();
  renderAt("/so-cong-thuc", <QuickSearch />);

  await user.click(screen.getByRole("button", { name: /Search \(press/ }));
  expect(screen.getByRole("dialog", { name: "Search" })).toBeInTheDocument();

  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog", { name: "Search" })).not.toBeInTheDocument());
});
