"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, GitBranch } from "lucide-react";

const workflows = {
  enterprise: {
    id: "enterprise",
    tab: "EnterpriseOps",
    file: "agent/graph.py",
    runtime: "StateGraph · FastAPI SSE",
    endpoint: "POST /api/chat",
    nodes: [
      {
        id: "planner",
        step: "01",
        label: "Planner Node",
        role: "Gemini 2.5 Flash",
        detail: "Decomposes natural-language directive into ordered MCP tool steps.",
      },
      {
        id: "gate",
        step: "02",
        label: "3-Layer Governance Gate",
        role: "RBAC · Circuit Breaker",
        detail: "Enforces kill switch, 24-tool role matrix, and interrupt/resume clearance.",
      },
      {
        id: "executor",
        step: "03",
        label: "5 MCP Servers (JSON-RPC)",
        role: "Drive · Gmail · Slack · Cal",
        detail: "Runs 15 scoped enterprise tools alongside 3072-dim pgvector RAG retrieval.",
      },
      {
        id: "audit",
        step: "04",
        label: "SHA-256 Audit Ledger",
        role: "Validator & Telemetry",
        detail: "Appends hash-chained audit record and streams live KPI metrics.",
      },
    ],
  },
  autodev: {
    id: "autodev",
    tab: "AutoDev",
    file: "sandbox/manager.py",
    runtime: "Docker 512MB · pytest ≤ 3",
    endpoint: "docker://ephemeral",
    nodes: [
      {
        id: "analyzer",
        step: "01",
        label: "Planner & Ripgrep Analyzer",
        role: "AST & Symbol Search",
        detail: "Extracts exact target line ranges inside cloned repository tree.",
      },
      {
        id: "sandbox",
        step: "02",
        label: "Docker Execution Sandbox",
        role: "512MB RAM · 50k CPU",
        detail: "Applies structured JSON edits inside an egress-restricted container.",
      },
      {
        id: "tester",
        step: "03",
        label: "Self-Healing Test Loop",
        role: "pytest / npm test (≤ 3)",
        detail: "Routes stack traces back to Coder for bounded test-driven repair.",
      },
      {
        id: "reviewer",
        step: "04",
        label: "Diff Reviewer & PR",
        role: "Secret Scan · GitHub",
        detail: "Audits diff for exposed credentials before opening an autodev/fix PR.",
      },
    ],
  },
};

export default function HeroVisual() {
  const [activeKey, setActiveKey] = useState("enterprise");
  const [selectedIdx, setSelectedIdx] = useState(1);
  const prefersReduced = useReducedMotion();

  const current = workflows[activeKey];
  const selectedNode = current.nodes[selectedIdx] || current.nodes[0];

  const handleTabSwitch = (key) => {
    setActiveKey(key);
    setSelectedIdx(1);
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-surface">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-xs text-foreground">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span>{current.file}</span>
        </div>

        <div
          role="tablist"
          aria-label="Inspect system architecture"
          className="inline-flex rounded-md border border-border bg-background p-0.5"
        >
          {Object.values(workflows).map((wf) => {
            const active = wf.id === activeKey;
            return (
              <button
                key={wf.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleTabSwitch(wf.id)}
                className={`rounded px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                  active
                    ? "bg-surface-elevated text-foreground"
                    : "text-muted-text hover:text-foreground"
                }`}
              >
                {wf.tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pipeline Topology */}
      <div className="p-4 sm:p-5">
        <div className="relative space-y-2">
          {/* Vertical Spine */}
          <div
            className="pointer-events-none absolute top-5 bottom-5 left-[23px] w-px bg-border"
            aria-hidden="true"
          >
            {!prefersReduced && (
              <motion.div
                className="h-8 w-px bg-accent"
                animate={{ y: [0, 140, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </div>

          {current.nodes.map((node, index) => {
            const isSelected = index === selectedIdx;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedIdx(index)}
                className={`relative flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  isSelected
                    ? "border-accent/50 bg-accent-soft"
                    : "border-transparent bg-background/70 hover:border-border hover:bg-background"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`relative z-10 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-[11px] font-semibold transition-colors ${
                      isSelected
                        ? "bg-accent text-accent-foreground"
                        : "border border-border bg-surface text-secondary-text"
                    }`}
                  >
                    {node.step}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-foreground sm:text-sm">
                      {node.label}
                    </div>
                    <div className="truncate font-mono text-[11px] text-muted-text">
                      {node.role}
                    </div>
                  </div>
                </div>

                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    isSelected ? "bg-accent" : "bg-border"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Selected Stage Inspector */}
        <div className="mt-4 border-t border-border pt-3.5">
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-medium text-accent">
              {activeKey === "enterprise" ? (
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>STAGE {selectedNode.step}</span>
            </span>
            <span className="text-muted-text">{current.endpoint}</span>
          </div>
          <p className="text-xs leading-relaxed text-secondary-text">
            {selectedNode.detail}
          </p>
        </div>
      </div>

      {/* Status Footer */}
      <div className="flex items-center justify-between border-t border-border bg-background/60 px-4 py-2 font-mono text-[11px] text-muted-text">
        <span>{current.runtime}</span>
        <span className="inline-flex items-center gap-1.5 text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          <span>Verified</span>
        </span>
      </div>
    </div>
  );
}
