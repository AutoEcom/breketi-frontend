"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { ConsultBand } from "@/components/pages/ConsultBand";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconTile, type IconName } from "@/components/ui/IconTile";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { fadeUp, stagger } from "@/lib/motion";

export type ServicePoint = {
  title: string;
  text: string;
};

export type ServiceBenefit = ServicePoint & {
  icon: IconName;
  tone?: "primary" | "accent";
};

export type ServiceContent = {
  eyebrow: string;
  title: string;
  line: string;
  description: string;
  compareHref: string;
  compareLabel: string;
  fitIntro: string;
  fit: ServicePoint[];
  processTitle: string;
  processIntro: string;
  steps: ServicePoint[];
  benefits: ServiceBenefit[];
  ctaTitle: string;
  ctaText: string;
};

export function ServiceView(content: ServiceContent) {
  const line = content.line.split("•").map((part) => part.trim());

  return (
    <main>
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className="text-primary text-xs font-medium tracking-[0.18em] uppercase">
              {content.eyebrow}
            </p>
            <h1 className="text-text-primary mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl">
              {content.title}
            </h1>
            <p className="text-text-secondary mt-5 text-sm tracking-[0.04em]">
              {line.map((part, index) => (
                <span key={part}>
                  {index > 0 ? (
                    <span className="text-accent px-2.5" aria-hidden>
                      •
                    </span>
                  ) : null}
                  {part}
                </span>
              ))}
            </p>
            <p className="text-text-secondary mt-5 max-w-xl text-lg leading-relaxed">
              {content.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/kontakti" size="lg">
                Запази час
              </Button>
              <Button href={content.compareHref} size="lg" variant="outline">
                {content.compareLabel}
              </Button>
            </div>
          </div>
          <PhotoSlot className="min-h-80 sm:min-h-[28rem]" />
        </Container>
      </section>

      <Section title="За кого е подходящо" intro={content.fitIntro} className="grid gap-5 md:grid-cols-3">
          {content.fit.map((item) => (
            <motion.div key={item.title} variants={fadeUp}>
              <GlassCard padding="lg" className="h-full">
                <IconTile name="check" tone="accent" />
                <h3 className="text-text-primary mt-5 font-serif text-2xl tracking-tight">{item.title}</h3>
                <p className="text-text-secondary mt-3 leading-relaxed">{item.text}</p>
              </GlassCard>
            </motion.div>
          ))}
      </Section>

      <Section title={content.processTitle} intro={content.processIntro} className="grid gap-5 md:grid-cols-2">
          {content.steps.map((step, index) => (
            <motion.div key={step.title} variants={fadeUp}>
              <GlassCard padding="lg" className="h-full">
                <p className="text-accent font-serif text-sm italic">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-text-primary mt-3 font-serif text-3xl tracking-tight">{step.title}</h3>
                <p className="text-text-secondary mt-3 leading-relaxed">{step.text}</p>
              </GlassCard>
            </motion.div>
          ))}
      </Section>

      <Section
        title="Предимства"
        intro="Какво се променя в ежедневието ти."
        className="grid gap-5 sm:grid-cols-2"
      >
          {content.benefits.map((benefit) => (
            <motion.div key={benefit.title} variants={fadeUp}>
              <GlassCard padding="lg" className="h-full">
                <IconTile name={benefit.icon} tone={benefit.tone ?? "primary"} />
                <h3 className="text-text-primary mt-5 font-serif text-2xl tracking-tight">
                  {benefit.title}
                </h3>
                <p className="text-text-secondary mt-3 leading-relaxed">{benefit.text}</p>
              </GlassCard>
            </motion.div>
          ))}
      </Section>

      <ConsultBand title={content.ctaTitle} text={content.ctaText} />
    </main>
  );
}

function Section({
  title,
  intro,
  children,
  className,
}: {
  title: string;
  intro: string;
  children: ReactNode;
  className: string;
}) {
  return (
    <section className="pb-20 md:pb-28">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="max-w-2xl"
        >
          <h2 className="text-text-primary font-serif text-4xl tracking-tight sm:text-5xl">{title}</h2>
          <p className="text-text-secondary mt-4 text-lg leading-relaxed">{intro}</p>
        </motion.div>
        <motion.div
          className={`mt-10 ${className}`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          {children}
        </motion.div>
      </Container>
    </section>
  );
}
