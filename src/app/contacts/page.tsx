import { ContactView } from "@/components/pages/ContactView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Контакти",
  "Запазете час при д-р Анита Радева или д-р Мирослав Василев в Denta Art. Каноничната страница е /kontakti.",
  "/kontakti",
);

export default function LegacyContactsPage() {
  return <ContactView />;
}
