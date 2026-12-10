"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { doctors } from "@/lib/doctors";
import { fadeUp, stagger } from "@/lib/motion";

export function WhyBreketi() {
  return (
    <section className="py-4 pb-20 md:pb-28">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUp}
        >
          <GlassCard padding="lg" glow="lg">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <Badge>Екип</Badge>
                <h2 className="text-text-primary mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
                  Защо Breketi
                </h2>
                <p className="text-text-secondary mt-4 max-w-xl text-lg leading-relaxed">
                  Breketi е ортодонтията на Denta Art. Двама лекари водят Six Month Smiles и
                  Invisalign — от първия разговор до готовата усмивка.
                </p>
              </div>

              <motion.ul
                className="grid gap-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={stagger}
              >
                {doctors.map((doctor) => (
                  <motion.li key={doctor.slug} variants={fadeUp}>
                    <Link
                      href={doctor.path}
                      className="border-glass-border hover:border-primary/30 block rounded-2xl border bg-white/70 px-5 py-4 transition-colors duration-500 dark:bg-white/5"
                    >
                      <p className="text-text-primary font-serif text-2xl tracking-tight">
                        {doctor.name}
                      </p>
                      <p className="text-text-secondary mt-1 text-sm">{doctor.role}</p>
                    </Link>
                  </motion.li>
                ))}
                <motion.li variants={fadeUp}>
                  <Link href="/za-nas" className="text-primary px-1 text-sm font-medium">
                    Към екипа
                  </Link>
                </motion.li>
              </motion.ul>
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
}
