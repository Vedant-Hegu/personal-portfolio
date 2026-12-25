import type { Metadata } from "next";
import ProjectsShowcase from "@/components/projects/projects-showcase";
import RepositoryGallery from "@/components/projects/repository-gallery";

export const metadata: Metadata = {
  title: "Projects Showcase Preview",
  robots: { index: false, follow: false },
};

export default function ProjectsShowcasePreviewPage() {
  return (
    <main className="min-h-screen bg-[#08050b] px-4 py-8 text-white md:px-8 md:py-12">
      <div className="mx-auto max-w-[1500px]">
        <ProjectsShowcase />
          <RepositoryGallery />
      </div>
    </main>
  );
}
