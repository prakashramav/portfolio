import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Scale, Wrench, AlertCircle } from "lucide-react";
import {
  projects,
  getProjectBySlug,
  getAdjacentProjects,
} from "@/data/projects";
import { profile } from "@/data/profile";
import ArchitectureDiagram from "@/components/projects/ArchitectureDiagram";
import ProjectLinks from "@/components/projects/ProjectLinks";
import ProjectWorkflowPreview from "@/components/projects/previews/ProjectWorkflowPreview";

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
    description: `${project.subtitle}. ${project.shortDescription}`,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | ${profile.fullName}`,
      description: project.shortDescription,
      url: `${profile.siteUrl}/projects/${project.slug}`,
      type: "article",
    },
  };
}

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
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-secondary-text transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Selected work</span>
          </Link>

          <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
            {project.number} · {project.categoryLabel}
          </span>
        </div>

        {/* Hero Header Card */}
        <header className="soft-card mt-6 rounded-3xl p-6 sm:p-9">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div>
                <h1
                  className="font-heading font-bold tracking-[-0.03em] text-foreground leading-[1.08]"
                  style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
                >
                  {project.name}
                </h1>
                <p className="mt-2 text-base font-medium text-accent sm:text-lg">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-secondary-text sm:text-base">
                {project.shortDescription}
              </p>

              <ul
                className="flex flex-wrap gap-1.5"
                aria-label={`${project.name} verified technologies`}
              >
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-border bg-surface-elevated/70 px-2.5 py-1 font-mono text-xs text-secondary-text"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <ProjectLinks project={project} showCaseStudy={false} />
            </div>

            <div className="min-w-0 lg:col-span-6">
              <ProjectWorkflowPreview
                previewType={project.previewType}
                previewTitle={project.previewTitle}
              />
            </div>
          </div>
        </header>

        {/* Core Case Study Sections: Problem, Implementation, System Flow, Concrete Trade-off */}
        <div className="mt-10 space-y-8">
          {/* 1. Problem */}
          <section className="soft-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              <span>01 · The Problem</span>
            </div>
            <h2 className="mt-2 font-heading text-xl font-bold text-foreground sm:text-2xl">
              What breaks without dedicated engineering boundaries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary-text sm:text-base">
              {caseStudy.problem}
            </p>
          </section>

          {/* 2. My Implementation */}
          <section className="soft-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <span>02 · My Implementation</span>
            </div>
            <h2 className="mt-2 font-heading text-xl font-bold text-foreground sm:text-2xl">
              Source-verified modules &amp; runtime behavior
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {caseStudy.implementation.map((item) => (
                <div
                  key={item.area}
                  className="rounded-xl border border-border bg-background/75 p-4 sm:p-5"
                >
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    {item.area}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-secondary-text sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. System Flow */}
          <section>
            <div className="mb-3 px-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              03 · System Flow
            </div>
            <ArchitectureDiagram
              systemFlow={caseStudy.systemFlow}
              projectName={project.name}
            />
          </section>

          {/* 4. Concrete Engineering Trade-off */}
          <section className="soft-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>04 · Engineering Trade-off</span>
            </div>
            <h2 className="mt-2 font-heading text-xl font-bold text-foreground sm:text-2xl">
              {caseStudy.tradeoff.title}
            </h2>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-border bg-background/75 p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Decision
                </p>
                <p className="mt-2 text-xs leading-relaxed text-secondary-text sm:text-sm">
                  {caseStudy.tradeoff.decision}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background/75 p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-success">
                  Why it helps
                </p>
                <p className="mt-2 text-xs leading-relaxed text-secondary-text sm:text-sm">
                  {caseStudy.tradeoff.rationale}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background/75 p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-warning">
                  Known downside
                </p>
                <p className="mt-2 text-xs leading-relaxed text-secondary-text sm:text-sm">
                  {caseStudy.tradeoff.downside}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom Prev/Next Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-12 grid gap-4 sm:grid-cols-2"
        >
          {prev && (
            <Link
              href={`/projects/${prev.slug}`}
              className="soft-card group rounded-2xl p-5 transition-colors hover:border-accent-border"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-text">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous project</span>
              </span>
              <div className="mt-1.5 font-heading text-lg font-bold text-foreground transition-colors group-hover:text-accent">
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
              className="soft-card group rounded-2xl p-5 text-left transition-colors hover:border-accent-border sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-text sm:justify-end">
                <span>Next project</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="mt-1.5 font-heading text-lg font-bold text-foreground transition-colors group-hover:text-accent">
                {next.name}
              </div>
              <div className="mt-0.5 text-xs text-secondary-text">
                {next.categoryLabel}
              </div>
            </Link>
          )}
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
