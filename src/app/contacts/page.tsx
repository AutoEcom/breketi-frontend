import { ContactView } from "@/components/pages/ContactView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Контакти",
  "Запази час в Breketi. Телефон, адрес и форма за първия разговор. Каноничната страница е /kontakti.",
  "/kontakti",
);

export default function LegacyContactsPage() {
  return <ContactView />;
}
