import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";

type PageIntroProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="pt-32 pb-10 md:pt-40 md:pb-14">
      <Container>
        {eyebrow ? (
          <p className="text-primary text-xs font-medium tracking-[0.18em] uppercase">{eyebrow}</p>
        ) : null}
        <h1 className="text-text-primary mt-4 max-w-3xl font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="text-text-secondary mt-5 max-w-2xl text-lg leading-relaxed">{description}</p>
      </Container>
    </section>
  );
}

type PlaceholderBlockProps = {
  title: string;
  text: string;
  children?: ReactNode;
};

export function PlaceholderBlock({ title, text, children }: PlaceholderBlockProps) {
  return (
    <GlassCard padding="lg" className="h-full">
      <h2 className="text-text-primary font-serif text-3xl tracking-tight">{title}</h2>
      <p className="text-text-secondary mt-4 max-w-2xl text-base leading-relaxed">{text}</p>
      {children ? <div className="mt-6">{children}</div> : null}
    </GlassCard>
  );
}
