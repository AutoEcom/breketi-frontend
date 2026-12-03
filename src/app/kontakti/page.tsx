import { ContactView } from "@/components/pages/ContactView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Контакти",
  "Запази час в Breketi. Телефон, адрес и форма за първия разговор.",
  "/kontakti",
);

export default function ContactsPage() {
  return <ContactView />;
}
