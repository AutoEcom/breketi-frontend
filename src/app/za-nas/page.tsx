import Link from "next/link";
import { PageIntro, PlaceholderBlock } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { doctors } from "@/lib/doctors";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "За нас",
  "Клиниката Breketi и хората, които водят леченията. Историите на лекарите се попълват на собствените им страници.",
  "/za-nas",
);

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Клиника"
        title="За Breketi"
        description="Спокойна ортодонтия с две ясни системи. Разказът за клиниката се написва тук, без чуждо име върху логото."
      />
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <PlaceholderBlock
            title="Как работим"
            text="Първо се вижда усмивката, после се избира система. Текстът за подхода се добавя от екипа."
          />
          <div className="grid gap-5">
            {doctors.map((doctor) => (
              <PlaceholderBlock key={doctor.slug} title={doctor.name} text={doctor.role}>
                <Link href={doctor.path} className="text-primary text-sm font-medium">
                  Към профила
                </Link>
              </PlaceholderBlock>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
