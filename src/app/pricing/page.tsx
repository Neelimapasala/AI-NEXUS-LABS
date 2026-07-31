import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { pricingPlans } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for AI Nexus Labs' project packages, from a single Basic project to full Enterprise AI development.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Plans built around how deep you need to go"
        description="No hidden fees. Every plan includes original code and direct mentorship — the difference is depth of documentation, deployment, and support."
      />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-4">
            {pricingPlans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.08}>
                <div
                  className={cn(
                    "flex h-full flex-col rounded-2xl p-7",
                    plan.highlighted
                      ? "relative border-2 border-gold bg-gradient-to-b from-royal/30 to-navy shadow-[0_0_50px_-15px_rgba(244,197,66,0.5)]"
                      : "glass"
                  )}
                >
                  {plan.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy-deep">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{plan.description}</p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-white">{plan.price}</span>
                    <span className="text-xs text-ink-faint">/ {plan.period}</span>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-ink-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    href="/contact"
                    variant={plan.highlighted ? "primary" : "secondary"}
                    className="mt-8 w-full justify-center"
                  >
                    {plan.name === "Enterprise" ? "Talk to Us" : "Get Started"}
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 text-center text-xs text-ink-faint">
            Prices are indicative for academic projects and may vary by scope. Contact us for an exact quote.
          </p>
        </div>
      </section>
    </>
  );
}
