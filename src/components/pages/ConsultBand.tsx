"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { fadeUp } from "@/lib/motion";

type ConsultBandProps = {
  title: string;
  text: string;
};

export function ConsultBand({ title, text }: ConsultBandProps) {
  return (
    <section className="pb-24 md:pb-32">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          variants={fadeUp}
        >
          <GlassCard padding="lg" className="relative overflow-hidden px-6 py-14 text-center sm:px-10 md:py-16">
            <div
              aria-hidden
              className="bg-primary absolute -top-28 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full opacity-20 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-text-primary font-serif text-4xl tracking-tight text-balance sm:text-5xl">
                {title}
              </h2>
              <p className="text-text-secondary mx-auto mt-4 max-w-md text-lg leading-relaxed">{text}</p>
              <Button href="/kontakti" size="lg" className="mt-8">
                Запази час
              </Button>
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
}
