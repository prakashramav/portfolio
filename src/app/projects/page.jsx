import ProjectsDirectory from "@/components/projects/ProjectsDirectory";
import { profile } from "@/data/profile";

export const metadata = {
  title: "All Projects",
  description: `Explore all 8 engineering projects by ${profile.fullName}: governed LangGraph multi-agent platforms, Docker-sandboxed coding agents, and full-stack Next.js/MERN applications.`,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `All Projects | ${profile.fullName}`,
    description:
      "8 deployed software engineering and agentic AI projects with architectural case studies, live deployments, and source repositories.",
    url: `${profile.siteUrl}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            Engineering Archive
          </p>
          <h1
            className="mt-2 font-heading font-semibold tracking-[-0.03em] text-foreground"
            style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)" }}
          >
            All Projects
          </h1>
          <p className="mt-4 text-base leading-relaxed text-secondary-text sm:text-lg">
            A complete catalog of deployed Agentic AI systems, Generative AI tools, and full-stack web platforms—each linked to an engineering case study, live deployment, and source repository.
          </p>
        </div>

        <ProjectsDirectory />
      </div>
    </div>
  );
}
