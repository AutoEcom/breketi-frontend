import Link from "next/link";
import { PageIntro, PlaceholderBlock } from "@/components/layout/PageIntro";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import type { Doctor } from "@/lib/doctors";
import { doctorJsonLd } from "@/lib/schema";

export function DoctorView({ doctor }: { doctor: Doctor }) {
  return (
    <main>
      <JsonLd data={doctorJsonLd(doctor)} />
      <PageIntro eyebrow={doctor.role} title={doctor.name} description={doctor.description} />
      <section className="pb-20 md:pb-28">
        <Container className="grid items-start gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="bg-soft relative flex min-h-80 items-end overflow-hidden rounded-3xl border border-white/70 p-6 dark:border-white/10">
            <div className="border-primary/25 absolute inset-5 rounded-2xl border border-dashed" aria-hidden />
            <div className="relative">
              <p className="text-text-primary font-serif text-3xl tracking-tight">Портрет</p>
              <p className="text-text-secondary mt-1 text-sm">Професионалната снимка се добавя тук.</p>
            </div>
          </div>
          <div className="grid gap-6">
            <PlaceholderBlock
              title="Биография"
              text="Тук ще стои професионалният път — без примерен текст, докато клиниката не го даде."
            />
            <PlaceholderBlock
              title="Образование"
              text="Университети, специализации и членства се подреждат в тази секция."
            />
            <GlassCard padding="lg">
              <h2 className="text-text-primary font-serif text-3xl tracking-tight">Консултация</h2>
              <p className="text-text-secondary mt-4 max-w-xl leading-relaxed">
                Първият разговор е мястото, на което се вижда кой път е подходящ.
              </p>
              <Button href="/kontakti" className="mt-6">
                Запази час
              </Button>
            </GlassCard>
          </div>
        </Container>
        <Container className="mt-8">
          <Link href="/za-nas" className="text-primary text-sm font-medium">
            Към екипа
          </Link>
        </Container>
      </section>
    </main>
  );
}
