import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { technologyGroups } from "@/data/technologies";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "The frameworks, languages, and cloud tools AI Nexus Labs uses to build and deploy AI systems: Python, TensorFlow, PyTorch, LangChain, AWS, and more.",
};

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology Stack"
        title="Twenty-six tools, chosen for the problem"
        description="We're not loyal to one framework. Every project uses the stack that fits its architecture, scale, and deployment target."
      />

      <section className="pb-24">
        <div className="mx-auto max-w-6xl space-y-14 px-6 lg:px-8">
          {technologyGroups.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.05}>
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                  {group.category}
                </h2>
                <div className="mt-5 flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="glass rounded-xl px-5 py-3 text-sm font-medium text-white transition-colors hover:border-electric/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
