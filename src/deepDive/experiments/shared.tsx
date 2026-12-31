import { useId, type ReactNode } from "react";
import { snap } from "../../lib/format.ts";

export function Range({
  label,
  value,
  min,
  max,
  step,
  text,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  text: string;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div className="slider">
      <div className="slider-top">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{text}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(max, Math.max(min, value))}
        aria-valuetext={text}
        onChange={(event) => onChange(snap(Number(event.target.value), step, min, max))}
      />
    </div>
  );
}

export function Stats({ children }: { children: ReactNode }) {
  return <dl className="dd-stats">{children}</dl>;
}

export function Stat({ label, children, tone }: { label: ReactNode; children: ReactNode; tone?: "ok" | "warn" | undefined }) {
  return (
    <div className="dd-stat" data-tone={tone}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
