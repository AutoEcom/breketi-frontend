import { PageIntro, PlaceholderBlock } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";

const steps = [
  {
    title: "Първи разговор",
    text: "Какво те притеснява и как изглежда ежедневието ти. Без план на хартия още.",
  },
  {
    title: "Преглед и посока",
    text: "Six Month Smiles, Invisalign или и двете — след като има какво да се види.",
  },
  {
    title: "Лечението",
    text: "Посещенията, усещането и срокът се описват тук, когато текстът е готов.",
  },
  {
    title: "След свалянето",
    text: "Ретейнери и грижа за резултата. Секцията чака съдържанието си.",
  },
];

export function ProcessView() {
  return (
    <main>
      <PageIntro
        eyebrow="Процес"
        title="От първия час до готовата усмивка"
        description="Четири спокойни стъпки. Подробностите се попълват — структурата вече държи реда им."
      />
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-5 md:grid-cols-2">
          {steps.map((step, index) => (
            <PlaceholderBlock
              key={step.title}
              title={`${String(index + 1).padStart(2, "0")}  ${step.title}`}
              text={step.text}
            />
          ))}
        </Container>
      </section>
    </main>
  );
}
