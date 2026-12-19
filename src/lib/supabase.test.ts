import { expect, test, vi } from "vitest";
import { mirrorDrill } from "./supabase.ts";

const { upsert, device } = vi.hoisted(() => ({ upsert: vi.fn(), device: vi.fn() }));
vi.mock("./device.ts", () => ({ deviceId: device }));
vi.mock("@supabase/supabase-js", () => ({ createClient: () => ({ from: () => ({ upsert }) }) }));

test("without a browser ID the drill stays local, never writing to a shared fallback row", async () => {
  device.mockReturnValue("");
  mirrorDrill({ example: 2 }, 1);
  await new Promise(resolve => setTimeout(resolve, 0));
  expect(upsert).not.toHaveBeenCalled();
  device.mockReturnValue("browser-123");
  mirrorDrill({ example: 1 }, 2);
  await vi.waitFor(() => expect(upsert).toHaveBeenCalledTimes(1));
  expect(upsert).toHaveBeenCalledWith(expect.objectContaining({ device_id: "browser-123", picks: { example: 1 }, at: 2 }));
});
