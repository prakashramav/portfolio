import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github } from "lucide-react";
import {
  projects,
  getProjectBySlug,
  getAdjacentProjects,
} from "@/data/projects";
import { profile } from "@/data/profile";
import BrowserFrame from "@/components/projects/BrowserFrame";
import ArchitectureDiagram from "@/components/projects/ArchitectureDiagram";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.name} — Case Study`,
    description: `${project.tagline} ${project.shortDescription}`,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | ${profile.fullName}`,
      description: project.tagline,
      url: `${profile.siteUrl}/projects/${project.slug}`,
      type: "article",
    },
  };
}

const sectionAnchors = [
  { id: "overview", label: "01. Overview" },
  { id: "problem-solution", label: "02. Problem & Solution" },
  { id: "features", label: "03. Key Features" },
  { id: "architecture", label: "04. System Architecture" },
  { id: "implementation", label: "05. Implementation" },
  { id: "retrospective", label: "06. Trade-offs & Roadmap" },
];

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const { caseStudy } = project;

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.shortDescription,
    url: `${profile.siteUrl}/projects/${project.slug}`,
    codeRepository: project.links.repo,
    programmingLanguage: project.stack,
    author: {
      "@type": "Person",
      name: profile.fullName,
      url: profile.siteUrl,
    },
  };

  return (
    <article className="bg-background py-12 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-secondary-text transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <span className="inline-flex items-center gap-2 font-mono text-xs text-secondary-text">
            <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
            <span>{project.status}</span>
          </span>
        </div>

        {/* Project Hero */}
        <header className="border-b border-border pb-12 sm:pb-16">
          <div className="flex items-center gap-2.5 font-mono text-xs">
            <span className="font-semibold text-accent">{project.number}</span>
            <span className="text-muted-text" aria-hidden="true">
              /
            </span>
            <span className="uppercase tracking-wider text-muted-text">
              {project.categoryLabel}
            </span>
          </div>

          <h1
            className="mt-3 font-heading font-semibold tracking-[-0.03em] text-foreground leading-[1.06]"
            style={{ fontSize: "clamp(2.25rem, 4.5vw, 4rem)" }}
          >
            {project.name}
          </h1>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-secondary-text sm:text-xl">
            {project.subtitle} &mdash; {project.tagline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-secondary-text">
            {project.stack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2.5">
                <span>{tech}</span>
                {idx < project.stack.length - 1 && (
                  <span className="text-border" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <span>Open Live Demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-surface-elevated"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View Source on GitHub</span>
            </a>
          </div>

          <div className="mt-10">
            <BrowserFrame
              image={project.image}
              alt={project.imageAlt}
              demoUrl={project.links.demo}
              projectName={project.name}
              screenshotNote={project.screenshotNote}
              priority
              sizes="(max-width: 1280px) 100vw, 1216px"
            />
          </div>
        </header>

        {/* Sticky Index Rail + Editorial Case Study Body */}
        <div className="grid gap-12 pt-12 lg:grid-cols-12 lg:pt-16">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav
              aria-label="Case study sections"
              className="sticky top-24 space-y-1 border-l border-border pl-4"
            >
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-text">
                Documentation Index
              </p>
              {sectionAnchors.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block py-1.5 font-mono text-xs text-secondary-text transition-colors hover:text-accent"
                >
                  {sec.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="min-w-0 space-y-14 lg:col-span-9">
            {/* 01. Overview */}
            <section id="overview" className="scroll-mt-24">
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Project Overview
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                <div className="bg-surface p-5 sm:p-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    What It Does
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-secondary-text">
                    {caseStudy.overview.what}
                  </p>
                </div>

                <div className="bg-surface p-5 sm:p-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Target Users
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-secondary-text">
                    {caseStudy.overview.whoFor}
                  </p>
                </div>

                <div className="bg-surface p-5 sm:p-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Why It Was Built
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-secondary-text">
                    {caseStudy.overview.whyBuilt}
                  </p>
                </div>

                <div className="bg-surface p-5 sm:p-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Technical Distinction
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-secondary-text">
                    {caseStudy.overview.interesting}
                  </p>
                </div>
              </div>
            </section>

            {/* 02. Problem & Solution */}
            <section
              id="problem-solution"
              className="scroll-mt-24 border-t border-border pt-12"
            >
              <div className="grid gap-10 md:grid-cols-2">
                <div className="border-l-2 border-border pl-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-text">
                    Problem Statement
                  </p>
                  <h2 className="mt-2 font-heading text-xl font-semibold text-foreground sm:text-2xl">
                    Why Existing Approaches Break Down
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-secondary-text sm:text-base">
                    {caseStudy.problem}
                  </p>
                </div>

                <div className="border-l-2 border-accent pl-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Engineering Solution
                  </p>
                  <h2 className="mt-2 font-heading text-xl font-semibold text-foreground sm:text-2xl">
                    System Design &amp; Execution
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-secondary-text sm:text-base">
                    {caseStudy.solution}
                  </p>
                </div>
              </div>
            </section>

            {/* 03. Key Features */}
            <section
              id="features"
              className="scroll-mt-24 border-t border-border pt-12"
            >
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Key Features
              </h2>

              <div className="mt-6 divide-y divide-border border-y border-border">
                {caseStudy.features.map((feat) => (
                  <div
                    key={feat.title}
                    className="grid gap-3 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="flex items-start gap-2.5 sm:col-span-5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <h3 className="font-heading text-base font-semibold text-foreground">
                        {feat.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-secondary-text sm:col-span-7">
                      {feat.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 04. System Architecture */}
            <section
              id="architecture"
              className="scroll-mt-24 border-t border-border pt-12"
            >
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                System Architecture
              </h2>
              <p className="mt-2 text-sm text-secondary-text sm:text-base">
                Component layout reflecting the actual services, orchestration boundaries, and data stores implemented in this repository.
              </p>

              <div className="mt-6">
                <ArchitectureDiagram
                  architecture={caseStudy.architecture}
                  projectName={project.name}
                />
              </div>
            </section>

            {/* 05. Technical Implementation */}
            <section
              id="implementation"
              className="scroll-mt-24 border-t border-border pt-12"
            >
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Technical Implementation
              </h2>

              <div className="mt-6 divide-y divide-border border-y border-border">
                {caseStudy.implementation.map((item) => (
                  <div
                    key={item.area}
                    className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="font-mono text-xs font-semibold uppercase tracking-wider text-accent sm:col-span-4 sm:pt-0.5">
                      {item.area}
                    </div>
                    <p className="text-sm leading-relaxed text-secondary-text sm:col-span-8">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 06. Challenges, Trade-offs, Learnings, Future */}
            <section
              id="retrospective"
              className="scroll-mt-24 border-t border-border pt-12"
            >
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Challenges, Trade-offs &amp; Learnings
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2">
                <div className="bg-surface p-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Engineering Challenges
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {caseStudy.challenges.map((c) => (
                      <li
                        key={c}
                        className="text-sm leading-relaxed text-secondary-text"
                      >
                        &bull; {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-surface p-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Solutions &amp; Trade-offs
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {caseStudy.tradeoffs.map((t) => (
                      <li
                        key={t}
                        className="text-sm leading-relaxed text-secondary-text"
                      >
                        &bull; {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-surface p-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Key Learnings
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {caseStudy.learnings.map((l) => (
                      <li
                        key={l}
                        className="text-sm leading-relaxed text-secondary-text"
                      >
                        &bull; {l}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-surface p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                      Planned Improvements
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-text">
                      Roadmap
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {caseStudy.futureImprovements.map((f) => (
                      <li
                        key={f}
                        className="text-sm leading-relaxed text-secondary-text"
                      >
                        &bull; {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Bottom Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-16 border-t border-border pt-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-secondary-text transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Projects</span>
            </Link>

            <div className="flex items-center gap-3">
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-secondary-text transition-colors hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3.5 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {prev && (
              <Link
                href={`/projects/${prev.slug}`}
                className="group bg-surface p-5 transition-colors hover:bg-surface-elevated/60 sm:p-6"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-text">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <div className="mt-1.5 font-heading text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
                  {prev.name}
                </div>
                <div className="mt-0.5 text-xs text-secondary-text">
                  {prev.categoryLabel}
                </div>
              </Link>
            )}

            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className="group bg-surface p-5 text-left transition-colors hover:bg-surface-elevated/60 sm:p-6 sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-text sm:justify-end">
                  <span>Next Project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="mt-1.5 font-heading text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
                  {next.name}
                </div>
                <div className="mt-0.5 text-xs text-secondary-text">
                  {next.categoryLabel}
                </div>
              </Link>
            )}
          </div>
        </nav>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </article>
  );
}
