import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type GlowFieldProps = {
  children: ReactNode;
  className?: string;
};

export function GlowField({ children, className }: GlowFieldProps) {
  return (
    <div className={cn("relative", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-x-[8%] top-28 bottom-10 overflow-hidden">
        <div className="bg-primary absolute top-10 left-[8%] h-48 w-48 rounded-full opacity-[0.14] blur-3xl" />
        <div className="bg-accent absolute top-16 right-[8%] h-52 w-52 rounded-full opacity-[0.12] blur-3xl" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
