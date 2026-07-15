import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

type BadgeTone = "neutral" | "success" | "warning" | "danger";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
};

export function Badge({
  className,
  tone = "neutral",
  ...props
}: BadgeProps) {
  const tones: Record<BadgeTone, string> = {
    neutral: "bg-accent-soft text-accent-strong",
    success: "bg-emerald-50 text-success dark:bg-emerald-950/40",
    warning: "bg-amber-100 text-warning dark:bg-amber-950/50",
    danger: "bg-red-100 text-danger dark:bg-red-950/50",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-1 text-[10px] font-bold",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
