import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { fakeServer, renderAt } from "../test/render.tsx";
import { ReferPage } from "./ReferPage.tsx";

beforeEach(() => {
  localStorage.clear();
  setLang("en");
});

test("opens a referral code only after the visitor says they are an adult", async () => {
  const user = userEvent.setup();
  const server = fakeServer({
    "POST /api/premium/affiliate": () => ({ body: { code: "ABCD2345", rateBps: 1000, visits: 0, ordersPending: 0, ordersPaid: 0, commissionAccrued: 0, commissionApproved: 0 } }),
  });
  renderAt("/gioi-thieu-ban-be", <ReferPage />);
  const open = screen.getByRole("button", { name: "Open my referral link" });
  expect(open).toBeDisabled();
  expect(server.sent("POST /api/premium/affiliate")).toHaveLength(0);
  await user.click(screen.getByRole("checkbox", { name: "I am 18 or older." }));
  await user.click(open);
  expect(await screen.findByText(/ABCD2345\./)).toBeInTheDocument();
  expect(server.sent("POST /api/premium/affiliate")[0]).toMatchObject({ action: "stats", adult: true });
});
