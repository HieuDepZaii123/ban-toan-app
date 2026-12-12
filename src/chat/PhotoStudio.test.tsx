// @vitest-environment jsdom
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PhotoStudio } from "./PhotoStudio.tsx";

vi.mock("../ui/useLang.ts", () => ({ useLang: () => "en" }));
vi.mock("./photo.ts", async (importOriginal) => ({
  ...await importOriginal<typeof import("./photo.ts")>(),
  toCanvas: () => document.createElement("canvas"),
  renderCrop: () => null,
}));

const originalDevices = Object.getOwnPropertyDescriptor(navigator, "mediaDevices");
const originalHidden = Object.getOwnPropertyDescriptor(document, "hidden");
function media(torch = true) {
  const track = Object.assign(new EventTarget(), { stop: vi.fn(), getCapabilities: () => ({ torch }), applyConstraints: vi.fn(async (_constraints: MediaTrackConstraints) => {}) });
  const otherTrack = { stop: vi.fn() };
  const stream = { getTracks: () => [track, otherTrack], getVideoTracks: () => [track] } as unknown as MediaStream;
  return { track, otherTrack, stream };
}
function devices(getUserMedia: ReturnType<typeof vi.fn>) {
  Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: {
    getUserMedia, enumerateDevices: vi.fn(async () => [{ kind: "videoinput" }, { kind: "videoinput" }]),
  } });
}
function studio() {
  const onDone = vi.fn();
  function OpenStudio() {
    const [open, setOpen] = useState(true);
    return open
      ? <PhotoStudio start={{ kind: "camera" }} onDone={onDone} onClose={() => setOpen(false)} />
      : null;
  }
  return render(<OpenStudio />);
}
beforeEach(() => {
  Object.defineProperty(document, "hidden", { configurable: true, value: false });
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  if (originalDevices) Object.defineProperty(navigator, "mediaDevices", originalDevices);
  else Reflect.deleteProperty(navigator, "mediaDevices");
  if (originalHidden) Object.defineProperty(document, "hidden", originalHidden);
  else Reflect.deleteProperty(document, "hidden");
});
describe("camera lifecycle", () => {
  test("offers a saved picture when the API is absent", async () => {
    Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: undefined });
    studio();
    expect(await screen.findByText("Choose a saved picture")).toBeTruthy();
  });
  test.each(["NotAllowedError", "SecurityError"])("offers the saved-picture picker after %s", async (name) => {
    devices(vi.fn().mockRejectedValue(new DOMException("denied", name)));
    studio();

    expect(await screen.findByText(/Camera access was refused/)).toBeInTheDocument();
    const input = screen.getByRole("dialog").querySelector<HTMLInputElement>('input[type="file"]')!;
    const openPicker = vi.spyOn(input, "click").mockImplementation(() => {});
    fireEvent.click(screen.getByRole("button", { name: "Choose a saved picture" }));
    expect(openPicker).toHaveBeenCalledOnce();
  });
  test("switches rear → front → rear, then closes and releases every track", async () => {
    const rear = media(), front = media(false), nextRear = media();
    const get = vi.fn().mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(front.stream).mockResolvedValueOnce(nextRear.stream);
    devices(get);
    studio();
    const facing = (ideal: string) => ({
      video: expect.objectContaining({ facingMode: { ideal } }),
      audio: false,
    });
    const video = screen.getByLabelText<HTMLVideoElement>("Camera viewfinder");
    const switchButton = await screen.findByRole("button", { name: "Switch" });
    expect(get).toHaveBeenNthCalledWith(1, facing("environment"));
    fireEvent.click(switchButton);
    await waitFor(() => expect(video.srcObject).toBe(front.stream));
    expect(get).toHaveBeenNthCalledWith(2, facing("user"));
    expect(rear.track.stop).toHaveBeenCalledOnce();
    expect(rear.otherTrack.stop).toHaveBeenCalledOnce();
    expect(rear.track.stop.mock.invocationCallOrder[0]).toBeLessThan(get.mock.invocationCallOrder[1]!);
    expect(screen.queryByRole("button", { name: "Light" })).not.toBeInTheDocument();
    fireEvent.click(switchButton);
    await waitFor(() => expect(video.srcObject).toBe(nextRear.stream));
    expect(get).toHaveBeenNthCalledWith(3, facing("environment"));
    expect(front.track.stop).toHaveBeenCalledOnce();
    expect(front.otherTrack.stop).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(nextRear.track.stop).toHaveBeenCalledOnce();
    expect(nextRear.otherTrack.stop).toHaveBeenCalledOnce();
    expect(video.srcObject).toBeNull();
  });
  test("applies torch constraints and ignores stale completion after switching", async () => {
    const rear = media(), front = media();
    let resolve!: () => void;
    rear.track.applyConstraints.mockImplementation(() => new Promise<void>(r => { resolve = r; }));
    devices(vi.fn().mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(front.stream));
    studio();
    fireEvent.click(await screen.findByRole("button", { name: "Light" }));
    await waitFor(() => expect(rear.track.applyConstraints).toHaveBeenCalledWith({ advanced: [{ torch: true }] }));
    fireEvent.click(await screen.findByRole("button", { name: "Switch" }));
    await act(async () => { resolve(); });
    expect((await screen.findByRole("button", { name: "Light" })).getAttribute("aria-pressed")).toBe("false");
  });
  test("toggles torch on and off", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    const light = await screen.findByRole("button", { name: "Light" });
    fireEvent.click(light);
    await waitFor(() => expect(light.getAttribute("aria-pressed")).toBe("true"));
    fireEvent.click(light);
    await waitFor(() => expect(light.getAttribute("aria-pressed")).toBe("false"));
    expect(rear.track.applyConstraints).toHaveBeenLastCalledWith({ advanced: [{ torch: false }] });
  });
  test("cancels pending capture on unmount", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    const view = studio();
    await screen.findByRole("button", { name: "Light" });
    const video = screen.getByLabelText("Camera viewfinder");
    Object.defineProperties(video, { videoWidth: { value: 640 }, videoHeight: { value: 480 } });
    fireEvent.loadedData(video);
    vi.useFakeTimers();
    try {
      fireEvent.click(screen.getByRole("button", { name: "Take photo" }));
      expect((screen.getByRole("button", { name: "Take photo" }) as HTMLButtonElement).disabled).toBe(true);
      view.unmount();
      expect(vi.getTimerCount()).toBe(0);
      expect(rear.track.stop).toHaveBeenCalledTimes(1);
    } finally { vi.useRealTimers(); }
  });
  test("stops a stream returned after unmount", async () => {
    const late = media();
    let resolve!: (stream: MediaStream) => void;
    const get = vi.fn(() => new Promise<MediaStream>(r => { resolve = r; }));
    devices(get);
    const view = studio();
    await waitFor(() => expect(get).toHaveBeenCalled());
    view.unmount();
    await act(async () => { resolve(late.stream); });
    expect(late.track.stop).toHaveBeenCalledTimes(1);
  });
  test("reports torch failure without changing the pressed state", async () => {
    const rear = media();
    rear.track.applyConstraints.mockRejectedValueOnce(new Error("unsupported"));
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    const light = await screen.findByRole("button", { name: "Light" });
    fireEvent.click(light);
    expect(await screen.findByText("Could not change the camera light.")).toBeTruthy();
    expect(light.getAttribute("aria-pressed")).toBe("false");
  });
  test("releases interrupted camera and offers the library", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    await screen.findByRole("button", { name: "Light" });
    const video = screen.getByLabelText<HTMLVideoElement>("Camera viewfinder");
    act(() => { rear.track.dispatchEvent(new Event("ended")); });
    expect(await screen.findByText("Choose a saved picture")).toBeInTheDocument();
    expect(rear.track.stop).toHaveBeenCalledOnce();
    expect(rear.otherTrack.stop).toHaveBeenCalledOnce();
    expect(video.srcObject).toBeNull();
  });
  test("reopens camera after returning to the page", async () => {
    const rear = media(), resumed = media();
    const get = vi.fn().mockResolvedValueOnce(rear.stream).mockResolvedValueOnce(resumed.stream);
    devices(get);
    const view = studio();
    await screen.findByRole("button", { name: "Light" });
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    fireEvent(document, new Event("visibilitychange"));
    await waitFor(() => expect(rear.track.stop).toHaveBeenCalledTimes(1));
    Object.defineProperty(document, "hidden", { configurable: true, value: false });
    fireEvent(document, new Event("visibilitychange"));
    await screen.findByRole("button", { name: "Light" });
    expect(get).toHaveBeenCalledTimes(2);
    view.unmount();
    expect(resumed.track.stop).toHaveBeenCalledTimes(1);
  });
  test("releases camera when the page is hidden", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    await screen.findByRole("button", { name: "Light" });
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    fireEvent(document, new Event("visibilitychange"));
    await waitFor(() => expect(rear.track.stop).toHaveBeenCalledTimes(1));
  });
  test("releases camera after taking a photo", async () => {
    const rear = media();
    devices(vi.fn().mockResolvedValue(rear.stream));
    studio();
    const video = screen.getByLabelText<HTMLVideoElement>("Camera viewfinder");
    const shutter = screen.getByRole("button", { name: "Take photo" });
    await screen.findByRole("button", { name: "Light" });
    expect(shutter).toBeDisabled();
    Object.defineProperties(video, { videoWidth: { value: 640 }, videoHeight: { value: 480 } });
    fireEvent.loadedData(video);
    expect(shutter).toBeEnabled();
    fireEvent.click(shutter);
    expect(await screen.findByRole("button", { name: "Retake" })).toBeInTheDocument();
    expect(rear.track.stop).toHaveBeenCalledOnce();
    expect(rear.otherTrack.stop).toHaveBeenCalledOnce();
    expect(video.srcObject).toBeNull();
  });
});
