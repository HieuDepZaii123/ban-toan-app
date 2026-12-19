import { beforeEach, expect, test, vi } from "vitest";

const { upsert, device } = vi.hoisted(() => ({ upsert: vi.fn(), device: vi.fn() }));
vi.mock("./device.ts", () => ({ deviceId: device }));
vi.mock("@supabase/supabase-js", () => ({ createClient: () => ({ from: () => ({ upsert }) }) }));

beforeEach(() => {
  vi.resetModules();
  upsert.mockReset().mockResolvedValue({ error: null });
  device.mockReset();
  vi.stubEnv("VITE_SUPABASE_URL", "");
  vi.stubEnv("VITE_SUPABASE_ANON_KEY", "");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_KEY", "");
});

test("a browser ID alone cannot trigger sync without a configured project", async () => {
  device.mockReturnValue("browser-123");
  const { mirrorDrill } = await import("./supabase.ts");
  mirrorDrill({ example: 2 }, 1);
  await new Promise(resolve => setTimeout(resolve, 0));
  expect(upsert).not.toHaveBeenCalled();
});

test("without a browser ID the drill stays local, never writing to a shared fallback row", async () => {
  vi.stubEnv("VITE_SUPABASE_URL", "https://drill.example");
  vi.stubEnv("VITE_SUPABASE_ANON_KEY", "test-anon");
  const { mirrorDrill } = await import("./supabase.ts");
  device.mockReturnValue("");
  mirrorDrill({ example: 2 }, 1);
  await new Promise(resolve => setTimeout(resolve, 0));
  expect(upsert).not.toHaveBeenCalled();
  device.mockReturnValue("browser-123");
  mirrorDrill({ example: 1 }, 2);
  await vi.waitFor(() => expect(upsert).toHaveBeenCalledTimes(1));
  expect(upsert).toHaveBeenCalledWith(expect.objectContaining({ device_id: "browser-123", picks: { example: 1 }, at: 2 }));
});

test("a linked public project syncs to the current device only", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://linked.example");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_KEY", "sb_publishable_test");
  device.mockReturnValue("browser-456");
  const { mirrorDrill } = await import("./supabase.ts");
  mirrorDrill({ example: 3 }, 4);
  await vi.waitFor(() => expect(upsert).toHaveBeenCalledTimes(1));
  expect(upsert).toHaveBeenCalledWith(expect.objectContaining({ device_id: "browser-456", picks: { example: 3 }, at: 4 }));
});
