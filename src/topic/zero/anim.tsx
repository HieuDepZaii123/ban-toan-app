import { Buttons } from "./widgets.tsx";

export function PlayButtons({ running, setRunning, tt }: { running: boolean; setRunning: (v: boolean) => void; tt: (vi: string, en: string) => string }) {
  return (
    <Buttons>
      <button type="button" className="text-btn" onClick={() => setRunning(!running)}>{running ? tt("Dừng", "Pause") : tt("Chạy", "Play")}</button>
    </Buttons>
  );
}
