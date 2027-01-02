import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { fakeServer, renderAt } from "../test/render.tsx";
import { activateLicense, LICENSE_KEY } from "./license.ts";
import { TRIAL_RECORD_KEY } from "./trial.ts";
import { rememberSource } from "../lib/source.ts";
import { Upgrade } from "./Upgrade.tsx";

const TRIAL_KEY = `bt_trial_${"a".repeat(43)}`;
const DAY = 86_400_000;

const plans = () => ({
  body: {
    sample: false, lockContent: false,
    plans: [{ id: "month", amount: 49000, days: 30 }, { id: "year", amount: 399000, days: 365 }],
    tiers: [
      { id: "plus", name: "Plus", sellable: true, plans: [{ id: "month", amount: 49000, days: 30 }, { id: "year", amount: 399000, days: 365 }] },
      { id: "pro", name: "Pro", sellable: true, plans: [{ id: "month", amount: 99000, days: 30 }, { id: "year", amount: 799000, days: 365 }] },
      { id: "teacher", name: "Teacher", sellable: true, plans: [{ id: "month", amount: 99000, days: 30 }, { id: "year", amount: 799000, days: 365 }] },
    ],
  },
});
const config = () => ({ body: { ready: true, days: 7, tiers: ["pro", "teacher"] } });

beforeEach(() => {
  setLang("en");
  localStorage.clear();
});

describe("7-day trial", () => {
  test("starts a Pro trial with no card or email and shows the days left", async () => {
    const user = userEvent.setup();
    const ends = Date.now() + 7 * DAY;
    const server = fakeServer({
      "GET /api/premium/plans": () => plans(),
      "GET /api/trial": () => config(),
      "POST /api/trial": (url) => url.searchParams.get("action") === "start"
        ? { body: { key: TRIAL_KEY, tier: "pro", startedAt: Date.now(), endsAt: ends, days: 7 } }
        : { status: 404, body: {} },
      "GET /api/premium/status": () => ({ body: { active: true, premiumUntil: ends, tier: "pro", trial: true } }),
    });
    rememberSource("?utm_source=TikTok");
    rememberSource("?nguon=nhom-fb");
    renderAt("/nang-cap", <Upgrade />);

    expect(await screen.findByText(/No card or email\. After 7 days it simply stops and nothing is charged/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Start the Pro trial" }));

    expect(await screen.findByText("You are trying Pro: 7 days left")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open your study plan" })).toHaveAttribute("href", "/lo-trinh");
    const sent = server.sent("POST /api/trial")[0] as { tier: string; device: string; source?: string };
    expect(sent.tier).toBe("pro");
    expect(sent.source).toBe("tiktok");
    expect(sent.device).toMatch(/^[A-Za-z0-9-]{8,64}$/);
    expect(localStorage.getItem(LICENSE_KEY)).toBe(TRIAL_KEY);
    expect(screen.queryByRole("button", { name: "Start the Pro trial" })).not.toBeInTheDocument();
  });

  test("offers the Teacher trial when the Teacher plan is picked", async () => {
    fakeServer({ "GET /api/premium/plans": () => plans(), "GET /api/trial": () => config() });
    renderAt("/nang-cap?goi=teacher", <Upgrade />);
    expect(await screen.findByRole("button", { name: "Start the Teacher trial" })).toBeInTheDocument();
  });

  test("says the trial has ended on day 7 and offers no second trial", async () => {
    localStorage.setItem(LICENSE_KEY, TRIAL_KEY);
    localStorage.setItem(TRIAL_RECORD_KEY, JSON.stringify({ key: TRIAL_KEY, tier: "pro", endsAt: Date.now() - 1000 }));
    fakeServer({
      "GET /api/premium/plans": () => plans(),
      "GET /api/trial": () => config(),
      "GET /api/premium/status": () => ({ body: { active: false, premiumUntil: Date.now() - 1000, tier: "pro", trial: true } }),
    });
    renderAt("/nang-cap", <Upgrade />);
    expect(await screen.findByText("Your 7-day Pro trial has ended")).toBeInTheDocument();
    expect(screen.getByText(/Your work, knowledge map and mistake log stay on this device/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Start the .* trial/ })).not.toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole("button", { name: "See Pro prices" }));
    expect(await screen.findByText(/99\.000 đ for 30 days/)).toBeInTheDocument();
  });

  test("tells a device that has already had a trial", async () => {
    const user = userEvent.setup();
    fakeServer({
      "GET /api/premium/plans": () => plans(),
      "GET /api/trial": () => config(),
      "POST /api/trial": () => ({ status: 409, body: { error: "used" } }),
    });
    renderAt("/nang-cap", <Upgrade />);
    await user.click(await screen.findByRole("button", { name: "Start the Pro trial" }));
    expect(await screen.findByText("This device has already had a trial. Each device gets one.")).toBeInTheDocument();
    expect(localStorage.getItem(LICENSE_KEY)).toBeNull();
  });

  test("hides the trial when the server cannot keep trials", async () => {
    fakeServer({ "GET /api/premium/plans": () => plans(), "GET /api/trial": () => ({ status: 503, body: { ready: false } }) });
    renderAt("/nang-cap", <Upgrade />);
    expect(await screen.findByText(/49\.000 đ for 30 days/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /trial/ })).not.toBeInTheDocument();
  });

  test("records a purchase made by a device that had a trial", async () => {
    localStorage.setItem(TRIAL_RECORD_KEY, JSON.stringify({ key: TRIAL_KEY, tier: "pro", endsAt: Date.now() - 1000 }));
    const paidKey = `bt_${"p".repeat(40)}`;
    const server = fakeServer({
      "GET /api/premium/status": () => ({ body: { active: true, premiumUntil: Date.now() + 30 * DAY, tier: "pro" } }),
      "POST /api/trial": () => ({ body: { ok: true, recorded: true } }),
    });
    expect(typeof (await activateLicense(paidKey))).toBe("number");
    await waitFor(() => expect(server.sent("POST /api/trial")).toEqual([{ trialKey: TRIAL_KEY, key: paidKey }]));
  });
});
