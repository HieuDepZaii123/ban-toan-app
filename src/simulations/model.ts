import type { ReactNode } from "react";
import type { Lang } from "../lib/math.ts";
import { fmt, snap } from "../lib/format.ts";
import type { Range } from "../content/params.ts";
import type { Label } from "./catalog.ts";

export type Values = Record<string, number>;
export type Point = [x: number, y: number];
export type Translate = (vi: string, en: string) => string;
export type Format = (value: number, digits?: number) => string;
export type Control = {
  label: Label;
  initial: number;
  bounds: readonly [min: number, max: number, step: number];
  atMost?: (values: Values) => number;
  unit?: string;
  choices?: Label[];
};

export function slider(vi: string, en: string, initial: number, min: number, max: number, step = 1, unit = ""): Control {
  return { label: [vi, en], initial, bounds: [min, max, step], unit };
}

export function choices(vi: string, en: string, options: Label[], initial = 0): Control {
  return { label: [vi, en], initial, bounds: [0, options.length - 1, 1], choices: options };
}

export type Handle = { at: Point; move: (x: number, y: number) => Values; alt?: boolean };
export type Frame = {
  art: ReactNode;
  description: string;
  equation: ReactNode;
  metrics: [label: string, value: string][];
  insight: string;
  reached: boolean;
  handles?: Handle[];
};

type Inputs = Record<string, Control>;
export type Context<Key extends string = string> = {
  get: (key: Key) => number;
  t: Translate;
  f: Format;
  approx: Format;
  seed: number;
};
export type Experiment = {
  question: Label;
  goal: Label;
  hint: Label;
  controls: Inputs;
  sweep: string;
  random?: boolean;
  examples: { label: Label; values: Partial<Values> }[];
  frame: (ctx: Context) => Frame;
};

export function experiment<C extends Inputs>(spec: Omit<Experiment, "controls" | "sweep" | "examples" | "frame"> & {
  controls: C;
  sweep: keyof C & string;
  examples: { label: Label; values: Partial<Record<keyof C, number>> }[];
  frame: (ctx: Context<keyof C & string>) => Frame;
}): Experiment {
  return spec;
}

export function settings(spec: Experiment) {
  const initial: Values = {};
  const ranges: Range = {};
  for (const [key, control] of Object.entries(spec.controls)) {
    initial[key] = control.initial;
    ranges[key] = control.bounds;
  }
  if (spec.random) {
    initial.seed = 42;
    ranges.seed = [0, 0xffffffff, 1];
  }
  return { initial, ranges };
}

// A dependent control (e.g. k in C(n,k)) follows the independent one in the definition.
export function bounds(control: Control, values: Values) {
  const [min, top, step] = control.bounds;
  const max = control.atMost ? Math.min(top, control.atMost(values)) : top;
  return { min, max, step };
}

export function normalize(spec: Experiment, raw: Partial<Values>): Values {
  const values: Values = {};
  for (const [key, control] of Object.entries(spec.controls)) {
    const { min, max, step } = bounds(control, values);
    // Pointer inversion can land just below zero. Keep the same representation as stored JSON.
    const value = snap(raw[key] ?? control.initial, step, min, max);
    values[key] = value === 0 ? 0 : value;
  }
  if (spec.random) values.seed = (raw.seed ?? 42) >>> 0;
  return values;
}

export function formatter(lang: Lang): Format {
  return (value, digits = 2) => {
    const text = fmt(value, digits);
    return lang === "en" ? text.replace(",", ".") : text;
  };
}

export function context(lang: Lang, values: Values): Context {
  const f = formatter(lang);
  return {
    t: (vi, en) => lang === "en" ? en : vi,
    get: (key) => values[key]!,
    seed: values.seed ?? 42,
    f,
    approx: (value, digits = 2) => {
      const rounded = Math.round(value * 10 ** digits) / 10 ** digits;
      const exact = Math.abs(rounded - value) < 1e-10;
      return (exact ? "" : "≈ ") + f(value, digits);
    },
  };
}
