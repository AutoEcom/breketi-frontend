import { ProcessView } from "@/components/pages/ProcessView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "От началото до края",
  "Старият адрес на процеса остава отворен. Същото съдържание, с каноничен адрес /proces.",
  "/proces",
);

export default function FromStartToFinishPage() {
  return <ProcessView />;
}
