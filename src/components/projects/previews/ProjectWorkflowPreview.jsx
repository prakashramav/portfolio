"use client";

import {
  EnterpriseOpsPreview,
  AutoDevPreview,
  ResolveAiPreview,
  DeepResearchPreview,
} from "@/components/projects/previews/AgenticPreviews";
import {
  ResumeAiPreview,
  InterviewAiPreview,
  GrowWisePreview,
  RecruiterAtsPreview,
  RecursiveGridPreview,
} from "@/components/projects/previews/FullStackPreviews";

const PREVIEW_MAP = {
  "resume-ai": ResumeAiPreview,
  "enterprise-ops": EnterpriseOpsPreview,
  "auto-dev": AutoDevPreview,
  "resolve-ai": ResolveAiPreview,
  "deep-research": DeepResearchPreview,
  "interview-ai": InterviewAiPreview,
  growise: GrowWisePreview,
  recruiter: RecruiterAtsPreview,
  "recursive-grid": RecursiveGridPreview,
};

export default function ProjectWorkflowPreview({ previewType, previewTitle }) {
  const PreviewComponent = PREVIEW_MAP[previewType];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface-elevated/55">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface/80 px-3.5 py-2.5">
        <span className="font-mono text-[11px] font-semibold text-foreground">
          {previewTitle}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span>Sample data · Local</span>
        </span>
      </div>

      <div className="p-3.5 sm:p-4">
        {PreviewComponent ? <PreviewComponent /> : null}
      </div>
    </div>
  );
}
