"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { fadeUp } from "@/lib/motion";

const frames = [
  {
    label: "Преди",
    note: "Снимката се добавя тук",
    wash: "bg-primary opacity-20",
    line: "border-primary/25",
  },
  {
    label: "След",
    note: "Резултатът се добавя тук",
    wash: "bg-accent opacity-45",
    line: "border-accent/40",
  },
];

export function BeforeAfter() {
  return (
    <section id="results" className="scroll-mt-28 py-4 pb-24 md:pb-32">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <div className="max-w-2xl">
            <Badge>Резултати</Badge>
            <h2 className="text-text-primary mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              Преди и след
            </h2>
            <p className="text-text-secondary mt-4 text-lg leading-relaxed">
              Реални случаи, не обещания. Плъзгачът идва със снимките — рамките вече държат мястото.
            </p>
          </div>

          <GlassCard padding="sm" className="relative mt-10 sm:p-4">
            <div className="grid gap-3 md:grid-cols-2">
              {frames.map((frame) => (
                <div
                  key={frame.label}
                  className="bg-soft relative flex h-80 items-end overflow-hidden rounded-2xl p-6 sm:h-[26rem]"
                >
                  <div className={`absolute inset-0 ${frame.wash}`} aria-hidden />
                  <div
                    className={`absolute inset-5 rounded-2xl border border-dashed ${frame.line}`}
                    aria-hidden
                  />
                  <div className="relative">
                    <p className="text-text-primary font-serif text-5xl tracking-tight">
                      {frame.label}
                    </p>
                    <p className="text-text-secondary mt-1 text-sm">{frame.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pointer-events-none absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
              <div className="border-glass-border bg-glass grid h-14 w-14 place-items-center rounded-full border shadow-2xl shadow-slate-900/10 backdrop-blur-xl">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                  <path
                    d="M6 4 2.5 9 6 14M12 4l3.5 5L12 14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </GlassCard>
          <Button href="/rezultati" variant="outline" className="mt-8">
            Виж резултатите
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
