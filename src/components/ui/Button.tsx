"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { easePremium } from "@/lib/motion";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClass: Record<Variant, string> = {
  primary: "bg-primary text-white shadow-xl shadow-primary/20 hover:bg-primary-hover",
  secondary:
    "border border-accent/35 bg-accent/10 text-text-primary shadow-lg shadow-accent/10 hover:bg-accent/20",
  outline:
    "border border-primary/20 bg-glass text-primary shadow-lg shadow-slate-900/5 hover:border-primary/45 hover:bg-primary/5",
  ghost: "bg-transparent text-text-primary hover:bg-primary/5",
};

const sizeClass: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children?: ReactNode;
};

type ButtonProps = CommonProps &
  Omit<HTMLMotionProps<"button">, "children" | "className"> & {
    href?: undefined;
  };

type LinkProps = CommonProps &
  Omit<HTMLMotionProps<"a">, "children" | "className" | "href"> & {
    href: string;
  };

const motionSettings = {
  whileHover: { scale: 1.03 },
  whileTap: { scale: 0.98 },
  transition: { duration: 0.4, ease: easePremium },
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps | LinkProps) {
  const classes = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl font-medium tracking-tight select-none",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClass[variant],
    sizeClass[size],
    className,
  );

  if ("href" in props && typeof props.href === "string") {
    return (
      <motion.a className={classes} {...motionSettings} {...props}>
        {children}
      </motion.a>
    );
  }

  const buttonProps = props as ButtonProps;

  return (
    <motion.button
      className={classes}
      type={buttonProps.type ?? "button"}
      {...motionSettings}
      {...buttonProps}
    >
      {children}
    </motion.button>
  );
}
