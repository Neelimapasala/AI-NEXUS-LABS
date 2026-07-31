import { process } from "@/data/process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="Thirteen steps from concept to delivery"
          description="A fixed, disciplined pipeline so nothing about your project is improvised."
        />

        <div className="relative mt-16">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-electric via-royal to-gold" />
          <div className="space-y-8">
            {process.map((step, i) => (
              <Reveal key={step.title} delay={(i % 5) * 0.04}>
                <div className="relative flex items-start gap-6 pl-10">
                  <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full glass text-xs font-bold text-gold ring-4 ring-navy">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
