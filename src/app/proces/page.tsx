import { ProcessView } from "@/components/pages/ProcessView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Процес",
  "От първия разговор до готовата усмивка. Четирите стъпки на лечението в Breketi.",
  "/proces",
);

export default function ProcessPage() {
  return <ProcessView />;
}
