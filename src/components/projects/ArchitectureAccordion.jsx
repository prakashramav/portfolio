"use client";

import { useId, useState } from "react";
import { ChevronDown, Layers } from "lucide-react";

export default function ArchitectureAccordion({ architecture, projectName }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonId = useId();

  return (
    <div className="border-t border-border pt-4">
      <button
        id={buttonId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border border-border bg-surface-elevated/60 px-3.5 py-2.5 text-left text-xs font-semibold text-foreground transition-colors hover:border-accent-border hover:text-accent sm:text-sm"
      >
        <span className="inline-flex items-center gap-2">
          <Layers className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span>Architecture &amp; decisions</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-secondary-text transition-transform duration-200 ${
            open ? "rotate-180 text-accent" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          aria-label={`${projectName} architecture and engineering decisions`}
          className="mt-3 rounded-xl border border-border bg-background/70 p-4 text-xs leading-relaxed text-secondary-text sm:text-sm"
        >
          <p className="font-medium text-foreground">{architecture.summary}</p>
          <ul className="mt-3 space-y-2 border-t border-border pt-3">
            {architecture.decisions.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
