"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { easePremium, fadeUp, stagger } from "@/lib/motion";
import { treatments } from "@/lib/site";
import type { Treatment, TreatmentIcon, TreatmentLogo } from "@/types";

const cardStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.06 },
  },
};

export function TreatmentCards() {
  return (
    <section id="treatments" className="scroll-mt-28 py-4 pb-20 md:pb-28">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="max-w-2xl">
            <Badge>Лечения</Badge>
            <h2 className="text-text-primary mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              Две системи. Един спокоен избор.
            </h2>
            <p className="text-text-secondary mt-4 text-lg leading-relaxed">
              Няма универсални брекети. Тук са двата пътя, с които започваме разговора — фиксиран и
              подвижен.
            </p>
          </motion.div>

          <motion.div
            variants={cardStagger}
            className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8"
          >
            {treatments.map((treatment) => (
              <TreatmentCard key={treatment.id} treatment={treatment} />
            ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

function TreatmentCard({ treatment }: { treatment: Treatment }) {
  return (
    <motion.article
      id={treatment.id}
      variants={fadeUp}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, ease: easePremium }}
      className="group h-full"
    >
      <GlassCard
        blur="2xl"
        padding="lg"
        className="flex h-full flex-col transition-shadow duration-500 group-hover:shadow-[0_32px_70px_-26px_rgba(15,23,42,0.34)] dark:group-hover:shadow-[0_32px_70px_-26px_rgba(0,0,0,0.62)]"
      >
        <div className="flex items-start justify-between gap-4">
          <LogoSlot logo={treatment.logo} />
          <span className="border-primary/15 bg-primary/10 text-primary shrink-0 rounded-full border px-3 py-1 text-xs font-medium">
            {treatment.badge}
          </span>
        </div>

        <h3 className="text-text-primary mt-8 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
          {treatment.title}
        </h3>
        <Subtitle text={treatment.subtitle} />

        <ul className="mt-8 space-y-4">
          {treatment.benefits.map((benefit) => (
            <li key={benefit.text} className="flex items-center gap-3">
              <span className="bg-primary/10 text-primary grid h-10 w-10 shrink-0 place-items-center rounded-2xl">
                <BenefitIcon name={benefit.icon} />
              </span>
              <span className="text-text-primary text-sm leading-relaxed sm:text-base">
                {benefit.text}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-10">
          <Button href={treatment.href} variant="outline" className="w-full sm:w-auto">
            Научи повече
          </Button>
        </div>
      </GlassCard>
    </motion.article>
  );
}

function LogoSlot({ logo }: { logo: TreatmentLogo }) {
  return (
    <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/80 bg-white/75 dark:border-white/10 dark:bg-white/5">
      {logo.src ? (
        <Image
          src={logo.src}
          alt={logo.alt}
          width={32}
          height={32}
          className="h-8 w-8 object-contain"
        />
      ) : (
        <span aria-label={logo.alt} className="text-text-secondary font-serif text-sm tracking-wide">
          {logo.mark}
        </span>
      )}
    </div>
  );
}

function Subtitle({ text }: { text: string }) {
  const parts = text.split("•");

  return (
    <p className="text-text-secondary mt-3 text-sm tracking-wide">
      {parts.map((part, index) => (
        <span key={part}>
          {index > 0 ? (
            <span className="text-accent px-1.5" aria-hidden>
              •
            </span>
          ) : null}
          {part.trim()}
        </span>
      ))}
    </p>
  );
}

function BenefitIcon({ name }: { name: TreatmentIcon }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 18 18",
    fill: "none",
    "aria-hidden": true as const,
  };

  if (name === "clock") {
    return (
      <svg {...common}>
        <circle cx="9" cy="9" r="6.25" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 5.5V9l2.2 1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "spark") {
    return (
      <svg {...common}>
        <path
          d="M9 2.5 10.2 7 14.5 9 10.2 11 9 15.5 7.8 11 3.5 9 7.8 7 9 2.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "wallet") {
    return (
      <svg {...common}>
        <rect
          x="2.5"
          y="4.5"
          width="13"
          height="9.5"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M2.5 7.5h13" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12.2" cy="11" r="0.8" fill="currentColor" />
      </svg>
    );
  }

  if (name === "eye") {
    return (
      <svg {...common}>
        <path
          d="M2 9s2.4-4 7-4 7 4 7 4-2.4 4-7 4-7-4-7-4Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="9" r="1.7" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (name === "feather") {
    return (
      <svg {...common}>
        <path
          d="M13.5 3.5c-3.2 1-6.2 4.2-7.4 8.2L4 14.2l2.4-1.1C10.4 12 13.8 8.8 14.5 5.2c.2-.9-.1-1.5-1-1.7Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M7.2 10.2 11 6.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path
        d="M3 5.5h12M3 9h12M3 12.5h12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="6.5" cy="5.5" r="1.3" fill="currentColor" />
      <circle cx="11.5" cy="9" r="1.3" fill="currentColor" />
      <circle cx="8" cy="12.5" r="1.3" fill="currentColor" />
    </svg>
  );
}
