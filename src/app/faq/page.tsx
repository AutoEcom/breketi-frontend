import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Въпроси",
  "Чести въпроси за брекети, алайнери и първата визита. Отговорите се попълват от клиниката.",
  "/faq",
);

const questions = [
  "Колко време трае първата консултация?",
  "Боли ли поставянето?",
  "Мога ли да избера между Six Month Smiles и Invisalign?",
  "Как се поддържа хигиената по време на лечението?",
];

export default function FaqPage() {
  return (
    <main>
      <PageIntro
        eyebrow="FAQ"
        title="Чести въпроси"
        description="Въпросите са подредени. Отговорите чакат точния текст, за да не стоят измислени обещания."
      />
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-4">
          {questions.map((question) => (
            <GlassCard key={question} padding="md">
              <h2 className="text-text-primary font-serif text-2xl tracking-tight">{question}</h2>
              <p className="text-text-secondary mt-3 leading-relaxed">Отговорът се попълва тук.</p>
            </GlassCard>
          ))}
        </Container>
      </section>
    </main>
  );
}
