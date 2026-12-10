import ArchitectureAccordion from "@/components/projects/ArchitectureAccordion";
import ProjectLinks from "@/components/projects/ProjectLinks";
import ProjectWorkflowPreview from "@/components/projects/previews/ProjectWorkflowPreview";

export default function ProjectCard({ project, wide = false }) {
  const metaHeader = (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs font-semibold text-accent">
          {project.number}
        </span>
        <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
          {project.categoryLabel}
        </span>
      </div>

      {wide && (
        <span className="inline-flex items-center rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-secondary-text">
          Featured
        </span>
      )}
    </div>
  );

  const detailsBlock = (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div>
        {metaHeader}

        <h3 className="mt-3 font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          {project.name}
        </h3>
        <p className="mt-1 text-xs font-medium text-accent sm:text-sm">
          {project.subtitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-secondary-text">
          {project.shortDescription}
        </p>

        <ul
          className="mt-4 flex flex-wrap gap-1.5"
          aria-label={`${project.name} technologies`}
        >
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-lg border border-border bg-surface-elevated/70 px-2.5 py-1 font-mono text-[11px] text-secondary-text"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <ProjectLinks project={project} compact={!wide} />
    </div>
  );

  const previewBlock = (
    <ProjectWorkflowPreview
      previewType={project.previewType}
      previewTitle={project.previewTitle}
    />
  );

  return (
    <article
      className={`soft-card flex h-full min-w-0 flex-col justify-between gap-5 rounded-2xl p-5 transition-colors hover:border-accent-border sm:p-7 ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      {wide ? (
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
            {detailsBlock}
          </div>
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-6">
            {previewBlock}
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-between gap-5">
          {previewBlock}
          {detailsBlock}
        </div>
      )}

      <ArchitectureAccordion
        architecture={project.architecture}
        projectName={project.name}
      />
    </article>
  );
}
