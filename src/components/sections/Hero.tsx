"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { easePremium, fadeUp, stagger } from "@/lib/motion";

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-16 md:pt-40 md:pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-primary absolute top-10 left-[8%] h-64 w-64 rounded-full opacity-20 blur-3xl" />
        <div className="bg-accent absolute top-24 right-[4%] h-72 w-72 rounded-full opacity-30 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <motion.div
            className="lg:col-span-7"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <Badge>Дискретна ортодонтия</Badge>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="text-text-primary mt-7 max-w-3xl font-serif text-[3.55rem] leading-[0.88] font-normal tracking-[-0.055em] sm:text-7xl lg:text-[5.85rem]"
            >
              <span className="block text-[0.72em] tracking-[-0.045em]">Дискретна</span>
              <span className="text-primary mt-1 block italic">усмивка.</span>
              <span className="text-text-secondary mt-6 flex items-center gap-3 font-serif text-lg leading-none font-normal tracking-normal italic sm:text-[1.65rem]">
                <span className="bg-accent inline-block h-px w-10 not-italic" aria-hidden />
                без дълго чакане
              </span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-text-secondary mt-6 text-[0.95rem] tracking-[0.04em]"
            >
              <span>Six Month Smiles</span>
              <span className="text-accent px-2.5" aria-hidden>
                •
              </span>
              <span>Invisalign</span>
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-text-secondary mt-5 max-w-xl text-lg leading-relaxed"
            >
              Six Month Smiles или Invisalign. Избираш, след като видиш плана — не преди това.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <Button href="/kontakti" size="lg">
                Запази час
              </Button>
              <Button href="#treatments" size="lg" variant="secondary">
                Виж леченията
              </Button>
            </motion.div>
          </motion.div>

          <PlanCard />
        </div>
      </Container>
    </section>
  );
}

function PlanCard() {
  const reduce = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const lift = useMotionValue(0);
  const rotateX = useTransform(pointerY, [-140, 140], [3.2, -3.2]);
  const rotateY = useTransform(pointerX, [-140, 140], [-3.2, 3.2]);

  function onMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left - rect.width / 2);
    pointerY.set(event.clientY - rect.top - rect.height / 2);
  }

  function onMouseEnter() {
    if (reduce) return;
    animate(lift, -8, { duration: 0.55, ease: easePremium });
  }

  function onMouseLeave() {
    animate(lift, 0, { duration: 0.55, ease: easePremium });
    animate(pointerX, 0, { duration: 0.55, ease: easePremium });
    animate(pointerY, 0, { duration: 0.55, ease: easePremium });
  }

  return (
    <motion.div
      className="relative lg:col-span-5"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.12, ease: easePremium }}
    >
      <div style={{ perspective: 1100 }}>
        <motion.div
          onMouseEnter={onMouseEnter}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          style={reduce ? undefined : { y: lift, rotateX, rotateY }}
        >
          <GlassCard blur="2xl" padding="lg">
            <p className="text-text-secondary text-[0.68rem] font-medium tracking-[0.22em] uppercase">
              Твоят план
            </p>
            <p className="text-text-primary mt-5 font-serif text-4xl tracking-[-0.03em] sm:text-[2.75rem]">
              Six Month Smiles
            </p>
            <p className="text-text-secondary mt-3 text-sm tracking-wide">
              Средно 6 месеца
              <span className="text-accent px-2" aria-hidden>
                •
              </span>
              Дискретни брекети
            </p>

            <div className="mt-8 flex items-end gap-4">
              <p className="text-primary font-serif text-7xl leading-none tracking-[-0.04em] sm:text-8xl">
                6
              </p>
              <p className="text-text-secondary max-w-[12rem] pb-2 text-sm leading-relaxed">
                месеца, в които усмивката се подрежда тихо
              </p>
            </div>

            <div className="border-glass-border mt-8 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)] gap-x-6 border-t pt-6">
              <div>
                <p className="text-text-secondary text-[0.68rem] tracking-[0.16em] uppercase">
                  Следваща стъпка
                </p>
                <p className="text-text-primary mt-2 font-serif text-lg tracking-tight">
                  <span className="text-accent mr-1.5 font-sans" aria-hidden>
                    →
                  </span>
                  Консултация
                </p>
              </div>
              <div>
                <p className="text-text-secondary text-[0.68rem] tracking-[0.16em] uppercase">
                  Усещане
                </p>
                <p className="text-text-primary mt-2 font-serif text-lg tracking-tight">
                  <span className="text-accent mr-1.5 font-sans" aria-hidden>
                    →
                  </span>
                  Леко и предвидимо
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
