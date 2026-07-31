import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about AI Nexus Labs' project development, mentorship, deployment, and pricing.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions we hear before every project"
        description="Can't find what you're looking for? Reach out directly and we'll answer within a day."
      />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FaqAccordion />
        </div>
      </section>

      <CTASection />
    </>
  );
}
