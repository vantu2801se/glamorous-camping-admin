import type { ReactNode } from "react";
import clsx from "clsx";

type StatCardProps = {
  label: string;
  value: string;
  icon: ReactNode;
  trend?: { value: string; positive: boolean };
  accent?: "green" | "gold" | "blue" | "red";
};

const ACCENT_CLASSES: Record<NonNullable<StatCardProps["accent"]>, string> = {
  green: "bg-brand-green-700 text-white",
  gold: "bg-brand-gold-500 text-white",
  blue: "bg-blue-600 text-white",
  red: "bg-red-500 text-white",
};

export function StatCard({ label, value, icon, trend, accent = "green" }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="mt-1.5 text-2xl font-semibold text-brand-green-950">{value}</p>
        </div>
        <div className={clsx("flex h-11 w-11 items-center justify-center rounded-xl", ACCENT_CLASSES[accent])}>
          {icon}
        </div>
      </div>
      {trend && (
        <p
          className={clsx(
            "mt-3 text-xs font-medium",
            trend.positive ? "text-emerald-600" : "text-red-500"
          )}
        >
          {trend.positive ? "▲" : "▼"} {trend.value} so với kỳ trước
        </p>
      )}
    </div>
  );
}
