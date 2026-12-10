"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconTile, type IconName } from "@/components/ui/IconTile";
import { fadeUp, stagger } from "@/lib/motion";

const points: { icon: IconName; tone: "primary" | "accent"; title: string; text: string }[] = [
  {
    icon: "eye",
    tone: "primary",
    title: "Крайният резултат, преди старта",
    text: "Виждаш новата усмивка на екрана, преди да е поставен първият алайнер.",
  },
  {
    icon: "scan",
    tone: "accent",
    title: "Бърз и прецизен отпечатък",
    text: "3D сканирането заменя класическата лъжица и дава точна основа за плана.",
  },
  {
    icon: "sparkles",
    tone: "primary",
    title: "Индивидуален план",
    text: "Стъпките са твои. Решаваш, след като ги видиш, не преди това.",
  },
];

export function IteroScan() {
  return (
    <section className="pb-20 md:pb-28">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12"
        >
          <div>
            <motion.p
              variants={fadeUp}
              className="text-primary text-xs font-medium tracking-[0.18em] uppercase"
            >
              iTero
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-text-primary mt-4 max-w-xl font-serif text-4xl tracking-tight text-balance sm:text-5xl"
            >
              Вижте предварително новата си усмивка
            </motion.h2>
            <motion.p variants={fadeUp} className="text-text-secondary mt-4 max-w-xl text-lg leading-relaxed">
              Бързо и прецизно 3D дигитално сканиране и индивидуален план за лечение.
            </motion.p>
            <div className="mt-8 grid gap-4">
              {points.map((point) => (
                <motion.div key={point.title} variants={fadeUp} className="flex gap-4">
                  <IconTile name={point.icon} tone={point.tone} />
                  <div>
                    <h3 className="text-text-primary font-medium">{point.title}</h3>
                    <p className="text-text-secondary mt-1 text-sm leading-relaxed">{point.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div variants={fadeUp}>
            <GlassCard padding="lg" className="mx-auto flex max-w-sm flex-col items-center text-center">
              <div className="border-primary/25 bg-soft grid aspect-square w-full max-w-56 place-items-center rounded-3xl border border-dashed">
                <IconTile name="qr" tone="primary" className="h-14 w-14" />
              </div>
              <p className="text-text-primary mt-6 font-serif text-3xl tracking-tight">QR код</p>
              <p className="text-text-secondary mt-2 text-sm leading-relaxed">
                Кодът на д-р Радева се добавя тук.
              </p>
            </GlassCard>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
