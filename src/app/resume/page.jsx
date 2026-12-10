import Link from "next/link";
import { ArrowLeft, Mail, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillDomains } from "@/data/skills";
import PrintResumeButton from "@/components/resume/PrintResumeButton";

export const metadata = {
  title: "Résumé",
  description: `Engineering résumé for ${profile.fullName} — ${profile.educationLine}.`,
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return (
    <div className="bg-background py-12 sm:py-20">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        {/* Action Bar */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-secondary-text transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.socials.email.url}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent-border hover:text-accent sm:text-sm"
            >
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Email me</span>
            </a>
            <PrintResumeButton />
          </div>
        </div>

        {/* Printable Engineering Résumé Sheet */}
        <article className="soft-card rounded-3xl p-6 sm:p-10">
          <header className="border-b border-border pb-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
                  {profile.fullName}
                </h1>
                <p className="mt-1 text-base font-medium text-accent">
                  {profile.roleLine}
                </p>
              </div>
              <div className="font-mono text-xs text-muted-text">
                {profile.location}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs text-secondary-text">
              <a href={profile.socials.email.url} className="hover:text-accent">
                {profile.email}
              </a>
              <a
                href={profile.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                github.com/prakashramav
              </a>
              <a
                href={profile.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                linkedin.com/in/prakashramavath
              </a>
              <a
                href={profile.socials.leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                leetcode.com/u/ArjunRathod01
              </a>
            </div>
          </header>

          {/* Education */}
          <section className="border-b border-border py-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Education
            </h2>
            <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="font-heading text-base font-bold text-foreground">
                  Polaris School of Technology
                </h3>
                <p className="text-sm text-secondary-text">
                  B.Tech CSE (AI/ML) · Graduating in 2028
                </p>
              </div>
              <span className="font-mono text-xs text-muted-text">
                Bengaluru, India
              </span>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="border-b border-border py-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Technical Skills
            </h2>
            <dl className="mt-3 space-y-2.5 text-sm">
              {skillDomains.map((domain) => (
                <div
                  key={domain.id}
                  className="grid gap-1 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="font-semibold text-foreground sm:col-span-4">
                    {domain.title}
                  </dt>
                  <dd className="text-secondary-text sm:col-span-8">
                    {domain.technologies.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Projects */}
          <section className="pt-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Selected Engineering Projects
            </h2>
            <div className="mt-4 space-y-5">
              {projects.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-base font-bold text-foreground">
                        {project.name}
                      </h3>
                      <span className="font-mono text-[11px] text-muted-text">
                        [{project.stack.slice(0, 5).join(" · ")}]
                      </span>
                    </div>
                    <div className="no-print flex items-center gap-3 font-mono text-xs">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-accent hover:underline"
                      >
                        Case Study
                      </Link>
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-secondary-text hover:text-foreground"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-secondary-text sm:text-sm">
                    {project.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
