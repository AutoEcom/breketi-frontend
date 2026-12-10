"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ConsultBand } from "@/components/pages/ConsultBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconTile } from "@/components/ui/IconTile";
import type { Doctor } from "@/lib/doctors";
import { easePremium, fadeUp, stagger } from "@/lib/motion";
import { doctorJsonLd } from "@/lib/schema";

export function DoctorView({ doctor }: { doctor: Doctor }) {
  return (
    <main>
      <JsonLd data={doctorJsonLd(doctor)} />
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <Portrait src={doctor.image} alt={doctor.imageAlt} />
          <div>
            <p className="text-primary text-xs font-medium tracking-[0.18em] uppercase">
              {doctor.role}
            </p>
            <h1 className="text-text-primary mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl">
              {doctor.name}
            </h1>
            <p className="text-text-secondary mt-5 max-w-xl text-lg leading-relaxed">{doctor.intro}</p>
            <Button href="/kontakti" size="lg" className="mt-8">
              Запази час
            </Button>
          </div>
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="flex items-center gap-4"
          >
            <IconTile name="graduation" />
            <h2 className="text-text-primary font-serif text-4xl tracking-tight sm:text-5xl">
              Образование и квалификации
            </h2>
          </motion.div>
          <GlassCard padding="lg" className="mt-10">
            <ul>
              {doctor.education.map((item) => (
                <li
                  key={`${item.period}-${item.title}`}
                  className="border-glass-border grid gap-2 border-b py-5 last:border-b-0 last:pb-0 first:pt-0 sm:grid-cols-[9.5rem_1fr] sm:gap-8"
                >
                  <p className="text-accent font-serif text-sm italic">{item.period}</p>
                  <div>
                    <p className="text-text-primary text-lg leading-snug font-medium">{item.title}</p>
                    {item.detail ? (
                      <p className="text-text-secondary mt-1 text-sm leading-relaxed">{item.detail}</p>
                    ) : null}
                    {item.topics ? (
                      <ul className="mt-3 grid gap-1.5">
                        {item.topics.map((topic) => (
                          <li key={topic} className="text-text-secondary text-sm leading-relaxed">
                            {topic}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </GlassCard>
        </Container>
      </section>

      <section className="pb-20 md:pb-24">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={stagger}
          >
            <GlassCard padding="lg">
              <motion.div variants={fadeUp} className="max-w-2xl">
                <IconTile name="sparkles" tone="accent" />
                <h2 className="text-text-primary mt-5 font-serif text-4xl tracking-tight">Подход</h2>
                <p className="text-text-secondary mt-4 text-lg leading-relaxed">{doctor.philosophy}</p>
              </motion.div>
            </GlassCard>
          </motion.div>
          <Link href="/za-nas" className="text-primary mt-8 inline-flex text-sm font-medium">
            Към екипа
          </Link>
        </Container>
      </section>

      <ConsultBand
        title="Първият час е разговор."
        text={`С ${doctor.name} виждаш дали пътят е Six Month Smiles, Invisalign или и двете.`}
      />
    </main>
  );
}

function Portrait({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="mx-auto w-full max-w-md"
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: easePremium }}
    >
      <div className="border-glass-border shadow-glass relative aspect-[3/4] overflow-hidden rounded-[1.75rem] border">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 28rem, (min-width: 640px) 28rem, calc(100vw - 2.5rem)"
          className="object-cover object-top"
        />
      </div>
    </motion.div>
  );
}
