import { PageIntro } from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { pageMeta } from "@/lib/seo";
import { quizSteps } from "@/lib/site";

export const metadata = pageMeta(
  "Тест",
  "Кратък тест, който подрежда Six Month Smiles и Invisalign преди първата визита. Въпросите се включват след това.",
  "/quiz",
);

export default function QuizPage() {
  return (
    <main>
      <PageIntro
        eyebrow="2 минути"
        title="Кои брекети са за теб"
        description="Три кратки стъпки. Самите въпроси се включват после — сега страницата държи посоката."
      />
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-5 md:grid-cols-3">
          {quizSteps.map((step) => (
            <GlassCard key={step.index} padding="lg">
              <p className="text-accent font-serif text-sm italic">{step.index}</p>
              <h2 className="text-text-primary mt-3 font-serif text-3xl tracking-tight">{step.title}</h2>
              <p className="text-text-secondary mt-3 leading-relaxed">{step.text}</p>
            </GlassCard>
          ))}
        </Container>
        <Container className="mt-8">
          <Button href="/kontakti">Запази час</Button>
        </Container>
      </section>
    </main>
  );
}
