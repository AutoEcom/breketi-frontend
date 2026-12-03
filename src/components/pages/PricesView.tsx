"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ConsultBand } from "@/components/pages/ConsultBand";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconTile, type IconName } from "@/components/ui/IconTile";
import { fadeUp, stagger } from "@/lib/motion";

const options: {
  href: string;
  title: string;
  text: string;
  icon: IconName;
  tone: "primary" | "accent";
}[] = [
  {
    href: "/six-month-smiles",
    title: "Six Month Smiles",
    text: "Дискретен път с по-кратък хоризонт. За хора, които искат фиксирана система и ясен срок.",
    icon: "smile",
    tone: "primary",
  },
  {
    href: "/invisalign",
    title: "Invisalign",
    text: "Сваляеми алайнери и дигитален план преди първата стъпка. За тихо ежедневие.",
    icon: "sparkles",
    tone: "accent",
  },
];

const finance = [
  {
    icon: "calendar" as const,
    title: "Вноски след плана",
    text: "Говорим за разсрочено плащане, когато вече се вижда лечението. Не преди това.",
  },
  {
    icon: "wallet" as const,
    title: "Без обща схема",
    text: "Условията се казват в кабинета. На сайта няма примерни проценти.",
  },
];

export function PricesView() {
  return (
    <main>
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <Container>
          <p className="text-primary text-xs font-medium tracking-[0.18em] uppercase">Цени</p>
          <h1 className="text-text-primary mt-4 max-w-3xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl">
            Цената идва след плана
          </h1>
          <p className="text-text-secondary mt-5 max-w-2xl text-lg leading-relaxed">
            Две системи, две различни усещания. Сумата се казва, когато видим твоя случай.
          </p>
        </Container>
      </section>

      <section className="pb-16 md:pb-20">
        <Container>
          <motion.div
            className="grid gap-5 lg:grid-cols-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={stagger}
          >
            {options.map((option) => (
              <motion.div key={option.href} variants={fadeUp}>
                <GlassCard padding="lg" className="flex h-full flex-col">
                  <IconTile name={option.icon} tone={option.tone} />
                  <h2 className="text-text-primary mt-6 font-serif text-4xl tracking-tight">
                    {option.title}
                  </h2>
                  <p className="text-text-secondary mt-4 leading-relaxed">{option.text}</p>
                  <p className="text-text-primary mt-8 font-serif text-2xl tracking-tight">
                    Цената се определя след консултация
                  </p>
                  <Link href={option.href} className="text-primary mt-6 text-sm font-medium">
                    Научи повече
                  </Link>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="max-w-2xl">
              <h2 className="text-text-primary font-serif text-4xl tracking-tight sm:text-5xl">
                Разсрочено плащане
              </h2>
              <p className="text-text-secondary mt-4 text-lg leading-relaxed">
                Ако планът е ясен, можем да говорим за вноски. Схемата не се публикува предварително.
              </p>
            </motion.div>
            <motion.div
              className="mt-10 grid gap-5 md:grid-cols-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
            >
              {finance.map((item) => (
                <motion.div key={item.title} variants={fadeUp}>
                  <GlassCard padding="lg" className="h-full">
                    <IconTile name={item.icon} tone="primary" />
                    <h3 className="text-text-primary mt-5 font-serif text-2xl tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary mt-3 leading-relaxed">{item.text}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <ConsultBand
        title="Сумата се казва на консултацията."
        text="Идваш, виждаш плана и чуваш цената спокойно. После решаваш."
      />
    </main>
  );
}
