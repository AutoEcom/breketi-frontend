"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/cn";
import { primaryNav, treatmentLinks } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      const next = window.scrollY > 12;
      setScrolled((current) => (current === next ? current : next));
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 1024) setOpen(false);
    }

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={cn(
        "ease-premium fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "border-glass-border bg-glass border-b shadow-[0_12px_40px_-28px_rgba(15,23,42,0.35)] backdrop-blur-2xl backdrop-saturate-150 dark:shadow-[0_12px_40px_-24px_rgba(0,0,0,0.7)]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" className="shrink-0 rounded-2xl" aria-label="Към началото">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-x-6 lg:flex" aria-label="Основно">
          <NavItem href="/" label="Начало" active={isActive(pathname, "/")} />
          <TreatmentsMenu />
          {primaryNav.slice(1).map((link) => (
            <NavItem
              key={link.href}
              href={link.href}
              label={link.label}
              active={isActive(pathname, link.href)}
            />
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <div className="hidden sm:block">
            <Button href="/kontakti" size="sm">
              Запази час
            </Button>
          </div>
          <button
            type="button"
            className="border-glass-border bg-glass text-text-primary inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border backdrop-blur-xl lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <span className="sr-only">Отвори менюто</span>
            <MenuIcon />
          </button>
        </div>
      </Container>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}

function NavItem({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "ease-premium text-sm font-medium whitespace-nowrap transition-colors duration-500",
        active ? "text-text-primary" : "text-text-secondary hover:text-text-primary",
      )}
    >
      {label}
    </Link>
  );
}

function TreatmentsMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const active = treatmentLinks.some((link) => pathname.startsWith(link.href));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "ease-premium inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-500",
          active || open ? "text-text-primary" : "text-text-secondary hover:text-text-primary",
        )}
      >
        Лечения
        <Chevron open={open} />
      </button>

      <div
        className={cn(
          "absolute top-full left-1/2 z-50 w-64 -translate-x-1/2 pt-3",
          open ? "visible" : "pointer-events-none invisible",
        )}
      >
        <div className="border-glass-border bg-glass rounded-2xl border p-2 shadow-[0_18px_50px_-28px_rgba(15,23,42,0.45)] backdrop-blur-2xl backdrop-saturate-150">
          {treatmentLinks.map((link) => {
            const current = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-500",
                  current
                    ? "text-text-primary bg-white/70 dark:bg-white/10"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/50 dark:hover:bg-white/5",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden
      className={cn("ease-premium transition-transform duration-500", open && "rotate-180")}
    >
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M3 5h12M3 9h12M3 13h12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
