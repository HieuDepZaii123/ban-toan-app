import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { StudyPlayer } from "./StudyPlayer.tsx";
import { STUDY_PREFS_KEY } from "./logic.ts";

test("changing tracks keeps volume and hiding the last one stops playback", () => {
  setLang("en");
  localStorage.setItem("bt-study-open", "1");
  localStorage.setItem(STUDY_PREFS_KEY, JSON.stringify({ categoryId: "nen", trackId: "on-nau", volume: 28 }));
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  const { container } = render(<StudyPlayer />);
  const video = () => container.querySelector("video")!;
  expect(video().volume).toBeCloseTo(0.28);
  fireEvent.play(video());
  fireEvent.click(screen.getByRole("button", { name: "Light rain" }));
  expect(video()).toHaveAccessibleName("Light rain");
  expect(video().volume).toBeCloseTo(0.28);
  expect(play).toHaveBeenCalledTimes(1);

  for (const name of ["Brown noise", "Sea waves", "Light rain"]) {
    fireEvent.click(screen.getByRole("button", { name: "Delete " + name }));
  }
  expect(pause).toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Play music" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Undo" }));
  expect(screen.getByRole("button", { name: "Play music" })).toBeEnabled();
  expect(play).toHaveBeenCalledTimes(1);
});
