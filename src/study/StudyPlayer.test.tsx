import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { STUDY_PREFS_KEY } from "./logic.ts";
import { openMusic } from "../ui/events.ts";
import { StudyPlayer } from "./StudyPlayer.tsx";

const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const player = () => document.querySelector("video")!;
const starts: { title: string | null; volume: number }[] = [];

beforeEach(() => {
  setLang("en");
  localStorage.setItem("bt-study-open", "1");
  starts.length = 0;
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(async function (this: HTMLMediaElement) {
    starts.push({ title: this.getAttribute("aria-label"), volume: this.volume });
    fireEvent.play(this);
  });
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
});

function finish() {
  const el = player();
  Object.defineProperty(el, "ended", { configurable: true, value: true });
  fireEvent.pause(el);
  fireEvent.ended(el);
}

test.each([0, 17, 40, 100])("applies volume %i before starting each track and after restoring the queue", (volume) => {
  const view = render(<StudyPlayer />);
  fireEvent.change(screen.getByRole("slider"), { target: { value: String(volume) } });
  click("Play music");
  click("Next track");
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "hoa-am" } });
  expect(starts.map((item) => item.volume)).toEqual([volume / 100, volume / 100, volume / 100]);
  expect(player().volume).toBe(volume / 100);
  click("Delete Slow C major");
  click("Delete Soft A minor");
  click("Delete I–V–vi–IV loop");
  expect(screen.getByRole("button", { name: "Play music" })).toBeDisabled();
  const count = starts.length;
  click("Restore list");
  expect(player().volume).toBe(volume / 100);
  expect(starts).toHaveLength(count);
  view.unmount();
  render(<StudyPlayer />);
  expect(player().volume).toBe(volume / 100);
  expect(JSON.parse(localStorage.getItem(STUDY_PREFS_KEY)!).volume).toBe(volume);
});

test("continues through a natural pause/ended pair and stops at the end without repeat", () => {
  render(<StudyPlayer />);
  click("Play music");
  finish();
  expect(starts.at(-1)?.title).toBe("Light rain");
  finish();
  expect(starts.at(-1)?.title).toBe("Sea waves");
  finish();
  expect(starts).toHaveLength(3);
  expect(screen.getByRole("button", { name: "Play music" })).toBeEnabled();
});

test("repeats the list or a single track, but respects a manual pause and slider changes", () => {
  render(<StudyPlayer />);
  click("Sea waves");
  click("No repeat");
  click("Play music");
  finish();
  expect(starts.at(-1)?.title).toBe("Brown noise");
  click("Repeat all");
  player().currentTime = 17;
  finish();
  expect(player().currentTime).toBe(0);
  expect(starts.map((item) => item.title)).toEqual(["Sea waves", "Brown noise", "Brown noise"]);
  fireEvent.change(screen.getByRole("slider"), { target: { value: "23" } });
  expect(player().volume).toBe(0.23);
  click("Pause music");
  click("Next track");
  expect(player()).toHaveAttribute("aria-label", "Light rain");
  expect(starts).toHaveLength(3);
});

test("a delayed rejection from a replaced video does not stop the next track", async () => {
  let reject!: (error: Error) => void;
  vi.mocked(HTMLMediaElement.prototype.play).mockImplementationOnce(() => new Promise<void>((_, fail) => { reject = fail; }));
  render(<StudyPlayer />);
  click("Play music");
  click("Next track");
  await act(async () => reject(new Error("old source")));
  expect(starts.at(-1)?.title).toBe("Light rain");
  expect(screen.getByRole("button", { name: "Pause music" })).toHaveAttribute("aria-pressed", "true");
});

test("an error or an empty genre cancels playback until the user restarts", () => {
  render(<StudyPlayer />);
  click("Play music");
  fireEvent.error(player().querySelector("source[type='video/mp4']")!);
  expect(screen.getByText(/This track could not play/)).toBeInTheDocument();
  click("Next track");
  expect(screen.queryByText(/This track could not play/)).toBeNull();
  expect(starts).toHaveLength(1);
  click("Delete Brown noise");
  click("Delete Light rain");
  click("Delete Sea waves");
  const genre = screen.getByRole("combobox");
  fireEvent.change(genre, { target: { value: "hoa-am" } });
  click("Play music");
  fireEvent.change(genre, { target: { value: "nen" } });
  expect(screen.getByRole("button", { name: "Play music" })).toBeDisabled();
  click("Undo");
  expect(starts).toHaveLength(2);
  expect(player().volume).toBe(0.4);
});

test("keeps the page clear when idle and stops playback from the music bar", () => {
  localStorage.removeItem("bt-study-open");
  const view = render(<StudyPlayer />);
  const bar = screen.getByRole("region", { name: "Study music" });
  expect(bar).toHaveClass("is-idle");
  expect(document.documentElement.dataset.music).toBe("off");
  act(() => openMusic());
  expect(bar).not.toHaveClass("is-idle");
  click("Play music");
  click("Close music");
  expect(document.documentElement.dataset.music).toBe("on");
  expect(screen.getByRole("button", { name: "Pause music" })).toBeInTheDocument();
  click("Stop music and hide the bar");
  expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
  expect(bar).toHaveClass("is-idle");
  expect(document.documentElement.dataset.music).toBe("off");
  view.unmount();
  expect(document.documentElement.dataset.music).toBeUndefined();
});
