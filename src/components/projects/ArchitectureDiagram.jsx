export default function ArchitectureDiagram({ architecture, projectName }) {
  const { caption, layers } = architecture;

  return (
    <figure
      aria-label={`${projectName} system architecture diagram`}
      className="rounded-xl border border-border bg-surface p-5 sm:p-7"
    >
      <div className="mb-6 flex flex-col gap-1 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          System Topology
        </span>
        <figcaption className="font-mono text-[11px] text-secondary-text">
          {caption}
        </figcaption>
      </div>

      <div className="space-y-1">
        {layers.map((layer, layerIdx) => (
          <div key={layer.title}>
            <div className="rounded-lg border border-border bg-background p-4">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-text">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded border border-border bg-surface text-[10px] text-accent">
                  {String(layerIdx + 1).padStart(2, "0")}
                </span>
                <span>{layer.title}</span>
              </div>

              <div
                className={`grid gap-px overflow-hidden rounded-lg border border-border bg-border ${
                  layer.nodes.length === 1
                    ? "grid-cols-1"
                    : layer.nodes.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {layer.nodes.map((node) => (
                  <div key={node.name} className="bg-surface p-3.5">
                    <div className="text-sm font-semibold text-foreground">
                      {node.name}
                    </div>
                    <div className="mt-1 font-mono text-xs leading-relaxed text-secondary-text">
                      {node.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {layerIdx < layers.length - 1 && (
              <div className="flex justify-center py-0.5" aria-hidden="true">
                <svg
                  width="20"
                  height="28"
                  viewBox="0 0 20 28"
                  fill="none"
                  className="text-accent"
                >
                  <line
                    x1="10"
                    y1="0"
                    x2="10"
                    y2="22"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <path
                    d="M5.5 18.5L10 23.5L14.5 18.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </figure>
  );
}
