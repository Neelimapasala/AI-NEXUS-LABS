import { domains } from "@/data/domains";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Domains() {
  return (
    <section className="relative py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-royal/5 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Project Domains"
          title="Pick a domain, we bring the depth"
          description="Ten industry verticals, each backed by real datasets and applied research."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {domains.map((domain, i) => (
            <Reveal key={domain.title} delay={(i % 5) * 0.06}>
              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 transition-all duration-300 hover:border-gold/40 hover:-translate-y-1">
                <domain.icon className="h-6 w-6 text-gold transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-4 text-sm font-semibold text-white">
                  {domain.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-faint">
                  {domain.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
