import { snap } from "../lib/format.ts";
import type { ModelLesson } from "./scienceModels.ts";

export type ModelWork = {
  value: number;
  mcq: number | null;
  tf: Record<number, boolean>;
  tfChecked: boolean;
  typed: string;
  shortChecked: boolean;
  updated: number;
};

function key(lesson: ModelLesson) {
  return "ban-toan:science:model:v1:" + lesson.id;
}

export function emptyWork(lesson: ModelLesson): ModelWork {
  return { value: lesson.slider.initial, mcq: null, tf: {}, tfChecked: false, typed: "", shortChecked: false, updated: 0 };
}

export function readWork(lesson: ModelLesson): ModelWork {
  const work = emptyWork(lesson);
  try {
    const raw = localStorage.getItem(key(lesson));
    if (!raw) return work;
    const data: Partial<ModelWork> | null = JSON.parse(raw);
    if (!data || !Number.isSafeInteger(data.updated) || !data.updated || data.updated < 0) return work;
    const { min, max, step } = lesson.slider;
    if (typeof data.value === "number" && data.value >= min && data.value <= max) {
      work.value = snap(data.value, step, min, max);
    }
    if (typeof data.mcq === "number" && Number.isInteger(data.mcq) && lesson.mcq.options[data.mcq] !== undefined) {
      work.mcq = data.mcq;
    }
    lesson.tf.items.forEach((_, index) => {
      const answer = data.tf?.[index];
      if (typeof answer === "boolean") work.tf[index] = answer;
    });
    work.tfChecked = data.tfChecked === true && Object.keys(work.tf).length === lesson.tf.items.length;
    if (typeof data.typed === "string" && data.typed.length <= 32) work.typed = data.typed;
    work.shortChecked = data.shortChecked === true && work.typed.trim() !== "";
    work.updated = data.updated;
  } catch { /* A blocked store or broken entry must not prevent practice. */ }
  return work;
}

export function saveWork(lesson: ModelLesson, work: ModelWork) {
  try {
    if (work.updated) localStorage.setItem(key(lesson), JSON.stringify(work));
    else localStorage.removeItem(key(lesson));
    return true;
  } catch { return false; }
}

// Recompute from the current key rather than trusting a stored grade.
export function modelScore(lesson: ModelLesson, work: ModelWork) {
  const typed = work.typed.replace(/\s/g, "").replace(",", ".").replace("−", "-");
  const shortRight = /^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(typed) && Math.abs(Number(typed) - lesson.short.answer) < 1e-9;
  const tfRight = work.tfChecked ? lesson.tf.items.filter((item, i) => work.tf[i] === item.truth).length : 0;
  const right = Number(work.mcq === lesson.mcq.answer) + tfRight + Number(work.shortChecked && shortRight);
  const total = 2 + lesson.tf.items.length;
  return { right, total, complete: right === total, tfRight, shortRight };
}
