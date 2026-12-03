import Clock from "lucide-react/icons/clock";
import MapPin from "lucide-react/icons/map-pin";
import Phone from "lucide-react/icons/phone";
import { ContactForm } from "@/components/pages/ContactForm";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { PhotoSlot } from "@/components/ui/PhotoSlot";

const facts = [
  {
    icon: Phone,
    label: "Телефон",
    value: "Добавя се",
    tone: "text-primary bg-primary/10",
  },
  {
    icon: MapPin,
    label: "Адрес",
    value: "Добавя се",
    tone: "text-accent bg-accent/15",
  },
  {
    icon: Clock,
    label: "Работно време",
    value: "По уговорка",
    tone: "text-primary bg-primary/10",
  },
];

export function ContactView() {
  return (
    <main>
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <Container>
          <p className="text-primary text-xs font-medium tracking-[0.18em] uppercase">Контакти</p>
          <h1 className="text-text-primary mt-4 max-w-3xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl">
            Запази час
          </h1>
          <p className="text-text-secondary mt-5 max-w-2xl text-lg leading-relaxed">
            Първият разговор е кратък. Оставяш име и телефон, а часът се потвърждава, когато формата
            е свързана.
          </p>
        </Container>
      </section>

      <section className="pb-10 md:pb-14">
        <Container className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <GlassCard padding="lg">
            <h2 className="text-text-primary font-serif text-3xl tracking-tight">Клиника</h2>
            <ul className="mt-8 grid gap-6">
              {facts.map((fact) => (
                <li key={fact.label} className="flex items-start gap-4">
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${fact.tone}`}
                  >
                    <fact.icon size={20} strokeWidth={1.6} aria-hidden />
                  </span>
                  <div>
                    <p className="text-text-secondary text-xs font-medium tracking-[0.16em] uppercase">
                      {fact.label}
                    </p>
                    <p className="text-text-primary mt-1 font-serif text-2xl tracking-tight">
                      {fact.value}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard padding="lg">
            <h2 className="text-text-primary font-serif text-3xl tracking-tight">Форма</h2>
            <p className="text-text-secondary mt-3 leading-relaxed">
              Име, телефон и кратко съобщение. Без излишни полета.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </GlassCard>
        </Container>
      </section>

      <section className="pb-24 md:pb-32">
        <Container>
          <PhotoSlot label="Карта" className="min-h-80" />
        </Container>
      </section>
    </main>
  );
}
