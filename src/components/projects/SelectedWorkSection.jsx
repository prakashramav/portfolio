"use client";

import { useMemo, useRef, useState } from "react";
import ProjectCard from "@/components/projects/ProjectCard";
import { projectFilters, projects } from "@/data/projects";

export default function SelectedWorkSection({ showHeader = true }) {
  const [activeFilter, setActiveFilter] = useState("All work");
  const tabRefs = useRef([]);

  const filterCounts = useMemo(() => {
    return projectFilters.map((label) => {
      const count =
        label === "All work"
          ? projects.length
          : projects.filter((p) => p.categories.includes(label)).length;
      return { label, count };
    });
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All work") return projects;
    return projects.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const handleTabKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % filterCounts.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + filterCounts.length) % filterCounts.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = filterCounts.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextLabel = filterCounts[nextIdx].label;
      setActiveFilter(nextLabel);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="space-y-8">
      {showHeader && (
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Selected work
            </p>
            <h2
              className="mt-2 font-heading font-bold tracking-[-0.025em] text-foreground"
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)" }}
            >
              Nine full-stack &amp; applied AI projects
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-secondary-text sm:text-base">
              Each card includes a local interactive workflow preview with sample data, verified source technologies, links, and an expandable architecture summary.
            </p>
          </div>
          <p className="font-mono text-xs text-muted-text" aria-live="polite">
            Showing {visibleProjects.length} of {projects.length} projects
          </p>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {filterCounts.map(({ label, count }, idx) => {
            const active = activeFilter === label;
            return (
              <button
                key={label}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                tabIndex={active ? 0 : -1}
                aria-selected={active}
                onClick={() => setActiveFilter(label)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-surface text-secondary-text hover:border-accent-border hover:text-foreground"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`font-mono text-[11px] ${
                    active ? "text-accent-foreground/85" : "text-muted-text"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {!showHeader && (
          <p className="font-mono text-xs text-muted-text" aria-live="polite">
            Showing {visibleProjects.length} of {projects.length} projects
          </p>
        )}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            wide={project.featured}
          />
        ))}
      </div>
    </div>
  );
}
