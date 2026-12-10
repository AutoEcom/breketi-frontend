import { ContactView } from "@/components/pages/ContactView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Контакти",
  "Запазете час при д-р Анита Радева или д-р Мирослав Василев в Denta Art, ул. Филип Кутев 14.",
  "/kontakti",
);

export default function ContactsPage() {
  return <ContactView />;
}
