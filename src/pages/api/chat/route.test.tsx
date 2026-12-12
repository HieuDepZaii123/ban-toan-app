import { afterEach, expect, test, vi } from "vitest";
import handler from "./route.ts";
import type { ApiResponse } from "../types.ts";
vi.mock("../../../../server/chat/free.ts", () => ({
  freeCandidates: () => [
    { id: "first", baseURL: "https://first.invalid", apiKey: "test", model: "test" },
    { id: "second", baseURL: "https://second.invalid", apiKey: "test", model: "test" },
  ],
}));
afterEach(() => vi.useRealTimers());

test("awaits failed providers before falling back and clears request timers", async () => {
  vi.useFakeTimers();
  vi.spyOn(console, "error").mockImplementation(() => {});
  const fetchMock = vi.fn().mockRejectedValueOnce(new Error("unavailable"))
    .mockResolvedValueOnce({ ok: true, json: async () => ({ choices: [{ message: { content: "x = 5" } }] }) });
  vi.stubGlobal("fetch", fetchMock);
  const json = vi.fn();
  const res: ApiResponse = { status: vi.fn(() => res), json };
  await handler({ body: { question: "2x = 10" }, query: {} }, res);
  expect(fetchMock).toHaveBeenCalledTimes(2);
  expect(json).toHaveBeenCalledWith(expect.objectContaining({ response: "x = 5", provider: "second" }));
  expect(vi.getTimerCount()).toBe(0);
});
