import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";

export function GoogleReviews() {
  return (
    <section id="otzivi" aria-labelledby="reviews-heading" className="scroll-mt-28 pb-20 md:pb-28">
      <Container>
        <Badge>Отзиви</Badge>
        <h2
          id="reviews-heading"
          className="text-text-primary mt-5 max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl"
        >
          Какво казват пациентите
        </h2>
        <p className="text-text-secondary mt-4 max-w-2xl text-lg leading-relaxed">
          Тук ще застанат реалните отзиви от Google. Мястото е запазено, без примерни цитати и без
          измислена оценка.
        </p>
        <GlassCard padding="lg" className="mt-10">
          <p className="text-text-secondary text-xs font-medium tracking-[0.18em] uppercase">
            Google Reviews
          </p>
          <p className="text-text-primary mt-4 font-serif text-3xl tracking-tight">
            Слотът за отзиви е готов.
          </p>
          <p className="text-text-secondary mt-3 max-w-xl text-base leading-relaxed">
            Когато профилът се свърже, тук ще се появят имената, текстът и оценките така, както са
            публикувани в Google.
          </p>
        </GlassCard>
      </Container>
    </section>
  );
}
