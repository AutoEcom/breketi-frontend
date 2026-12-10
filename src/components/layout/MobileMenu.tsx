"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { easePremium } from "@/lib/motion";
import { primaryNav, secondaryNav, treatmentLinks } from "@/lib/site";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const home = primaryNav[0];
  const rest = primaryNav.slice(1);

  return (
    <AnimatePresence>
      {open ? (
        <motion.button
          key="overlay"
          type="button"
          aria-label="Затвори менюто"
          className="bg-dark/25 fixed inset-0 z-[70] cursor-pointer backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: easePremium }}
          onClick={onClose}
        />
      ) : null}
      {open ? (
        <motion.aside
          key="panel"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Меню"
          className="border-glass-border bg-glass fixed inset-y-0 right-0 z-[80] flex w-[min(100%,22rem)] flex-col rounded-l-3xl border-l p-6 shadow-2xl shadow-slate-900/10 backdrop-blur-xl"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.5, ease: easePremium }}
        >
          <div className="flex items-center justify-between">
            <p className="text-text-secondary text-sm font-medium tracking-[0.16em] uppercase">
              Меню
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="border-glass-border text-text-primary inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border"
              aria-label="Затвори менюто"
            >
              <CloseIcon />
            </button>
          </div>

          <nav className="mt-8 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto">
            {home ? (
              <MenuLink
                href={home.href}
                label={home.label}
                active={isActive(pathname, home.href)}
                onClose={onClose}
              />
            ) : null}
            <p className="text-text-secondary px-3 pt-4 pb-1 text-xs font-medium tracking-[0.16em] uppercase">
              Брекети
            </p>
            {treatmentLinks.map((link) => (
              <MenuLink
                key={link.href}
                href={link.href}
                label={link.label}
                active={isActive(pathname, link.href)}
                onClose={onClose}
              />
            ))}
            {rest.map((link) => (
              <MenuLink
                key={link.href}
                href={link.href}
                label={link.label}
                active={isActive(pathname, link.href)}
                onClose={onClose}
              />
            ))}

            <p className="text-text-secondary px-3 pt-6 pb-1 text-xs font-medium tracking-[0.16em] uppercase">
              Още
            </p>
            {secondaryNav.map((link) => (
              <MenuLink
                key={link.href}
                href={link.href}
                label={link.label}
                active={isActive(pathname, link.href)}
                onClose={onClose}
                quiet
              />
            ))}
          </nav>

          <div className="pt-6">
            <Button href="/kontakti" size="lg" className="w-full" onClick={onClose}>
              Запази час
            </Button>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

function MenuLink({
  href,
  label,
  active,
  onClose,
  quiet = false,
}: {
  href: string;
  label: string;
  active: boolean;
  onClose: () => void;
  quiet?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClose}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-2xl px-3 tracking-tight transition-colors duration-500",
        quiet ? "py-2 text-lg" : "py-2.5 font-serif text-2xl",
        active ? "text-primary" : "text-text-primary hover:text-primary",
      )}
    >
      {label}
    </Link>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M3 3l10 10M13 3 3 13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
