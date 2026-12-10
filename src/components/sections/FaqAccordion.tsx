"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ChevronDown from "lucide-react/icons/chevron-down";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import { easePremium, fadeUp } from "@/lib/motion";

export type FaqItem = {
  question: string;
  answer: string;
};

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <section id="vuprosi" className="scroll-mt-28 pb-20 md:pb-28">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="flex items-center gap-4"
        >
          <IconTile name="help" />
          <h2 className="text-text-primary font-serif text-4xl tracking-tight sm:text-5xl">Въпроси</h2>
        </motion.div>

        <GlassCard padding="none" className="mt-10 overflow-hidden">
          {items.map((item, index) => {
            const isOpen = open === index;
            const panelId = `faq-panel-${index}`;

            return (
              <div key={item.question} className="border-glass-border border-b last:border-b-0">
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left sm:px-8"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="text-text-primary font-serif text-xl tracking-tight sm:text-2xl">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden
                    className={cn(
                      "text-primary ease-premium shrink-0 transition-transform duration-500",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { height: 0, opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0.01 : 0.45, ease: easePremium }}
                      className="overflow-hidden"
                    >
                      <p className="text-text-secondary max-w-3xl px-6 pb-6 text-base leading-relaxed sm:px-8">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </GlassCard>
      </Container>
    </section>
  );
}
