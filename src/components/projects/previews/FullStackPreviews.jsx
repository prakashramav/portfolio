"use client";

import { useState } from "react";
import { RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";

const RESUME_ROLES = [
  {
    id: "fullstack",
    label: "Full-Stack",
    required: ["Next.js", "React", "Express", "MongoDB", "JWT", "Zod", "Tailwind CSS", "Docker"],
  },
  {
    id: "backend",
    label: "Backend API",
    required: ["Node.js", "Express", "MongoDB", "PostgreSQL", "JWT", "Rate Limiting", "PDFKit", "Redis"],
  },
  {
    id: "applied-ai",
    label: "Applied AI",
    required: ["Gemini API", "LangGraph", "MCP", "pgvector", "FastAPI", "Prompt Guardrails", "Express", "MongoDB"],
  },
];

const INITIAL_RESUME_SKILLS = [
  "Next.js",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "JWT",
  "Tailwind CSS",
  "Gemini API",
  "PDFKit",
];

export function ResumeAiPreview() {
  const [roleId, setRoleId] = useState("fullstack");
  const [candidateSkills, setCandidateSkills] = useState(INITIAL_RESUME_SKILLS);

  const role = RESUME_ROLES.find((r) => r.id === roleId) || RESUME_ROLES[0];
  const matched = role.required.filter((kw) => candidateSkills.includes(kw));
  const missing = role.required.filter((kw) => !candidateSkills.includes(kw));
  const score = Math.round((matched.length / role.required.length) * 100);

  const toggleSkill = (kw) => {
    setCandidateSkills((prev) =>
      prev.includes(kw) ? prev.filter((item) => item !== kw) : [...prev, kw]
    );
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Target role">
          {RESUME_ROLES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={roleId === item.id}
              onClick={() => setRoleId(item.id)}
              className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                roleId === item.id
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-surface text-secondary-text hover:border-accent-border hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-accent">
          {score}% sample match
        </span>
      </div>

      <div className="rounded-lg border border-border bg-surface p-3 space-y-2.5">
        <p className="text-[11px] text-secondary-text">
          Toggle sample résumé keywords to compare overlap against the selected role:
        </p>

        <div className="flex flex-wrap gap-1.5">
          {role.required.map((kw) => {
            const hasKw = candidateSkills.includes(kw);
            return (
              <button
                key={kw}
                type="button"
                aria-pressed={hasKw}
                onClick={() => toggleSkill(kw)}
                className={`min-h-[30px] rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                  hasKw
                    ? "border-success/35 bg-success-soft text-success"
                    : "border-warning/35 bg-warning-soft text-warning"
                }`}
              >
                {hasKw ? `✓ ${kw}` : `+ ${kw}`}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2 font-mono text-[10px] text-muted-text">
          <span>
            Matched {matched.length}/{role.required.length} · Missing: {missing.length}
          </span>
          <button
            type="button"
            onClick={() => setCandidateSkills(INITIAL_RESUME_SKILLS)}
            className="text-accent hover:underline"
          >
            Reset sample
          </button>
        </div>
      </div>
    </div>
  );
}

const INTERVIEW_TOPICS = {
  Frontend: [
    {
      q: "Why move data-fetching layouts to Server Components in Next.js App Router?",
      points: [
        "Reduces client JS bundle by keeping static markup and secrets on the server.",
        "Streams Suspense boundaries before slower client widgets hydrate.",
      ],
    },
    {
      q: "How do you prevent stale closures inside interactive React hooks?",
      points: [
        "Use functional state setters (`prev => ...`) or clean dependency arrays.",
        "Keep derived values computed synchronously during render rather than duplicated state.",
      ],
    },
  ],
  Backend: [
    {
      q: "How do httpOnly JWT cookies compare to Authorization Bearer headers?",
      points: [
        "httpOnly cookies shield tokens from client JS reads against XSS.",
        "Cross-origin deployments need explicit CORS credentials or same-origin proxy rewrites.",
      ],
    },
    {
      q: "Why pair per-user rate limiting with database transactions on booking slots?",
      points: [
        "Token-bucket limits throttle bursts before database queries execute.",
        "Row/status checks prevent double-booking under concurrent submissions.",
      ],
    },
  ],
  "System Design": [
    {
      q: "How would you design safe human approval pauses in an AI workflow?",
      points: [
        "Checkpoint graph state before high-risk mutations and emit a pending approval ID.",
        "Verify approver role in backend code before resuming execution.",
      ],
    },
    {
      q: "Why separate read-only retrieval tools from transactional write tools?",
      points: [
        "Limits blast radius if an upstream prompt or classifier misroutes a query.",
        "Allows strict ownership and dollar-cap checks only on mutation boundaries.",
      ],
    },
  ],
};

export function InterviewAiPreview() {
  const topics = Object.keys(INTERVIEW_TOPICS);
  const [topic, setTopic] = useState(topics[0]);
  const [idx, setIdx] = useState(0);
  const [showPoints, setShowPoints] = useState(true);

  const list = INTERVIEW_TOPICS[topic];
  const current = list[idx % list.length];

  const handleTopic = (nextTopic) => {
    setTopic(nextTopic);
    setIdx(0);
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Interview topic">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={topic === t}
            onClick={() => handleTopic(t)}
            className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              topic === t
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-surface text-secondary-text hover:border-accent-border hover:text-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-surface p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted-text">
          <span>
            {topic} · Question {(idx % list.length) + 1}/{list.length}
          </span>
          <button
            type="button"
            onClick={() => setShowPoints((p) => !p)}
            className="text-accent hover:underline"
          >
            {showPoints ? "Hide points" : "Show points"}
          </button>
        </div>

        <p className="font-semibold text-foreground">{current.q}</p>

        {showPoints && (
          <ul className="space-y-1 border-t border-border pt-2 text-[11px] text-secondary-text">
            {current.points.map((pt) => (
              <li key={pt}>• {pt}</li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            aria-label="Previous question"
            onClick={() => setIdx((i) => (i - 1 + list.length) % list.length)}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-border bg-surface-elevated px-2.5 py-1 text-[11px] font-medium text-foreground hover:border-accent-border"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            aria-label="Next question"
            onClick={() => setIdx((i) => (i + 1) % list.length)}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground hover:bg-accent-hover"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

const GROWISE_MONTHS = [
  {
    id: "sep",
    label: "Sep 2026",
    income: 42000,
    spent: 25400,
    categories: [
      { name: "Housing", amount: 12000 },
      { name: "Food", amount: 6400 },
      { name: "Transport", amount: 3600 },
      { name: "Utilities", amount: 3400 },
    ],
  },
  {
    id: "oct",
    label: "Oct 2026",
    income: 42000,
    spent: 28900,
    categories: [
      { name: "Housing", amount: 12000 },
      { name: "Food", amount: 8100 },
      { name: "Transport", amount: 4800 },
      { name: "Utilities", amount: 4000 },
    ],
  },
  {
    id: "nov",
    label: "Nov 2026",
    income: 45000,
    spent: 23800,
    categories: [
      { name: "Housing", amount: 12000 },
      { name: "Food", amount: 5800 },
      { name: "Transport", amount: 2900 },
      { name: "Utilities", amount: 3100 },
    ],
  },
];

export function GrowWisePreview() {
  const [monthId, setMonthId] = useState("oct");
  const month = GROWISE_MONTHS.find((m) => m.id === monthId) || GROWISE_MONTHS[0];
  const saved = month.income - month.spent;

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select sample month">
        {GROWISE_MONTHS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={monthId === m.id}
            onClick={() => setMonthId(m.id)}
            className={`min-h-[34px] rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              monthId === m.id
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border bg-surface text-secondary-text hover:border-accent-border hover:text-foreground"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-surface p-3 space-y-3">
        <div className="grid grid-cols-3 gap-2 text-center font-mono">
          <div className="rounded-lg bg-background/80 p-2">
            <div className="text-[10px] text-muted-text">Income</div>
            <div className="mt-0.5 font-semibold text-foreground">
              &#8377;{month.income.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="rounded-lg bg-background/80 p-2">
            <div className="text-[10px] text-muted-text">Spent</div>
            <div className="mt-0.5 font-semibold text-warning">
              &#8377;{month.spent.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="rounded-lg bg-background/80 p-2">
            <div className="text-[10px] text-muted-text">Saved</div>
            <div className="mt-0.5 font-semibold text-success">
              &#8377;{saved.toLocaleString("en-IN")}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {month.categories.map((cat) => {
            const pct = Math.round((cat.amount / month.spent) * 100);
            return (
              <div key={cat.name} className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-foreground">{cat.name}</span>
                  <span className="text-secondary-text">
                    &#8377;{cat.amount.toLocaleString("en-IN")} ({pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const ATS_STAGES = ["New", "Reviewed", "Shortlisted", "Rejected", "No Show"];

const INITIAL_APPLICANTS = [
  { id: "a1", name: "Aarav Mehta", role: "Frontend Intern", stage: "New" },
  { id: "a2", name: "Priya Nair", role: "Backend Engineer", stage: "Reviewed" },
  { id: "a3", name: "Kabir Sen", role: "Full-Stack Intern", stage: "Shortlisted" },
  { id: "a4", name: "Neha Rao", role: "Frontend Intern", stage: "New" },
];

export function RecruiterAtsPreview() {
  const [applicants, setApplicants] = useState(INITIAL_APPLICANTS);
  const [selectedId, setSelectedId] = useState("a1");

  const active = applicants.find((a) => a.id === selectedId) || applicants[0];

  const counts = ATS_STAGES.reduce((acc, st) => {
    acc[st] = applicants.filter((a) => a.stage === st).length;
    return acc;
  }, {});

  const moveStage = (nextStage) => {
    setApplicants((prev) =>
      prev.map((a) => (a.id === active.id ? { ...a, stage: nextStage } : a))
    );
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5">
        {ATS_STAGES.map((stage) => (
          <div
            key={stage}
            className="rounded-lg border border-border bg-surface px-2 py-1.5 text-center"
          >
            <div className="truncate font-mono text-[10px] text-muted-text">{stage}</div>
            <div className="mt-0.5 font-heading text-sm font-bold text-foreground">
              {counts[stage]}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-surface p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {applicants.map((app) => (
              <button
                key={app.id}
                type="button"
                aria-pressed={app.id === active.id}
                onClick={() => setSelectedId(app.id)}
                className={`min-h-[30px] rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  app.id === active.id
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-border bg-background/60 text-secondary-text hover:text-foreground"
                }`}
              >
                {app.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setApplicants(INITIAL_APPLICANTS)}
            className="inline-flex items-center gap-1 font-mono text-[10px] text-accent hover:underline"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="text-[11px] text-secondary-text">
          Move <span className="font-semibold text-foreground">{active.name}</span> ({active.role}) to stage:
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ATS_STAGES.map((stage) => (
            <button
              key={stage}
              type="button"
              aria-pressed={active.stage === stage}
              onClick={() => moveStage(stage)}
              className={`min-h-[32px] rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                active.stage === stage
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-surface-elevated text-secondary-text hover:border-accent-border hover:text-foreground"
              }`}
            >
              {stage}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const INITIAL_GRID = [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
];
const LOCK_LIMIT = 15;

export function RecursiveGridPreview() {
  const [grid, setGrid] = useState(INITIAL_GRID);

  const handleCellClick = (row, col) => {
    setGrid((prev) => {
      if (prev[row][col] >= LOCK_LIMIT) return prev;
      const next = prev.map((r) => [...r]);
      next[row][col] += 1;
      const value = next[row][col];

      // Original rule from useGridLogic.jsx:
      // Divisible by 3 decrements right neighbor (col < 2) if unlocked
      if (value % 3 === 0 && col < 2 && next[row][col + 1] < LOCK_LIMIT) {
        next[row][col + 1] -= 1;
      }

      // Divisible by 5 adds +2 to bottom neighbor (row < 2) if unlocked
      if (value % 5 === 0 && row < 2 && next[row + 1][col] < LOCK_LIMIT) {
        next[row + 1][col] += 2;
      }

      return next;
    });
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-2 text-secondary-text">
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#E0E0E0] border border-border" />
            Even
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#1A237E]" />
            Odd
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#DC2626]" />
            &ge;15 Locked
          </span>
        </div>

        <button
          type="button"
          onClick={() => setGrid(INITIAL_GRID)}
          className="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 font-medium text-foreground hover:border-accent-border hover:text-accent"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div className="mx-auto grid max-w-[216px] grid-cols-3 gap-2">
        {grid.map((rowValues, rIdx) =>
          rowValues.map((value, cIdx) => {
            const isLocked = value >= LOCK_LIMIT;
            const isEven = value % 2 === 0;
            const cellStyle = isLocked
              ? "bg-[#DC2626] text-white cursor-not-allowed border-[#B91C1C]"
              : isEven
              ? "bg-[#E2E0EC] text-[#1D172B] border-[#C9C3DE] hover:scale-[1.03]"
              : "bg-[#1A237E] text-white border-[#141B63] hover:scale-[1.03]";

            return (
              <button
                key={`${rIdx}-${cIdx}`}
                type="button"
                disabled={isLocked}
                onClick={() => handleCellClick(rIdx, cIdx)}
                aria-label={`Row ${rIdx + 1} Column ${cIdx + 1}, value ${value}, ${
                  isLocked ? "locked" : isEven ? "even" : "odd"
                }`}
                className={`flex aspect-square items-center justify-center rounded-lg border font-heading text-lg font-bold shadow-[2px_2px_0_rgba(29,23,43,0.4)] transition-transform ${cellStyle}`}
              >
                {value}
              </button>
            );
          })
        )}
      </div>

      <p className="text-center font-mono text-[10px] text-muted-text">
        Click: +1 · %3: right -1 · %5: below +2 · &ge;15 locks
      </p>
    </div>
  );
}
