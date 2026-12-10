import { PricesView } from "@/components/pages/PricesView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Цени и финансиране",
  "Six Month Smiles е 3200 €, Invisalign е 4400 €. И двете лечения могат да се платят на вноски с 0% лихва.",
  "/prices",
);

export default function PricesPage() {
  return <PricesView />;
}
