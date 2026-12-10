"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { easePremium } from "@/lib/motion";

const pads = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-6 sm:p-8",
  lg: "p-8 sm:p-10",
} as const;

const blurs = {
  xl: "backdrop-blur-xl",
  "2xl": "backdrop-blur-2xl",
} as const;

type GlassCardProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children?: ReactNode;
  padding?: keyof typeof pads;
  blur?: keyof typeof blurs;
  interactive?: boolean;
  glow?: "sm" | "md" | "lg";
};

export function GlassCard({
  className,
  padding = "md",
  blur = "xl",
  interactive = false,
  glow,
  children,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      {...props}
      whileHover={interactive ? { y: -6, scale: 1.012 } : props.whileHover}
      transition={{ duration: 0.45, ease: easePremium }}
      className={cn(
        "border-glass-border bg-glass shadow-glass relative rounded-3xl border backdrop-saturate-150",
        blurs[blur],
        pads[padding],
        className,
      )}
    >
      {glow ? <span aria-hidden className={`card-glow card-glow-${glow}`} /> : null}
      {children}
    </motion.div>
  );
}
