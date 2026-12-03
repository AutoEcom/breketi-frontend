import type { Metadata } from "next";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { QuizTeaser } from "@/components/sections/QuizTeaser";
import { TreatmentCards } from "@/components/sections/TreatmentCards";
import { TrustBar } from "@/components/sections/TrustBar";
import { WhyBreketi } from "@/components/sections/WhyBreketi";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main className="flex-1">
      <Hero />
      <TrustBar />
      <TreatmentCards />
      <HowItWorks />
      <QuizTeaser />
      <BeforeAfter />
      <WhyBreketi />
      <FinalCta />
    </main>
  );
}
