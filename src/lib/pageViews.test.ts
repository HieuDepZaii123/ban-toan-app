import { afterEach, describe, expect, it, vi } from "vitest";
import { pageViewEvent } from "./pageViews.ts";
import { setUsageOff } from "./usage.ts";

describe("pageViewEvent", () => {
  afterEach(() => setUsageOff(false));

  it("bỏ phần sau ? và # khỏi đường dẫn", () => {
    const sent = pageViewEvent({ type: "pageview", url: "https://example.com/tai-khoan?order=abc#key" });
    expect(sent?.url).toBe("https://example.com/tai-khoan");
  });

  it("không gửi khi người dùng tắt đếm ở trang Chính sách", () => {
    setUsageOff(true);
    expect(pageViewEvent({ type: "pageview", url: "https://example.com/" })).toBeNull();
  });

  it("không gửi khi trình duyệt bật Do Not Track", () => {
    vi.stubGlobal("navigator", { ...navigator, doNotTrack: "1" });
    expect(pageViewEvent({ type: "pageview", url: "https://example.com/" })).toBeNull();
  });
});
