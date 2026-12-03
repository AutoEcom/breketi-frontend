import { PricesView } from "@/components/pages/PricesView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Цени и финансиране",
  "Цената се определя след консултация. Six Month Smiles, Invisalign и разсрочено плащане без примерни числа.",
  "/prices",
);

export default function PricesPage() {
  return <PricesView />;
}
