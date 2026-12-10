import { PageIntro } from "@/components/layout/PageIntro";
import { ConsultBand } from "@/components/pages/ConsultBand";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Въпроси",
  "Чести въпроси за Six Month Smiles, Invisalign и първата консултация в Denta Art.",
  "/faq",
);

const questions = [
  {
    question: "Колко време трае първата консултация?",
    answer:
      "Консултацията включва преглед и разговор за целта. Продължителността зависи от случая. На нея казваме дали е подходящ Six Month Smiles, Invisalign или друг план.",
  },
  {
    question: "Боли ли поставянето?",
    answer:
      "Поставянето не е остро болезнено. В първите дни има натиск, докато зъбите започнат да се местят. Ако нещо притиска силно, се коригира на контролния преглед.",
  },
  {
    question: "Мога ли да избера между Six Month Smiles и Invisalign?",
    answer:
      "Да. След прегледа препоръчваме системата, която покрива целта. Решението е Ваше, след като видите плана.",
  },
  {
    question: "Как се поддържа хигиената по време на лечението?",
    answer:
      "При Six Month Smiles брекетите остават и зъбите се почистват около тях. При Invisalign алайнерите се свалят за хранене и миене.",
  },
];

export default function FaqPage() {
  return (
    <main>
      <PageIntro
        eyebrow="FAQ"
        title="Чести въпроси"
        description="Кратки отговори за двете системи и първата консултация при ортодонтите на Denta Art."
      />
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-4">
          {questions.map((item) => (
            <GlassCard key={item.question} padding="md">
              <h2 className="text-text-primary font-serif text-2xl tracking-tight">{item.question}</h2>
              <p className="text-text-secondary mt-3 leading-relaxed">{item.answer}</p>
            </GlassCard>
          ))}
        </Container>
      </section>
      <ConsultBand
        title="Запазете час за консултация."
        text="Ако въпросът е за Вашия случай, отговорът е на прегледа в Denta Art."
      />
    </main>
  );
}
