import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SelectedWorkSection from "@/components/projects/SelectedWorkSection";
import { profile } from "@/data/profile";

export const metadata = {
  title: "Projects",
  description: `All nine engineering projects by ${profile.fullName}: Resume AI, EnterpriseOps Agent, AutoDev-Agent, ResolveAI, DeepResearch Agent, Interview-AI, GrowWise AI, Recruitment Portal (ATS), and Recursive Grid.`,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `Projects | ${profile.fullName}`,
    description:
      "Nine interactive full-stack, applied AI, agentic, and frontend engineering projects with source-verified case studies.",
    url: `${profile.siteUrl}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <div className="bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-secondary-text transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to home</span>
        </Link>

        <div className="mt-6 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            Selected work
          </p>
          <h1
            className="mt-2 font-heading font-bold tracking-[-0.03em] text-foreground"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            All nine engineering projects
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-secondary-text sm:text-base">
            Filter across full-stack, applied AI, agentic AI, and frontend builds—each with an interactive browser demo, verified technologies, and architectural case study.
          </p>
        </div>

        <div className="mt-10">
          <SelectedWorkSection showHeader={false} />
        </div>
      </div>
    </div>
  );
}
