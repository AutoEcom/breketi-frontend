import { PageIntro, PlaceholderBlock } from "@/components/layout/PageIntro";
import { ConsultBand } from "@/components/pages/ConsultBand";
import { Container } from "@/components/ui/Container";

const steps = [
  {
    title: "Първа консултация",
    text: "Преглед при д-р Анита Радева или д-р Мирослав Василев. Обсъждаме какво искате да промените и коя система е подходяща.",
  },
  {
    title: "План",
    text: "За Six Month Smiles: кои зъби се местят и какъв е срокът. За Invisalign: iTero сканиране и визуализация на екрана преди първия алайнер.",
  },
  {
    title: "Лечение",
    text: "Поставяне на брекетите или носене на алайнерите по плана. Контролните прегледи следят хода.",
  },
  {
    title: "След свалянето",
    text: "Ретейнерът задържа резултата. Без него зъбите имат склонност да се върнат към старото положение.",
  },
];

export function ProcessView() {
  return (
    <main>
      <PageIntro
        eyebrow="Процес"
        title="От първия час до готовата усмивка"
        description="Четири стъпки от консултацията до ретейнера. Лечението се води в Denta Art."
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
      <ConsultBand
        title="Запазете час за консултация."
        text="Първата стъпка е преглед при ортодонтите на Denta Art."
      />
    </main>
  );
}
