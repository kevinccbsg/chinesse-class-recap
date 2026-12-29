import { useState } from "react";
import type { Exercise } from "./exercises";

export const STORAGE_KEY = "zh-practice:v1";

export type Mark = "ok" | "fail";
/** Last result of each exercise, by its model answer. Missing means not tried yet. */
export type Progress = Record<string, Mark | undefined>;

function load(): Progress {
  try {
    return (JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Progress | null) ?? {};
  } catch {
    return {};
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(load);

  const save = (next: Progress) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setProgress(next);
  };

  return {
    progress,
    mark: (exercise: Exercise, result: Mark) => save({ ...progress, [exercise.answer]: result }),
    reset: (exercises: Exercise[]) => {
      const cleared = new Set(exercises.map((e) => e.answer));
      save(Object.fromEntries(Object.entries(progress).filter(([key]) => !cleared.has(key))));
    },
  };
}
