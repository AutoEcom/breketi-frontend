import { PageIntro, PlaceholderBlock } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Резултати",
  "Преди и след от реални случаи. Галерията и плъзгачът се добавят, когато снимките са готови.",
  "/rezultati",
);

export default function ResultsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Резултати"
        title="Преди и след"
        description="Тук ще стои плъзгач с реални случаи. Засега рамките пазят мястото — без стокови усмивки."
      />
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-5 md:grid-cols-2">
          <PlaceholderBlock title="Преди" text="Снимката на изходната усмивка се добавя тук." />
          <PlaceholderBlock title="След" text="Резултатът след лечението се добавя до нея." />
        </Container>
      </section>
    </main>
  );
}
