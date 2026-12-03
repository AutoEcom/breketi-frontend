"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/cn";
import { fadeUp, stagger } from "@/lib/motion";
import { trustItems } from "@/lib/site";

export function TrustBar() {
  return (
    <section aria-label="Накратко" className="pb-20 md:pb-28">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={stagger}
        >
          <GlassCard padding="none" className="grid overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-4 px-6 py-7 sm:px-8"
            >
              <div className="bg-soft text-primary grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-serif text-xl">
                G
              </div>
              <div>
                <p className="text-text-secondary text-xs font-medium tracking-[0.16em] uppercase">
                  Google
                </p>
                <p className="text-text-primary mt-1 font-serif text-2xl tracking-tight">
                  Оценката се появява тук
                </p>
                <p className="text-text-secondary mt-1 text-sm">Без примерна цифра, докато профилът се свърже.</p>
              </div>
            </motion.div>

            <div className="border-glass-border grid grid-cols-3 border-t lg:border-t-0 lg:border-l">
              {trustItems.map((item, index) => (
                <motion.div
                  key={item.value}
                  variants={fadeUp}
                  className={cn("px-4 py-7 sm:px-6", index > 0 && "border-glass-border border-l")}
                >
                  <p className="text-text-primary font-serif text-2xl tracking-tight sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="text-text-secondary mt-2 text-sm leading-relaxed">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
}
