import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse AI Nexus Labs' project gallery across healthcare, finance, agriculture, generative AI, computer vision, and more.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Gallery"
        title="Search the projects we've engineered"
        description="Filter by domain or search by keyword to find a project close to what you have in mind — then we'll build your version from scratch."
      />

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ProjectGallery />
        </div>
      </section>

      <CTASection />
    </>
  );
}
