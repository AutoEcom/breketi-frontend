import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { ConsultBand } from "@/components/pages/ConsultBand";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { doctors } from "@/lib/doctors";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "За нас",
  "Breketi е ортодонтията на Denta Art. д-р Анита Радева и д-р Мирослав Василев водят Six Month Smiles и Invisalign.",
  "/za-nas",
);

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Екип"
        title="За Breketi"
        description="Двама лекари водят ортодонтията на Denta Art. Six Month Smiles и Invisalign, с план преди първата стъпка."
      />

      <section className="pb-20 md:pb-28">
          <Container>
            <div className="max-w-2xl">
              <h2 className="text-text-primary font-serif text-4xl tracking-tight sm:text-5xl">
                Хората, които водят лечението
              </h2>
              <p className="text-text-secondary mt-4 text-lg leading-relaxed">
                Кратък екип. Случаят остава при лекаря, който го е видял от първия разговор.
              </p>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {doctors.map((doctor) => (
                <GlassCard key={doctor.slug} padding="lg" glow="sm" className="h-full">
                  <div className="flex items-center gap-4">
                    <Image
                      src={doctor.image}
                      alt={doctor.imageAlt}
                      width={128}
                      height={128}
                      sizes="64px"
                      className="h-16 w-16 shrink-0 rounded-full object-cover object-top"
                    />
                    <div>
                      <h3 className="text-text-primary font-serif text-2xl tracking-tight">
                        {doctor.name}
                      </h3>
                      <p className="text-text-secondary mt-1 text-sm">{doctor.role}</p>
                    </div>
                  </div>
                  <p className="text-text-secondary mt-5 leading-relaxed">{doctor.intro}</p>
                  <Link href={doctor.path} className="text-primary mt-6 inline-flex text-sm font-medium">
                    Към профила
                  </Link>
                </GlassCard>
              ))}
            </div>
          </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          <GlassCard padding="lg" glow="md" className="max-w-3xl">
            <h2 className="text-text-primary font-serif text-4xl tracking-tight sm:text-5xl">
              Защо Breketi
            </h2>
            <p className="text-text-secondary mt-4 text-lg leading-relaxed">
              Първо се вижда усмивката, после се избира система. Ако видимата линия стига, пътят често
              е Six Month Smiles. Ако искаш края на екрана и алайнери, които се свалят, разговорът е
              за Invisalign. Срокът се казва за твоя случай, не като обща цифра.
            </p>
          </GlassCard>
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          <GlassCard padding="lg" glow="lg" className="max-w-3xl">
            <p className="text-primary text-xs font-medium tracking-[0.18em] uppercase">Студио</p>
            <h2 className="text-text-primary mt-4 font-serif text-4xl tracking-tight sm:text-5xl">
              Част от Denta Art
            </h2>
            <p className="text-text-secondary mt-4 text-lg leading-relaxed">
              Практиките на Breketi са част от дентално студио Denta Art — София, кв. Хладилника,
              ул. Филип Кутев 14. Студиото държи визитата да е спокойна и грижата да покрива
              очакването. Тук водим ортодонтията вътре в това студио.
            </p>
            <a
              href="https://dentaart.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary mt-6 inline-flex text-sm font-medium"
            >
              Към сайта на Denta Art
            </a>
          </GlassCard>
        </Container>
      </section>

      <ConsultBand
        title="Ела да видим кой води случая."
        text="Консултацията показва пътя и кой от лекарите го поема. Без натиск да започнеш веднага."
      />
    </main>
  );
}
