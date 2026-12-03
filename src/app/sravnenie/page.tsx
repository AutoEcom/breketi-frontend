import Link from "next/link";
import { PageIntro, PlaceholderBlock } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Сравнение",
  "Six Month Smiles и Invisalign едно до друго: срок, естетика и ежедневие. Изборът остава след преглед.",
  "/sravnenie",
);

const columns = [
  {
    href: "/six-month-smiles",
    title: "Six Month Smiles",
    text: "Фиксирани, дискретни брекети. Често около шест месеца при леки и умерени корекции.",
  },
  {
    href: "/invisalign",
    title: "Invisalign",
    text: "Сваляеми прозрачни алайнери. Дигитален план и свобода при хранене.",
  },
];

export default function ComparisonPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Двете системи"
        title="Сравнение без бързане"
        description="Няма универсални брекети. Тази страница държи разликите на едно място, докато подробните текстове се напишат."
      />
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-5 lg:grid-cols-2">
          {columns.map((column) => (
            <PlaceholderBlock key={column.href} title={column.title} text={column.text}>
              <Link href={column.href} className="text-primary text-sm font-medium">
                Научи повече
              </Link>
            </PlaceholderBlock>
          ))}
        </Container>
      </section>
    </main>
  );
}
