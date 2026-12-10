"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { fadeUp } from "@/lib/motion";

export function FinalCta() {
  return (
    <section className="pb-24 md:pb-32">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          variants={fadeUp}
        >
          <GlassCard padding="lg" className="px-6 py-14 text-center sm:px-10 md:py-20" glow="lg">
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-text-primary font-serif text-4xl tracking-tight text-balance sm:text-6xl">
                Запазете час за консултация.
              </h2>
              <p className="text-text-secondary mx-auto mt-5 max-w-md text-lg leading-relaxed">
                В Denta Art ще видите коя система е подходяща и какъв е срокът.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button href="/kontakti" size="lg">
                  Запази час
                </Button>
                <Button href="/quiz" size="lg" variant="outline">
                  Започни теста
                </Button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
}
