import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro, PlaceholderBlock } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { getPost, posts } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMeta(post.title, post.description, `/blog/${post.slug}`);
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main>
      <PageIntro eyebrow="Блог" title={post.title} description={post.description} />
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-5">
          <PlaceholderBlock
            title="Текстът"
            text="Статията от предишния сайт се пренася в този блок. Заглавието и адресът вече са стабилни."
          />
          <Link href="/blog" className="text-primary text-sm font-medium">
            Всички статии
          </Link>
        </Container>
      </section>
    </main>
  );
}
