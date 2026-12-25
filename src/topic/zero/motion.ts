import { useState } from "react";
import { useCalmMotion } from "../../lib/displayPrefs.ts";
import { useTicker } from "./kit.ts";

/** Chuyển động tự chạy: pha đi từ 0 tới 1 rồi lặp lại. Tắt sẵn khi người dùng chọn giảm chuyển động (và trong jsdom). */
export function useLoop(ms = 50, speed = 0.012) {
  const calm = useCalmMotion();
  const [phase, setPhase] = useState(0.1);
  const [running, setRunning] = useState(() => !calm && !/jsdom/i.test(navigator.userAgent));
  // Pause automatic playback on a preference change. An explicit Play must still work.
  const [previousCalm, setPreviousCalm] = useState(calm);
  if (previousCalm !== calm) {
    setPreviousCalm(calm);
    if (calm) setRunning(false);
  }
  useTicker(running, ms, () => setPhase((p) => (p + speed) % 1));
  return { phase, setPhase, running, setRunning };
}

/** Dao động mượt giữa 0 và 1 theo pha. */
export const wave = (phase: number) => 0.5 - 0.5 * Math.cos(2 * Math.PI * phase);
