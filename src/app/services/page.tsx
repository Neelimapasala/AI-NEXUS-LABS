import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { services } from "@/data/services";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Fifteen AI service specializations covering machine learning, generative AI, computer vision, MLOps, and custom AI development.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="AI services built for real submission and real deployment"
        description="From a first machine learning model to a fully deployed multi-agent system — pick the service that matches where your project needs to go."
      />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={(i % 3) * 0.06}>
                <GlassCard className="h-full">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-royal/40 to-electric/20 text-electric">
                    <service.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {service.description}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
