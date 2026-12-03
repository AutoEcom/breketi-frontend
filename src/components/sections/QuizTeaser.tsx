"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { fadeUp, stagger } from "@/lib/motion";
import { quizSteps } from "@/lib/site";

export function QuizTeaser() {
  return (
    <section id="quiz" className="scroll-mt-28 py-4 pb-20 md:pb-28">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUp}
        >
          <GlassCard padding="lg" className="relative overflow-hidden">
            <div
              aria-hidden
              className="bg-accent absolute -top-24 right-0 h-64 w-64 rounded-full opacity-25 blur-3xl"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <p className="text-primary text-xs font-medium tracking-[0.16em] uppercase">
                  2 минути
                </p>
                <h2 className="text-text-primary mt-4 max-w-lg font-serif text-4xl tracking-tight text-balance sm:text-5xl">
                  Разбери за 2 минути кои брекети са за теб
                </h2>
                <p className="text-text-secondary mt-4 max-w-md text-lg leading-relaxed">
                  Три въпроса. После знаеш дали ти пасват дискретни брекети, алайнери или разговор и
                  за двете.
                </p>
                <Button href="/quiz" size="lg" className="mt-8">
                  Започни теста
                </Button>
              </div>

              <motion.ol
                className="grid gap-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={stagger}
              >
                {quizSteps.map((step) => (
                  <motion.li
                    key={step.index}
                    variants={fadeUp}
                    className="border-glass-border rounded-2xl border bg-white/70 px-5 py-4 dark:bg-white/5"
                  >
                    <p className="text-accent font-serif text-sm italic">{step.index}</p>
                    <p className="text-text-primary mt-1 font-medium">{step.title}</p>
                    <p className="text-text-secondary mt-1 text-sm leading-relaxed">{step.text}</p>
                  </motion.li>
                ))}
              </motion.ol>
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
}
