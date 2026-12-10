"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ConsultBand } from "@/components/pages/ConsultBand";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowField } from "@/components/ui/GlowField";
import { IconTile, type IconName } from "@/components/ui/IconTile";
import { fadeUp, stagger } from "@/lib/motion";

const options: {
  href: string;
  title: string;
  text: string;
  price: string;
  icon: IconName;
  tone: "primary" | "accent";
}[] = [
  {
    href: "/six-month-smiles",
    title: "Six Month Smiles",
    text: "Дискретен път с по-кратък хоризонт. За хора, които искат фиксирана система и ясен срок.",
    price: "3200",
    icon: "smile",
    tone: "primary",
  },
  {
    href: "/invisalign",
    title: "Invisalign",
    text: "Сваляеми алайнери и дигитален план преди първата стъпка. За тихо ежедневие.",
    price: "4400",
    icon: "sparkles",
    tone: "accent",
  },
];

export function PricesView() {
  return (
    <main>
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <Container>
          <p className="text-primary text-xs font-medium tracking-[0.18em] uppercase">Цени</p>
          <h1 className="text-text-primary mt-4 max-w-3xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl">
            Две лечения, две ясни суми
          </h1>
          <p className="text-text-secondary mt-5 max-w-2xl text-lg leading-relaxed">
            Six Month Smiles и Invisalign имат конкретна цена. И двете могат да се платят на вноски
            с 0% лихва.
          </p>
        </Container>
      </section>

      <section className="pb-16 md:pb-20">
        <GlowField>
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
                  <p className="text-text-primary mt-8 font-serif text-5xl tracking-tight">
                    {option.price}
                    <span className="text-text-secondary ml-2 text-2xl">€</span>
                  </p>
                  <Link href={option.href} className="text-primary mt-6 text-sm font-medium">
                    Научи повече
                  </Link>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </Container>
        </GlowField>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <GlassCard padding="lg" className="max-w-3xl">
                <IconTile name="percent" tone="accent" />
                <h2 className="text-text-primary mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
                  На изплащане, с 0% лихва
                </h2>
                <p className="text-text-secondary mt-4 max-w-xl text-lg leading-relaxed">
                  И двете суми могат да се разпределят на вноски, без оскъпяване. Ритъмът се
                  уточнява на консултацията.
                </p>
              </GlassCard>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <ConsultBand
        title="Числото е ясно. Пътят се избира после."
        text="На консултацията виждаш коя система е твоята и как се подрежда плащането."
      />
    </main>
  );
}
