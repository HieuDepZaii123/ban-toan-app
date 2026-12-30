import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { fakeServer, renderAt } from "../test/render.tsx";
import { activateLicense, LICENSE_KEY } from "./license.ts";
import { Upgrade } from "./Upgrade.tsx";

const allOpen = { wallet: true, qr: true, bank: true, crypto: { "tron-usdt": true } };

function plans(open: unknown = allOpen) {
  return {
    body: {
      sample: false,
      lockContent: false,
      plans: [
        { id: "month", amount: 49000, days: 30 },
        { id: "year", amount: 399000, days: 365 },
      ],
      crypto: { chains: [{ id: "tron-usdt", sample: false }] },
      open,
    },
  };
}

function order(status: "pending" | "paid", extra: Record<string, unknown> = {}) {
  return {
    body: {
      orderId: "ord_1",
      plan: "year",
      method: "wallet",
      amount: 399000,
      status,
      transferCode: "BT1",
      expiresAt: Date.now() + 15 * 60_000,
      licenseKey: null,
      premiumUntil: null,
      payUrl: "https://pay.example/ord_1",
      ...extra,
    },
  };
}

beforeEach(() => setLang("en"));

describe("Upgrade", () => {
  test("creates an order for the picked plan and shows it waiting for payment", async () => {
    const user = userEvent.setup();
    const server = fakeServer({
      "GET /api/premium/plans": () => plans(),
      "POST /api/premium/create": () => order("pending"),
      "GET /api/premium/status": () => order("pending"),
    });
    renderAt("/nang-cap", <Upgrade />);

    expect(await screen.findByText(/399\.000 đ for 365 days/)).toBeInTheDocument();
    const pay = screen.getByRole("button", { name: "Create the payment" });
    await user.click(screen.getByRole("radio", { name: /One year/ }));
    await user.type(screen.getByRole("textbox", { name: "Email for the Plus license" }), "hs@example.com");
    expect(pay).toBeDisabled();

    await user.click(screen.getByRole("radio", { name: /I am 18 or older/ }));
    await user.click(screen.getByRole("checkbox", { name: /I have read the policy/ }));
    await user.click(pay);

    expect(await screen.findByText(/Waiting for payment/)).toBeInTheDocument();
    expect(server.sent("POST /api/premium/create")[0]).toMatchObject({ buyer: "adult", email: "hs@example.com", plan: "year", method: "wallet" });
    expect(server.fetch.mock.calls.find(([url]) => url === "/api/premium/create")?.[1])
      .toMatchObject({ credentials: "same-origin", cache: "no-store", redirect: "error" });
    expect(window.location.search).toBe("?orderId=ord_1");
    expect(screen.getByRole("link", { name: "Open MoMo" })).toHaveAttribute("href", "https://pay.example/ord_1");
  });

  test("asks a buyer under 16 to hand over to a parent", async () => {
    const user = userEvent.setup();
    const server = fakeServer({ "GET /api/premium/plans": () => plans() });
    renderAt("/nang-cap", <Upgrade />);
    const pay = await screen.findByRole("button", { name: "Create the payment" });
    await user.type(screen.getByRole("textbox", { name: "Email for the Plus license" }), "hs@example.com");
    await user.click(screen.getByRole("checkbox", { name: /I have read the policy/ }));
    expect(pay).toBeDisabled();
    await user.click(screen.getByRole("radio", { name: "I am under 16" }));
    expect(screen.getByText(/Hand the device to a parent/)).toBeInTheDocument();
    expect(pay).toBeDisabled();
    expect(screen.getByRole("radio", { name: /Crypto/ })).toBeDisabled();
    await user.click(screen.getByRole("radio", { name: /I am 16 or 17/ }));
    expect(pay).toBeEnabled();
    expect(server.sent("POST /api/premium/create")).toHaveLength(0);
  });

  test("keeps the license key on this device once the order is paid", async () => {
    fakeServer({
      "GET /api/premium/plans": () => plans(),
      "GET /api/premium/status": (url) => !url.searchParams.has("orderId")
        ? { body: { active: true, premiumUntil: Date.now() + 86_400_000 } }
        : order("paid", { licenseKey: "bt_abcdefghijklmnop" }),
    });
    renderAt("/nang-cap?orderId=ord_1", <Upgrade />);

    expect(await screen.findByText("Paid. Plus is on.")).toBeInTheDocument();
    expect(screen.getByText("bt_abcdefghijklmnop")).toBeInTheDocument();
    expect(localStorage.getItem(LICENSE_KEY)).toBe("bt_abcdefghijklmnop");
  });

  test("uses the authorization header only and never follows a redirect with the key", async () => {
    const key = "bt_abcdefghijklmnop";
    const server = fakeServer({
      "GET /api/premium/status": () => ({ body: { active: true, premiumUntil: Date.now() + 100_000 } }),
    });
    expect(await activateLicense(key)).toEqual(expect.any(Number));
    const [input, init] = server.fetch.mock.calls[0]!;
    expect(input).toBe("/api/premium/status");
    expect(new Headers(init?.headers).get("authorization")).toBe("Bearer " + key);
    expect(init).toMatchObject({ cache: "no-store", redirect: "error", credentials: "omit" });
  });

  test("a missing receipt or another order must not show a key or payment links", async () => {
    fakeServer({
      "GET /api/premium/plans": () => plans(),
      "GET /api/premium/status": () => ({ status: 403, body: { error: "order_access" } }),
    });
    renderAt("/nang-cap?orderId=ord_1", <Upgrade />);
    expect(await screen.findByRole("alert")).toHaveTextContent("do not pay again");
    expect(screen.queryByRole("link", { name: "Open MoMo" })).not.toBeInTheDocument();
    expect(localStorage.getItem(LICENSE_KEY)).toBeNull();
  });

  test("an order for another ID does not activate Plus", async () => {
    const server = fakeServer({
      "GET /api/premium/plans": () => plans(),
      "GET /api/premium/status": () => order("paid", { orderId: "ord_2", licenseKey: "bt_abcdefghijklmnop" }),
    });
    renderAt("/nang-cap?orderId=ord_1", <Upgrade />);
    expect(await screen.findByRole("alert")).toHaveTextContent("original browser");
    expect(localStorage.getItem(LICENSE_KEY)).toBeNull();
    expect(server.fetch.mock.calls.some(([input]) => String(input).includes("license="))).toBe(false);
  });

  test("pending data never displays or saves an activation key", async () => {
    fakeServer({
      "GET /api/premium/plans": () => plans(),
      "GET /api/premium/status": () => order("pending", { licenseKey: "bt_abcdefghijklmnop" }),
    });
    renderAt("/nang-cap?orderId=ord_1", <Upgrade />);
    expect(await screen.findByText(/Waiting for payment/)).toBeInTheDocument();
    expect(screen.queryByText("bt_abcdefghijklmnop")).toBeNull();
    expect(localStorage.getItem(LICENSE_KEY)).toBeNull();
  });

  test("refunds do not display payment instructions", async () => {
    fakeServer({
      "GET /api/premium/plans": () => plans(),
      "GET /api/premium/status": () => order("paid", { status: "refunded" }),
    });
    renderAt("/nang-cap?orderId=ord_1", <Upgrade />);
    expect(await screen.findByText(/Refunded. This key/)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Open MoMo" })).not.toBeInTheDocument();
    expect(localStorage.getItem(LICENSE_KEY)).toBeNull();
  });

  test("says payments are not open and blocks checkout when no method takes money", async () => {
    const user = userEvent.setup();
    fakeServer({
      "GET /api/premium/plans": () => plans({ wallet: false, qr: false, bank: false, crypto: { "tron-usdt": false } }),
    });
    renderAt("/nang-cap", <Upgrade />);

    expect(await screen.findByRole("status")).toHaveTextContent("Payments are being set up");
    await user.click(screen.getByRole("radio", { name: /I am 18 or older/ }));
    await user.click(screen.getByRole("checkbox", { name: /I have read the policy/ }));
    expect(screen.getByRole("button", { name: "Create the payment" })).toBeDisabled();
    expect(screen.getByRole("radio", { name: /MoMo wallet/ })).toBeDisabled();
  });

  test("shows the server's reason when an order is refused", async () => {
    const user = userEvent.setup();
    fakeServer({
      "GET /api/premium/plans": () => plans(),
      "POST /api/premium/create": () => ({ status: 400, body: { message: "That email does not look right." } }),
    });
    renderAt("/nang-cap", <Upgrade />);

    await screen.findByText(/399\.000 đ for 365 days/);
    await user.type(screen.getByRole("textbox", { name: "Email for the Plus license" }), "hs@example.com");
    await user.click(screen.getByRole("radio", { name: /I am 18 or older/ }));
    await user.click(screen.getByRole("checkbox", { name: /I have read the policy/ }));
    await user.click(screen.getByRole("button", { name: "Create the payment" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("That email does not look right.");
    expect(window.location.search).toBe("");
  });

  test("says when the price list cannot load", async () => {
    fakeServer({ "GET /api/premium/plans": () => ({ status: 503, body: {} }) });
    renderAt("/nang-cap", <Upgrade />);

    expect(await screen.findByText("The price list did not load.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Create the payment" })).toBeDisabled();
  });

  test("puts graduation-exam revision first, inside Plus", async () => {
    fakeServer({ "GET /api/premium/plans": () => plans() });
    renderAt("/nang-cap", <Upgrade />);

    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings[0]).toBe("Revise for the graduation exam");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Upgrade Bàn Toán");
    expect(screen.getByRole("link", { name: "Mock exams in the graduation-exam format" })).toHaveAttribute("href", "/thi-thu");
    expect(screen.getByText(/not official Ministry papers/)).toBeInTheDocument();
    await screen.findByRole("button", { name: "Create the payment" });
  });

  test("lists only benefits the app really has", async () => {
    fakeServer({ "GET /api/premium/plans": () => plans() });
    renderAt("/nang-cap", <Upgrade />);

    await screen.findByRole("button", { name: "Create the payment" });
    for (const promise of ["No ads", "Early access to new content", "Priority engineer support", "Personal study tracker", "High-quality PDF export", "24/7 tutor via messaging"]) {
      expect(screen.queryByText(promise)).toBeNull();
    }
    expect(screen.getByText("Photo of a problem")).toBeInTheDocument();
    expect(screen.getByText("Full worked solutions")).toBeInTheDocument();
    expect(screen.getByText("Print mock papers")).toBeInTheDocument();
    expect(screen.getAllByText("Weak-topic focus papers").length).toBeGreaterThan(0);
  });

  test("rejects a malformed license key without asking the server", async () => {
    const user = userEvent.setup();
    const server = fakeServer({ "GET /api/premium/plans": () => plans() });
    renderAt("/nang-cap", <Upgrade />);

    await user.type(screen.getByRole("textbox", { name: "Already have a key?" }), "not-a-key");
    await user.click(screen.getByRole("button", { name: "Activate" }));

    expect(await screen.findByText("The key is wrong, expired or refunded.")).toBeInTheDocument();
    // Trang chỉ hỏi bảng giá và việc dùng thử; mã sai không được gửi đi kiểm tra.
    await waitFor(() => expect(server.fetch.mock.calls.map(([url]) => String(url).split("?")[0]).sort()).toEqual(["/api/premium/plans", "/api/trial"]));
    expect(localStorage.getItem(LICENSE_KEY)).toBeNull();
  });
});
