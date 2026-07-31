import { technologyMarquee } from "@/data/technologies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Technologies() {
  const loopItems = [...technologyMarquee, ...technologyMarquee];

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Stack"
          title="Twenty-six technologies, one production pipeline"
          description="We don't tie you to one framework. We pick what the problem actually needs."
        />
      </div>

      <Reveal className="mt-14">
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-navy to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-navy to-transparent" />
          <div className="flex w-max animate-marquee gap-4">
            {loopItems.map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="glass whitespace-nowrap rounded-full px-6 py-3 text-sm font-medium text-ink-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
