import { afterEach, describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import { renderAt } from "../test/render.tsx";
import { resetAuthClientForTest } from "../account/auth.ts";
import { AccountPage } from "./AccountPage.tsx";

describe("AccountPage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    resetAuthClientForTest();
  });

  it("says sign-in is off when the server has no Supabase project", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ ready: false })));
    renderAt("/tai-khoan", <AccountPage />);
    expect(await screen.findByText(/Đăng nhập chưa bật|Sign-in is not switched on/)).toBeTruthy();
    expect(screen.getByText(/Tài khoản không bắt buộc|An account is optional/)).toBeTruthy();
  });
});
