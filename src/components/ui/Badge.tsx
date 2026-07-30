import type { ReactNode } from "react";
import clsx from "clsx";

type Tone = "green" | "gold" | "red" | "gray" | "blue";

const TONE_CLASSES: Record<Tone, string> = {
  green: "bg-emerald-100 text-emerald-800",
  gold: "bg-amber-100 text-amber-800",
  red: "bg-red-100 text-red-700",
  gray: "bg-gray-100 text-gray-700",
  blue: "bg-blue-100 text-blue-700",
};

export function Badge({ tone = "gray", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",
        TONE_CLASSES[tone]
      )}
    >
      {children}
    </span>
  );
}
