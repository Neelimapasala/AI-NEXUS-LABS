import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { CTASection } from "@/components/home/CTASection";
import { Target, Eye, Users, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "AI Nexus Labs builds industry-level AI projects, mentorship, and deployment for students, colleges, and businesses.",
};

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To close the gap between classroom AI and industry AI, so every student and business we work with ships something real.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "A future where 'final year project' means portfolio-ready engineering, not a weekend clone from GitHub.",
  },
  {
    icon: Users,
    title: "Our Team",
    description:
      "Engineers and researchers who've shipped production ML systems, now mentoring the next generation of AI builders.",
  },
  {
    icon: Award,
    title: "Our Standard",
    description:
      "Every project is judged by one question: would this survive a real code review and a real interview panel?",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="We build the AI projects recruiters actually remember"
        description="AI Nexus Labs was founded to solve one problem: most student AI projects look identical, undercooked, and copy-pasted. We build the opposite — original, deployed, defensible work."
      />

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="glass rounded-3xl p-8 sm:p-12">
              <h2 className="text-2xl font-bold text-white">Our Story</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                AI Nexus Labs started with a simple observation: final year AI
                projects were becoming a formality, not a proof of skill.
                Students were downloading the same notebooks, renaming a few
                variables, and calling it original work — and recruiters had
                caught on. We set out to build a studio that treats every
                student project the way we&apos;d treat a client engagement:
                real requirements, real architecture decisions, real
                deployment, and real mentorship behind it. Today, we work
                with students across B.Tech, M.Tech, MCA, and MSc programs,
                collaborate with professors on research-grade implementations,
                and take on custom AI development for startups and
                businesses that need the same engineering discipline.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08}>
                <GlassCard className="h-full">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-royal/40 to-electric/20 text-electric">
                    <value.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {value.description}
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
