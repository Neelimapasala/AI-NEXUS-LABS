import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function FeaturedProjects() {
  const featured = projects.slice(0, 6);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="A sample of what we ship"
          description="Real projects, real stacks, real deployments. Every one is built fresh for its student or client."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 0.08}>
              <GlassCard className="ai-card group flex h-full flex-col">
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-royal/20 px-3 py-1 text-xs font-semibold text-electric">
                    {project.domain}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-faint transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-ink-faint"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/projects" variant="secondary">
            View Full Project Gallery
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
