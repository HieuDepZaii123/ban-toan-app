import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, expect, test, vi } from "vitest";
import { RouteProvider } from "../lib/route.tsx";
import { NewsletterSignup } from "./NewsletterSignup.tsx";

const inRoute = (node: ReactNode) => render(<RouteProvider>{node}</RouteProvider>);

afterEach(() => {
  vi.unstubAllGlobals();
});

test("the consent box starts unticked and the button waits for email, role and consent", async () => {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({ status: "subscribed" }), { status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
  inRoute(<NewsletterSignup source="phu-huynh" />);

  const consent = screen.getByRole("checkbox") as HTMLInputElement;
  const button = screen.getByRole("button", { name: "Đăng ký nhận tin" }) as HTMLButtonElement;
  expect(consent.checked).toBe(false);
  expect(button.disabled).toBe(true);
  expect(screen.queryByLabelText(/dưới 18/i)).toBeNull();
  expect(screen.getByText(/nhờ bố mẹ đăng ký/)).toBeTruthy();

  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "me@example.vn" } });
  fireEvent.click(screen.getByLabelText("Phụ huynh"));
  expect(button.disabled).toBe(true);
  fireEvent.click(consent);
  expect(button.disabled).toBe(false);

  fireEvent.click(button);
  expect(await screen.findByText(/Đã ghi nhận/)).toBeTruthy();
  expect(fetchMock).toHaveBeenCalledTimes(1);
  const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
  expect(url).toBe("/api/newsletter");
  expect(JSON.parse(String(init.body))).toEqual({ action: "subscribe", email: "me@example.vn", role: "parent", consent: true, source: "phu-huynh" });
});

test("a server refusal shows its message and keeps the form", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ error: "email", message: "Email chưa đúng." }), { status: 400 })));
  inRoute(<NewsletterSignup source="lop-hoc" />);
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "x" } });
  fireEvent.click(screen.getByLabelText("Giáo viên"));
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.click(screen.getByRole("button", { name: "Đăng ký nhận tin" }));
  expect(await screen.findByText("Email chưa đúng.")).toBeTruthy();
  expect(screen.getByRole("checkbox")).toBeTruthy();
});
