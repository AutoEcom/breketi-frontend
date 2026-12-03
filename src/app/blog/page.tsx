import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { posts } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Блог",
  "Статии за брекети, хигиена и избора на лечение. Текстовете от предишния сайт се пренасят един по един.",
  "/blog",
);

export default function BlogPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Журнал"
        title="Блог"
        description="Старите адреси вече сочат към тези страници. Самите текстове още се пренасят."
      />
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-4">
          {posts.map((post) => (
            <GlassCard key={post.slug} padding="md">
              <h2 className="text-text-primary font-serif text-2xl tracking-tight sm:text-3xl">
                <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                  {post.title}
                </Link>
              </h2>
              <p className="text-text-secondary mt-3 leading-relaxed">{post.description}</p>
            </GlassCard>
          ))}
        </Container>
      </section>
    </main>
  );
}
