import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { primaryNav, secondaryNav, site, treatmentLinks } from "@/lib/site";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-glass-border bg-glass scroll-mt-28 border-t backdrop-blur-xl"
    >
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.7fr_0.7fr_0.8fr] lg:gap-12">
          <div>
            <Link href="/" aria-label="Към началото" className="inline-flex rounded-2xl">
              <Logo />
            </Link>
            <p className="text-text-secondary mt-6 max-w-sm text-base leading-relaxed">
              {site.description}
            </p>
            <Button href="/quiz" variant="outline" className="mt-8">
              Започни теста
            </Button>
          </div>

          <FooterColumn title="Меню" links={[...treatmentLinks, ...primaryNav.slice(1)]} />
          <FooterColumn title="Още" links={secondaryNav} />

          <div>
            <p className="text-text-secondary text-xs font-medium tracking-[0.16em] uppercase">
              Контакт
            </p>
            <ul className="text-text-secondary mt-5 space-y-3 text-sm leading-relaxed">
              <li>Телефон — по запитване</li>
              <li>ул. Филип Кутев 14, кв. Хладилника</li>
              <li>Часове по уговорка</li>
            </ul>
          </div>
        </div>

        <div className="border-glass-border text-text-secondary mt-14 flex flex-col gap-2 border-t pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>Six Month Smiles · Invisalign</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="text-text-secondary text-xs font-medium tracking-[0.16em] uppercase">{title}</p>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-text-primary hover:text-primary text-sm transition-colors duration-500"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
