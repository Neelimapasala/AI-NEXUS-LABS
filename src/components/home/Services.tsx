import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function Services() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Build"
          title="AI services engineered for real deployment"
          description="Fifteen specializations, one engineering standard. Every service below ships with clean code, documentation, and a working demo."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.08}>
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

        <div className="mt-12 text-center">
          <Button href="/services" variant="secondary">
            Explore All Services
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
