import { ProcessView } from "@/components/pages/ProcessView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Процес",
  "От първата консултация до ретейнера. Как протича лечението със Six Month Smiles и Invisalign в Denta Art.",
  "/proces",
);

export default function ProcessPage() {
  return <ProcessView />;
}
