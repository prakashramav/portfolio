"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Search, X } from "lucide-react";
import BrowserFrame from "@/components/projects/BrowserFrame";
import { projects, projectCategories } from "@/data/projects";

export default function ProjectsDirectory() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const availableCategories = useMemo(() => {
    return projectCategories
      .map((cat) => {
        const count =
          cat === "All Projects"
            ? projects.length
            : projects.filter((p) => p.domains.includes(cat)).length;
        return { name: cat, count };
      })
      .filter((c) => c.count > 0);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All Projects" ||
        project.domains.includes(activeCategory);

      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        project.name,
        project.subtitle,
        project.tagline,
        project.shortDescription,
        project.categoryLabel,
        ...project.stack,
        ...project.domains,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [query, activeCategory]);

  return (
    <div>
      {/* Controls Bar */}
      <div className="mt-10 flex flex-col gap-4 border-y border-border py-5 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="flex flex-wrap gap-2"
        >
          {availableCategories.map((cat) => {
            const active = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.name)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-surface text-secondary-text hover:border-accent/40 hover:text-foreground"
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`font-mono text-[11px] ${
                    active ? "text-background/75" : "text-muted-text"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-text"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by project, LangGraph, FastAPI..."
            aria-label="Search projects"
            className="w-full rounded-lg border border-border bg-surface py-2 pr-9 pl-10 text-sm text-foreground placeholder:text-muted-text focus:border-accent focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-muted-text hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between font-mono text-xs text-muted-text">
        <span>
          Showing {filteredProjects.length} of {projects.length} projects
        </span>
        {(query || activeCategory !== "All Projects") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("All Projects");
            }}
            className="text-accent hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Project Grid */}
      {filteredProjects.length > 0 ? (
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/40"
            >
              <div className="p-4 pb-0">
                <BrowserFrame
                  image={project.image}
                  alt={project.imageAlt}
                  demoUrl={project.links.demo}
                  projectName={project.name}
                  screenshotNote={project.screenshotNote}
                  href={`/projects/${project.slug}`}
                  ariaLabel={`Open case study for ${project.name}`}
                  sizes="(max-width: 768px) 100vw, 48vw"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-accent">{project.number} &middot; {project.categoryLabel}</span>
                  {project.featured && (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-text">
                      Featured
                    </span>
                  )}
                </div>

                <h2 className="mt-2.5 font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {project.name}
                  </Link>
                </h2>

                <p className="mt-1.5 text-sm font-medium text-foreground">
                  {project.tagline}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-secondary-text">
                  {project.shortDescription}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-text">
                  {project.stack.slice(0, 5).map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      <span className="text-secondary-text">{tech}</span>
                      {idx < Math.min(project.stack.length, 5) - 1 && (
                        <span aria-hidden="true">/</span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 mt-6">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity hover:opacity-80"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-3">
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary-text transition-colors hover:text-foreground"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-accent"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-border bg-surface p-12 text-center">
          <p className="text-base font-medium text-foreground">
            No projects match &ldquo;{query}&rdquo; in {activeCategory}.
          </p>
          <p className="mt-1.5 text-sm text-secondary-text">
            Try clearing the search term or switching back to All Projects.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("All Projects");
            }}
            className="mt-5 inline-flex items-center rounded-lg bg-foreground px-4 py-2 text-xs font-medium text-background"
          >
            Show All Projects
          </button>
        </div>
      )}
    </div>
  );
}
