export default function ArchitectureDiagram({ systemFlow, projectName }) {
  return (
    <figure
      aria-label={`${projectName} system flow diagram`}
      className="soft-card rounded-2xl p-5 sm:p-7"
    >
      <div className="mb-6 flex flex-col gap-1.5 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          System Flow
        </span>
        <figcaption className="font-mono text-xs text-secondary-text">
          {systemFlow.caption}
        </figcaption>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {systemFlow.steps.map((node) => (
          <li
            key={node.step}
            className="flex flex-col justify-between rounded-xl border border-border bg-background/75 p-4"
          >
            <div>
              <span className="inline-flex h-6 items-center rounded-lg border border-accent-border bg-accent-soft px-2 font-mono text-[11px] font-semibold text-accent">
                Step {node.step}
              </span>
              <h3 className="mt-3 font-heading text-sm font-semibold text-foreground sm:text-base">
                {node.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-secondary-text">
                {node.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
