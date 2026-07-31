"use client";

import { useMemo, useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function ProjectGallery() {
  const [query, setQuery] = useState("");
  const [activeDomain, setActiveDomain] = useState("All");

  const domains = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.domain)))],
    []
  );

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesDomain = activeDomain === "All" || p.domain === activeDomain;
      const matchesQuery =
        query.trim() === "" ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.stack.some((s) => s.toLowerCase().includes(query.toLowerCase()));
      return matchesDomain && matchesQuery;
    });
  }, [query, activeDomain]);

  return (
    <div>
      <div className="mx-auto flex max-w-2xl items-center gap-2 rounded-full glass px-5 py-3">
        <Search className="h-4 w-4 shrink-0 text-ink-faint" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects, stacks, or keywords..."
          className="w-full bg-transparent text-sm text-white placeholder:text-ink-faint focus:outline-none"
        />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {domains.map((domain) => (
          <button
            key={domain}
            onClick={() => setActiveDomain(domain)}
            className={cn(
              "focus-ring rounded-full px-4 py-2 text-xs font-medium transition-colors",
              activeDomain === domain
                ? "bg-gradient-to-r from-royal to-electric text-white"
                : "glass text-ink-muted hover:text-white"
            )}
          >
            {domain}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-sm text-ink-muted">
          No projects match &ldquo;{query}&rdquo; yet. Try a different keyword or domain.
        </p>
      ) : (
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 0.05}>
              <GlassCard className="group flex h-full flex-col">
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
      )}
    </div>
  );
}
