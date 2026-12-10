"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { fadeUp, stagger } from "@/lib/motion";

const steps = [
  {
    index: "01",
    title: "Консултация",
    text: "Преглед на усмивката и захапката. Казваме коя система е подходяща.",
  },
  {
    index: "02",
    title: "План",
    text: "Срок, етапи и цена преди началото. За Invisalign планът се вижда и на екрана.",
  },
  {
    index: "03",
    title: "Резултат",
    text: "Подредена усмивка и ретейнер, който я задържа.",
  },
];

export function HowItWorks() {
  return (
    <section id="proces" className="scroll-mt-28 py-4 pb-20 md:pb-28">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="max-w-2xl">
            <Badge>Как работи</Badge>
            <h2 className="text-text-primary mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              Три стъпки до резултата.
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <motion.div key={step.index} variants={fadeUp}>
                <GlassCard padding="lg" className="h-full">
                  <p className="text-accent font-serif text-sm italic">{step.index}</p>
                  <h3 className="text-text-primary mt-3 font-serif text-3xl tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary mt-3 leading-relaxed">{step.text}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
