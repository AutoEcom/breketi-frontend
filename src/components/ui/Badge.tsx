import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "border-glass-border bg-glass text-primary inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.7rem] font-medium tracking-[0.16em] uppercase shadow-sm backdrop-blur-xl",
        className,
      )}
    >
      <span className="bg-accent h-1.5 w-1.5 rounded-full" aria-hidden />
      {children}
    </span>
  );
}
