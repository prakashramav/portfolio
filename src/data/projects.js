export const projectFilters = [
  "All work",
  "Full stack",
  "Applied AI",
  "Agentic AI",
  "Frontend",
];

export const projects = [
  {
    slug: "resume-ai",
    number: "01",
    featured: true,
    name: "Resume AI",
    subtitle: "AI Resume Builder, ATS Analyzer & PDF Generator",
    categoryLabel: "Full stack · Applied AI",
    categories: ["Full stack", "Applied AI"],
    shortDescription:
      "Decoupled Next.js 16 frontend and Express 5 + MongoDB backend that stores multi-section resumes, scores job-description keyword gaps with Gemini and deterministic stemming, generates interview prep questions, and exports A4 PDFs with PDFKit.",
    stack: [
      "Next.js 16",
      "React 19",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "Google Gemini",
      "PDFKit",
      "JWT",
      "Zod",
    ],
    links: {
      repo: "https://github.com/prakashramav/ResumeAI",
      demo: "https://resumeaii.vercel.app/",
      demoLabel: "Live app",
      restricted: false,
      deploymentNote:
        "Frontend is live on Vercel; authenticated builder, ATS check, and PDF download routes rewrite /api/* to the Express API on Render (may cold-start).",
    },
    previewType: "resume-ai",
    previewTitle: "ATS Role Keyword Comparison",
    architecture: {
      summary:
        "Next.js 16 rewrites /api/* requests to a Node.js + Express 5 REST server backed by Mongoose/MongoDB, httpOnly JWT cookie auth, Gemini 2.5 Flash-Lite/Flash routes, and PDFKit A4 document generation.",
      decisions: [
        "Proxies client /api/* calls through next.config.mjs rewrites to Render so httpOnly, sameSite=none JWT cookies authenticate cleanly across deployments.",
        "Blends 40% deterministic keyword stemming (TECH_KEYWORDS) with 60% Gemini semantic ATS analysis—falling back to 100% deterministic keyword scoring when AI returns 0.",
        "Renders Modern, Classic, and Minimal A4 templates directly in Node using PDFKit instead of launching headless Chromium in production.",
      ],
    },
    caseStudy: {
      problem:
        "Job seekers frequently tailor resumes blindly without knowing which technical terms a job description prioritizes, while client-side resume tools expose API keys or produce inconsistent multi-page PDF layouts when relying on browser print styles.",
      implementation: [
        {
          area: "Frontend & Cookie Proxy",
          detail:
            "Built with Next.js 16 App Router, React 19, Tailwind CSS v4, and Axios (`frontend/app/lib/api.js`), using `next.config.mjs` rewrites to forward `/api/:path*` to the Express backend so `httpOnly` JWT cookies travel cleanly without exposing tokens to `localStorage`.",
        },
        {
          area: "Express 5 + MongoDB API",
          detail:
            "Implemented modular Express routers (`routes/auth.js`, `resumes.js`, `ai.js`, `ats.js`, `interview.js`) with Mongoose schemas (`User`, `Resume`), Zod request validation, and dual IP rate limiting (`100 req / 15m` global, `20 req / 1h` on `/api/ai`).",
        },
        {
          area: "Hybrid ATS & Gemini Routing",
          detail:
            "`routes/ats.js` tokenizes and stems resume sections against `TECH_KEYWORDS` and combines that deterministic match (`40%`) with Gemini 2.5 Flash-Lite (`60%`, falling back to Gemini 2.5 Flash on quota limits). `routes/resumes.js` streams A4 PDFs via `PDFKit` (`lib/pdfGenerators.js`).",
        },
      ],
      systemFlow: {
        caption: "Next.js 16 Rewrites → Express 5 API & Rate Limiter → MongoDB + Gemini 2.5 + PDFKit",
        steps: [
          {
            step: "01",
            title: "Next.js Client & Rewrite Proxy",
            detail: "Dashboard and editor send relative `/api/*` requests with `withCredentials: true`.",
          },
          {
            step: "02",
            title: "Express Middleware & Zod Auth",
            detail: "Verifies `httpOnly` JWT cookie, applies `express-rate-limit`, and validates payloads.",
          },
          {
            step: "03",
            title: "ATS Engine & Gemini Routes",
            detail: "Runs deterministic keyword stemming + Gemini 2.5 Flash-Lite/Flash bullet & interview generation.",
          },
          {
            step: "04",
            title: "MongoDB & PDFKit Export",
            detail: "Persists resume documents in Mongoose and streams `modern`, `classic`, or `minimal` A4 PDFs.",
          },
        ],
      },
      tradeoff: {
        title: "Pure-Node PDFKit generation vs. headless Puppeteer rendering",
        decision:
          "Used PDFKit (`lib/pdfGenerators.js`) inside Express routes (`GET /api/resumes/:id/download`) to draw A4 templates programmatically, even though `puppeteer` remains listed in `backend/package.json`.",
        rationale:
          "Programmatic PDFKit drawing runs in milliseconds with negligible memory overhead inside standard Node containers, avoiding Chromium cold-starts and binary maintenance on Render.",
        downside:
          "Template layouts require explicit coordinate and line-wrapping updates in JavaScript rather than reusing HTML/CSS templates directly.",
      },
    },
  },
  {
    slug: "enterprise-ops-agent",
    number: "02",
    featured: false,
    name: "EnterpriseOps Agent",
    subtitle: "Governed MCP Multi-Agent Operations Platform",
    categoryLabel: "Applied AI · Agentic AI",
    categories: ["Applied AI", "Agentic AI"],
    shortDescription:
      "FastAPI and LangGraph StateGraph platform executing natural-language directives across five in-process Model Context Protocol (MCP) servers with RBAC policies, human approval interrupts, an emergency circuit breaker, and a SHA-256 audit log.",
    stack: [
      "Next.js 16",
      "FastAPI",
      "LangGraph",
      "MCP (JSON-RPC 2.0)",
      "Google Gemini",
      "pgvector",
      "PostgreSQL",
      "SSE",
    ],
    links: {
      repo: "https://github.com/prakashramav/Autonomous_Operations_Agent",
      demo: "https://autonomous-operations-agent-ys6l.vercel.app/",
      demoLabel: "Live app",
      restricted: false,
      deploymentNote:
        "Frontend and FastAPI backend (`autonomous-operations-agent.vercel.app`) are live; the five MCP tool servers run as in-process JSON-RPC 2.0 connectors with embedded vector fallback.",
    },
    previewType: "enterprise-ops",
    previewTitle: "Approval Gate & Audit Stepper",
    architecture: {
      summary:
        "A 6-node LangGraph StateGraph (`planner_node` → `tool_selector_node` → `human_approval_gate` → `executor_node` → `validator_node` → `synthesizer_node`) streams SSE updates while validating every call against RBAC and circuit-breaker guardrails.",
      decisions: [
        "Separates read-only discovery (`EMPLOYEE`) from high-risk outbound dispatch (`MANAGER` + mandatory LangGraph `GraphInterrupt` pause) in Python policy code rather than LLM instructions.",
        "Chains every audit event with `SHA-256` (`previous_hash` → `integrity_hash`) inside `AuditLogger` for tamper-evident inspection.",
        "Supports native `pgvector` cosine similarity when PostgreSQL is reachable and falls back automatically to `data/rag_vector_index.json`.",
      ],
    },
    caseStudy: {
      problem:
        "Connecting an LLM directly to corporate Drive, Gmail, Slack, Calendar, and task trackers without deterministic access checks allows low-privilege users to trigger high-impact external communications with no supervisor pause or verifiable trail.",
      implementation: [
        {
          area: "LangGraph StateGraph & Interrupts",
          detail:
            "`backend/app/agent/graph.py` compiles a 6-node graph with `MemorySaver` checkpointing so `human_approval_gate` suspends execution via `GraphInterrupt` on high-risk actions and resumes via `Command(resume=...)` from `/api/chat/approve`.",
        },
        {
          area: "Governance & SHA-256 Audit Ledger",
          detail:
            "`backend/app/governance/guardrails.py` and `policies.py` evaluate a global `CircuitBreakerState`, role hierarchy (`EMPLOYEE`, `MANAGER`, `ADMIN`) across a 22-rule `ENTERPRISE_POLICY_MATRIX`, and append hash-chained `AuditRecord` entries.",
        },
        {
          area: "5 MCP Servers & Vector RAG",
          detail:
            "`backend/app/mcp/manager.py` registers 5 in-process `MCPServer` instances (Drive, Gmail, Slack, Calendar, Tasks) and pairs them with `VectorStore` (`app/rag/vector_store.py`) supporting `pgvector` and local JSON cosine search.",
        },
      ],
      systemFlow: {
        caption: "Next.js Console → FastAPI SSE → LangGraph StateGraph & Guardrails → 5 MCP Servers + Audit Log",
        steps: [
          {
            step: "01",
            title: "Directive & Plan Creation",
            detail: "`planner_node` decomposes the user prompt into structured tool steps streamed over SSE.",
          },
          {
            step: "02",
            title: "Circuit Breaker & RBAC Gate",
            detail: "`validate_execution_guardrails` checks kill-switch state and minimum role rank before execution.",
          },
          {
            step: "03",
            title: "LangGraph Human Approval Gate",
            detail: "High-risk tools like `gmail_send_message` raise `GraphInterrupt` until a Manager approves.",
          },
          {
            step: "04",
            title: "MCP Execution & SHA-256 Audit",
            detail: "Dispatches to the target MCP server, records metrics, and chains a SHA-256 audit entry.",
          },
        ],
      },
      tradeoff: {
        title: "In-memory LangGraph MemorySaver & embedded vector fallback vs. required stateful infra",
        decision:
          "Used `MemorySaver` checkpoints and an embedded `rag_vector_index.json` fallback alongside optional `pgvector` in `VectorStore` instead of requiring live Postgres and OAuth tokens on every deployment.",
        rationale:
          "Allows the serverless Vercel FastAPI backend and UI console to demonstrate multi-step planning, approval interrupts, and audit hashing reliably without external database downtime.",
        downside:
          "Checkpointed thread state and custom audit entries live per worker memory until backed by persistent PostgreSQL storage.",
      },
    },
  },
  {
    slug: "auto-dev-agent",
    number: "03",
    featured: false,
    name: "AutoDev-Agent",
    subtitle: "Docker-Sandboxed Autonomous Coding & PR Pipeline",
    categoryLabel: "Applied AI · Agentic AI",
    categories: ["Applied AI", "Agentic AI"],
    shortDescription:
      "LangGraph coding pipeline that clones a target repository into an ephemeral, capability-dropped Docker container, locates symbols via ripgrep, patches code, iterates on failing test feedback (up to 3 retries), scans the diff for secrets, and opens a GitHub PR.",
    stack: [
      "Next.js 16",
      "TypeScript",
      "FastAPI",
      "LangGraph",
      "Docker",
      "Google Gemini",
      "PostgreSQL",
      "Redis",
    ],
    links: {
      repo: "https://github.com/prakashramav/AutoDev-Agent",
      demo: "https://auto-dev-agent.vercel.app/",
      demoLabel: "UI preview",
      restricted: true,
      deploymentNote:
        "Flagged: the Vercel URL hosts the frontend UI only (`API: localhost:8000`); live sandbox runs require a local FastAPI server and Docker Desktop daemon (`autodev-agent.onrender.com/health` timed out).",
    },
    previewType: "auto-dev",
    previewTitle: "Plan, Test Loop & Diff Review",
    architecture: {
      summary:
        "7-node LangGraph supervisor (`inspect` → `plan` → `analyze` → `modify` ↔ `test` → `review` → `create_pr`) backed by `SandboxManager` executing every clone, edit, and test command inside `docker exec`.",
      decisions: [
        "Hardens each ephemeral container (`--cap-drop ALL`, `--read-only`, `--security-opt no-new-privileges`, `--pids-limit=64`, memory/CPU quotas) and pipes edits as base64 over `docker exec -i` without touching `/tmp` on the host.",
        "Uses targeted `ripgrep` searches in `CodeSearch` rather than indexing entire repositories into embeddings on every ephemeral run.",
        "Caps self-healing test iterations (`max_iterations = 3`) and runs regex secret-leak heuristics before creating a PR.",
      ],
    },
    caseStudy: {
      problem:
        "Unverified LLM code suggestions often fail compilation or break existing tests, while executing untrusted cloned repositories directly on a host server creates severe security and infinite-retry cost risks.",
      implementation: [
        {
          area: "Ephemeral Docker SandboxManager",
          detail:
            "`backend/sandbox/manager.py` and `config.py` provision isolated containers with `--cap-drop ALL`, read-only rootfs plus bounded `tmpfs` mounts, `pids-limit=64`, and CPU/memory caps, tearing containers down cleanly in `__aexit__`.",
        },
        {
          area: "7-Node LangGraph Supervisor",
          detail:
            "`backend/agents/supervisor.py` wires `inspect_node`, `plan_node` (with `CodeSearch`), `analyze_node`, `modify_node` (`CodeAgent`), `test_node` (`TestAgent`), `review_node` (`ReviewAgent`), and `create_pr_node`.",
        },
        {
          area: "Diff Security Review & UI",
          detail:
            "`agents/reviewer.py` scans added diff lines with regex heuristics for tokens (`ghp_`, `sk-`, `AKIA`, private keys) plus Gemini structured diff review, while the Next.js 16 dashboard submits and tracks runs.",
        },
      ],
      systemFlow: {
        caption: "Issue Intake → FastAPI + Queue → Docker Sandbox (Inspect → Plan → Edit ↔ Test ≤ 3) → Secret Scan → PR",
        steps: [
          {
            step: "01",
            title: "Sandbox Clone & Inspect",
            detail: "Shallow-clones target repo inside `--read-only` Docker container and detects language/test runner.",
          },
          {
            step: "02",
            title: "Planner & Ripgrep Search",
            detail: "Generates targeted search queries to pull exact symbol context instead of full-repo dumps.",
          },
          {
            step: "03",
            title: "Bounded Edit & Test Loop",
            detail: "Applies structured patches via `docker exec` and feeds failing test traces back up to 3 rounds.",
          },
          {
            step: "04",
            title: "Diff Review & PR Gate",
            detail: "Aborts if diff is empty or secret regex triggers; otherwise commits `autodev/fix-*` and opens a PR.",
          },
        ],
      },
      tradeoff: {
        title: "Targeted ripgrep retrieval & 3-iteration cap vs. full-repo embeddings & open-ended retries",
        decision:
          "Paired fast in-container `ripgrep` queries (`CodeSearch`) with a strict `max_iterations` retry ceiling of 3 inside `should_continue_testing`.",
        rationale:
          "Eliminates per-run vector indexing overhead on short-lived clones and guarantees bounded token consumption and predictable termination when a bug cannot be fixed automatically.",
        downside:
          "Fixes requiring deep cross-module refactoring beyond the matched search symbols or more than three repair iterations terminate without a PR for human follow-up.",
      },
    },
  },
  {
    slug: "resolve-ai",
    number: "04",
    featured: false,
    name: "ResolveAI",
    subtitle: "Least-Privilege Multi-Agent Customer Resolution Engine",
    categoryLabel: "Applied AI · Agentic AI",
    categories: ["Applied AI", "Agentic AI"],
    shortDescription:
      "LangGraph supervisor that routes support requests across read-only RAG and Order sub-agents and a guarded transactional Refund agent—enforcing injection quarantine, IDOR ownership checks, dollar/window caps, PII log masking, and human escalation.",
    stack: [
      "Next.js 16",
      "TypeScript",
      "FastAPI",
      "LangGraph",
      "SQLAlchemy",
      "PostgreSQL",
      "Google Gemini",
      "pytest",
    ],
    links: {
      repo: "https://github.com/prakashramav/resolution_agent",
      demo: "https://resolution-agent-u9bo.vercel.app/",
      demoLabel: "UI preview",
      restricted: true,
      deploymentNote:
        "Flagged: the Vercel frontend defaults to `http://localhost:8000/api` unless built with `NEXT_PUBLIC_API_URL`, and `resolution-agent-ten.vercel.app/api/health` is deployed at Phase 1 scaffold.",
    },
    previewType: "resolve-ai",
    previewTitle: "Policy Routing & Escalation Demo",
    architecture: {
      summary:
        "Supervisor routes sanitized turns between read-only `rag_agent` / `order_agent` and transactional `refund_agent`, while deterministic Python guards verify order ownership, $150/$200 monetary caps, and 30-day delivery windows before SQLAlchemy commits.",
      decisions: [
        "Enforces tool separation across sub-agents so FAQ and order-lookup nodes cannot invoke `create_refund` or `create_replacement`.",
        "Checks IDOR ownership (`verify_order_ownership`), 30-day delivery windows, and `$150` refund / `$200` replacement limits in Python code rather than relying on prompt compliance.",
        "Sanitizes `events_log` with `sanitize_for_logging` to mask credit-card and phone PII before surfacing audit events.",
      ],
    },
    caseStudy: {
      problem:
        "Giving a single conversational agent unrestricted access to refund and replacement mutations exposes support workflows to prompt-injection overrides, cross-customer IDOR lookups, and unreviewed payouts above policy limits.",
      implementation: [
        {
          area: "Least-Privilege LangGraph Graph",
          detail:
            "`backend/app/agents/graph.py` connects `supervisor`, `rag_agent`, `order_agent` (with dynamic mid-turn handoff to `refund_agent`), `refund_agent`, and `escalation` over a shared `MultiAgentState`.",
        },
        {
          area: "Security & Monetary Guardrails",
          detail:
            "`backend/app/security/` provides `<untrusted_data>` quarantine, injection pattern detection, `verify_order_ownership`, and PII masking; `refund_agent.py` enforces `$150` autonomous refund and `$200` / `30`-day replacement caps before creating escalation tickets.",
        },
        {
          area: "Test & Evaluation Suite",
          detail:
            "Includes seven phase test modules under `backend/tests/` (`test_db_and_tools.py` through `test_phase7_eval.py`) and a 20-scenario evaluation script (`eval_report.md`).",
        },
      ],
      systemFlow: {
        caption: "Customer Request → Injection Quarantine → Supervisor → Read-Only / Refund Agent → Policy Gates / Escalation",
        steps: [
          {
            step: "01",
            title: "Quarantine & Classification",
            detail: "Wraps customer text in `<untrusted_data>` boundaries and checks for injection overrides.",
          },
          {
            step: "02",
            title: "Sub-Agent Routing",
            detail: "Routes policy FAQs to `rag_agent`, tracking to `order_agent`, and claims to `refund_agent`.",
          },
          {
            step: "03",
            title: "IDOR & Monetary Policy Gates",
            detail: "Verifies customer-order ownership, 30-day delivery window, and `$150` / `$200` auto-approval limits.",
          },
          {
            step: "04",
            title: "Commit or Escalate + PII Scrub",
            detail: "Commits resolution or opens `escalated` ticket for human review, masking PII in `events_log`.",
          },
        ],
      },
      tradeoff: {
        title: "Deterministic Python policy middleware vs. LLM-judged refund approvals",
        decision:
          "Implemented ownership checks, delivery-window arithmetic, and `$150`/`$200` dollar limits inside Python (`refund_agent.py` and `app/security/`) rather than letting Gemini decide payout eligibility via prompts.",
        rationale:
          "Prompt-level rules can be bypassed by adversarial inputs; deterministic application checks make financial boundaries auditable and unit-testable without model variance.",
        downside:
          "Policy exceptions (such as slightly expired delivery windows for VIP cases) always route to the human escalation queue rather than being resolved autonomously.",
      },
    },
  },
  {
    slug: "deep-research-agent",
    number: "05",
    featured: false,
    name: "DeepResearch Agent",
    subtitle: "8-Stage Fact-Checked Multi-Agent Research Pipeline",
    categoryLabel: "Applied AI · Agentic AI",
    categories: ["Applied AI", "Agentic AI"],
    shortDescription:
      "LangGraph research pipeline that decomposes questions into sub-angles, runs parallel Tavily web queries with quality-gated retries, extracts and cross-checks claims for conflicts, and audits inline [1], [2] citations before exporting reports.",
    stack: [
      "Next.js 16",
      "React 19",
      "FastAPI",
      "LangGraph",
      "Tavily",
      "Google Gemini",
      "PostgreSQL",
      "Redis",
    ],
    links: {
      repo: "https://github.com/prakashramav/deepsearch_agent",
      demo: "https://deepsearch-agent-ng7h.vercel.app/",
      demoLabel: "UI preview",
      restricted: true,
      deploymentNote:
        "Flagged: the Vercel frontend (`frontend/lib/api.js`) targets `http://localhost:8000` when `NEXT_PUBLIC_API_URL` is unset, with no hosted FastAPI backend configured in repo metadata.",
    },
    previewType: "deep-research",
    previewTitle: "Research Plan, Evidence & Citations",
    architecture: {
      summary:
        "Supervisor LangGraph (`planner` → `researcher` → conditional `refine_research` if `< 3` sources → `extractor` → `fact_checker` → `analyst` → `writer` → `citation_agent`) backed by PostgreSQL (`runs`, `sources`, `claims`) and Markdown/HTML export.",
      decisions: [
        "Inserts a conditional `supervisor_evaluate_research` quality gate after initial Tavily searches, broadening the query once when fewer than 3 unique sources are found.",
        "Separates claim extraction (`extractor.py`) and cross-source conflict detection (`fact_checker.py`) from report prose generation (`writer.py`).",
        "Verifies inline `[1]`, `[2]` references in `citation_agent.py` against stored source URLs and falls back to keyword overlap heuristics if LLM JSON parsing fails.",
      ],
    },
    caseStudy: {
      problem:
        "Single-turn LLM search often repeats whatever snippet ranks first, hides numerical contradictions across sources, and fabricates plausible-looking bibliography links that do not exist in retrieved evidence.",
      implementation: [
        {
          area: "Supervisor StateGraph & Refinement Gate",
          detail:
            "`backend/app/agents/supervisor.py` orchestrates 8 stages plus a conditional `refine_research` retry branch whenever deduplicated Tavily sources fall below `MIN_SOURCES_THRESHOLD = 3`.",
        },
        {
          area: "Conflict Detection & Citation Auditing",
          detail:
            "`fact_checker.py` marks each claim with `verified` and `conflict_flag` (including a multi-source term-overlap fallback), while `citation_agent.py` validates inline `[n]` markers against collected sources and computes citation coverage.",
        },
        {
          area: "Inspection UI & Export",
          detail:
            "The Next.js frontend polls `/api/v1/research/{runId}`, `/sources`, and `/claims` via `hooks/useResearch.js`, while `app/export.py` serves Markdown and printable HTML reports.",
        },
      ],
      systemFlow: {
        caption: "Question Input → Planner → Concurrent Tavily Search (Gate ≥ 3) → Extractor & FactChecker → Writer & Citation Audit",
        steps: [
          {
            step: "01",
            title: "Plan & Concurrent Search",
            detail: "`planner` generates sub-questions; `researcher` runs parallel Tavily queries and deduplicates URLs.",
          },
          {
            step: "02",
            title: "Supervisor Adequacy Gate",
            detail: "Triggers one broadened `refine_research` pass if fewer than 3 distinct sources are returned.",
          },
          {
            step: "03",
            title: "Extraction & Conflict Check",
            detail: "Structures quotes into relational `claims` and flags disagreements across retrieved sources.",
          },
          {
            step: "04",
            title: "Drafting & Citation Audit",
            detail: "Validates every `[n]` reference against stored URLs and builds `References & Source Audit`.",
          },
        ],
      },
      tradeoff: {
        title: "Polling background run endpoints + normalized claim/source tables vs. blocking HTTP responses",
        decision:
          "Executed the 8-stage LangGraph pipeline asynchronously and exposed discrete `/sources`, `/claims`, and `/export` endpoints backed by SQLAlchemy tables instead of holding one long HTTP stream.",
        rationale:
          "Multi-stage search, extraction, and verification take longer than standard HTTP gateway timeouts and benefit from inspecting raw claims and conflict flags independently of the report narrative.",
        downside:
          "The client polls on an interval (`useResearch.js`) rather than receiving sub-second SSE token updates.",
      },
    },
  },
  {
    slug: "interview-ai",
    number: "06",
    featured: false,
    name: "Interview-AI",
    subtitle: "Mock Technical Interview, Booking & Video Platform",
    categoryLabel: "Full stack · Applied AI",
    categories: ["Full stack", "Applied AI"],
    shortDescription:
      "Full-stack Next.js 16 platform integrating Clerk auth, Prisma 7 + PostgreSQL (`@prisma/adapter-pg`), Stream HD Video & Chat SDKs, Google Gemini question/feedback generation, Resend transactional emails, and Arcjet bot/rate-limit middleware.",
    stack: [
      "Next.js 16",
      "React 19",
      "Prisma 7",
      "PostgreSQL",
      "Clerk",
      "Stream SDK",
      "Google Gemini",
      "Arcjet",
      "Resend",
    ],
    links: {
      repo: "https://github.com/prakashramav/Interview-AI",
      demo: "https://interviewaii-i.vercel.app/",
      demoLabel: "Auth-gated app",
      restricted: true,
      deploymentNote:
        "Flagged: public landing opens, while `/dashboard`, `/explore`, `/appointments`, and `/onboarding` require Clerk sign-in (`307` redirect) and `proxy.js` runs Arcjet `shield` + `detectBot` (`403` for automated crawlers).",
    },
    previewType: "interview-ai",
    previewTitle: "Topic & Question Cycling Demo",
    architecture: {
      summary:
        "Next.js 16 App Router Server Actions protected by `proxy.js` (Arcjet `shield` + `detectBot` + `clerkMiddleware`) and per-user `tokenBucket` rate limiters (`lib/arcjet.js`), persisting bookings, credit ledgers, and Gemini feedback in PostgreSQL via Prisma 7.",
      decisions: [
        "Fingerprints Arcjet `tokenBucket` limiters in `lib/arcjet.js` by Clerk `userId` rather than IP so shared campus/office NATs do not throttle legitimate users together.",
        "Models slot booking, credit transactions (`CreditTransaction`), payouts (`Payout`), and structured interview rubrics (`Feedback`) transactionally in `prisma/schema.prisma`.",
        "Protects booking/AI server actions with Clerk authentication while leaving the landing page public.",
      ],
    },
    caseStudy: {
      problem:
        "Mock interview tools often stitch scheduling, video calls, credit accounting, and AI question prompts across disconnected services—leaving expensive LLM and media routes exposed to automated abuse or double-booked slots.",
      implementation: [
        {
          area: "Edge Defense & Auth (`proxy.js`)",
          detail:
            "Combines `@arcjet/next` (`shield` + `detectBot` in `LIVE` mode) with `clerkMiddleware` in `proxy.js`, returning `403` to bots and redirecting unauthenticated visitors away from `/dashboard`, `/explore`, `/appointments`, and `/onboarding`.",
        },
        {
          area: "Prisma 7 Relational Booking & Credits",
          detail:
            "`prisma/schema.prisma` models `User` roles (`INTERVIEWEE`, `INTERVIEWER`), `Availability`, `Booking`, `Feedback`, `CreditTransaction`, and `Payout` via `@prisma/adapter-pg`.",
        },
        {
          area: "Stream Video + Gemini Co-Pilot",
          detail:
            "Integrates `@stream-io/video-react-sdk` and `stream-chat-react` for live sessions alongside `actions/aiQuestions.js` (`gemini-2.5-flash-lite`) and React Email (`emails/WithdrawalRequestEmail.jsx`) via Resend.",
        },
      ],
      systemFlow: {
        caption: "Browser → Arcjet & Clerk Proxy → Next.js Server Actions (Token Bucket) → Prisma/Postgres + Stream + Gemini",
        steps: [
          {
            step: "01",
            title: "Arcjet & Clerk Gate",
            detail: "`proxy.js` filters automated bots (`403`) and verifies Clerk session state on protected routes.",
          },
          {
            step: "02",
            title: "Rate-Limited Booking & Credits",
            detail: "Server Actions enforce per-`userId` Arcjet token buckets and update Prisma availability/credit ledgers.",
          },
          {
            step: "03",
            title: "Live Stream Video & Chat",
            detail: "Issues Stream call and chat tokens for HD sessions, screen sharing, and recording URLs.",
          },
          {
            step: "04",
            title: "Gemini Prompts & Feedback",
            detail: "`gemini-2.5-flash-lite` generates domain questions and structured post-interview rubric feedback.",
          },
        ],
      },
      tradeoff: {
        title: "Clerk userId-fingerprinted Arcjet rate limiting & strict bot middleware vs. anonymous open preview",
        decision:
          "Enforced `detectBot` in `proxy.js` across non-webhook routes and fingerprinted `createRateLimiter` by `userId` in `lib/arcjet.js`, requiring Clerk sign-in for interactive booking and interview views.",
        rationale:
          "Protects metered Stream Video tokens, Gemini calls, and PostgreSQL credit mutations from automated scraping while preventing shared-IP false positives.",
        downside:
          "Automated preview capture and unauthenticated visitors cannot step past the landing page without signing in via Clerk.",
      },
    },
  },
  {
    slug: "ai-growise",
    number: "07",
    featured: false,
    name: "GrowWise AI",
    subtitle: "Personal Finance Tracker & Gemini Advisory Dashboard",
    categoryLabel: "Full stack · Applied AI",
    categories: ["Full stack", "Applied AI"],
    shortDescription:
      "Full-stack personal finance tracker pairing a Next.js 16 + Recharts dashboard with an Express 5 + MongoDB API—featuring Bearer JWT auth, transaction/budget/goal tracking, Yahoo Finance market routes, and a cached Gemini advisor with 429 rule-based fallback.",
    stack: [
      "Next.js 16",
      "React 19",
      "Recharts",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "Google Gemini",
      "JWT",
    ],
    links: {
      repo: "https://github.com/prakashramav/growiseAI",
      demo: "https://growise-ai-finance8.vercel.app/",
      demoLabel: "Auth-gated app",
      restricted: true,
      deploymentNote:
        "Flagged: landing page is public (`200`), while dashboard routes require login and `frontend/src/lib/api.js` points to `https://growise-ai.vercel.app/api` which timed out during health verification.",
    },
    previewType: "growise",
    previewTitle: "Monthly Spending & Categories",
    architecture: {
      summary:
        "Next.js 16 + Recharts client stores the JWT in client cookies and sends `Authorization: Bearer` headers to an Express 5 + Mongoose backend with 1-hour in-memory `adviceCache`, Gemini Flash-Lite prompts, and deterministic 429 fallback advice.",
      decisions: [
        "Pre-aggregates recent transactions, budgets, goals, and savings rate in `aiController.js` before calling `@google/genai` (`gemini-flash-lite-latest`).",
        "Caches investment advice per user for 1 hour in `adviceCache` and falls back to `generateFallbackAdvice()` on HTTP `429` quota errors.",
        "Integrates `yahoo-finance2` under `/api/market` alongside core MongoDB transaction, budget, and goal CRUD routes.",
      ],
    },
    caseStudy: {
      problem:
        "Personal finance dashboards often break awkwardly when external LLM quotas throttle (`429`), or dump raw ledger arrays into prompts without summarizing budgets, goals, and net cash flow first.",
      implementation: [
        {
          area: "Next.js 16 + Recharts Frontend",
          detail:
            "Built dark/light dashboard views (`transactions`, `budgets`, `goals`, `projections`, `reports`, `ai-assistant`) using Recharts, Tailwind CSS v4, and `apiCall()` (`frontend/src/lib/api.js`) attaching `Authorization: Bearer <token>` headers.",
        },
        {
          area: "Express 5 + MongoDB Ledger API",
          detail:
            "`backend/server.js` wires JWT-protected routes (`/api/auth`, `/api/transactions`, `/api/budgets`, `/api/goals`, `/api/ai`, `/api/market`) backed by Mongoose schemas and `bcryptjs` password hashing.",
        },
        {
          area: "Cached & Fallback-Resilient AI",
          detail:
            "`controllers/aiController.js` caches user advice for 1 hour (`adviceCache`), summarizes transaction/budget context for `gemini-flash-lite-latest`, and serves deterministic `generateFallbackAdvice()` responses when Gemini returns HTTP `429`.",
        },
      ],
      systemFlow: {
        caption: "Next.js + Recharts UI → Bearer JWT Middleware → Express 5 Controllers → MongoDB + Cached Gemini / Fallback",
        steps: [
          {
            step: "01",
            title: "Dashboard & Auth Token",
            detail: "Client reads JWT cookie and dispatches `Authorization: Bearer` requests via `apiCall()`.",
          },
          {
            step: "02",
            title: "MongoDB Ledger Queries",
            detail: "Express controllers enforce `transaction.user === req.user.id` ownership on CRUD operations.",
          },
          {
            step: "03",
            title: "Context Summary & Cache",
            detail: "`aiController.js` checks 1-hour `adviceCache` or builds compact financial context.",
          },
          {
            step: "04",
            title: "Gemini or 429 Rule Fallback",
            detail: "Calls `gemini-flash-lite-latest` and falls back to `generateFallbackAdvice()` on rate limits.",
          },
        ],
      },
      tradeoff: {
        title: "In-memory 1-hour Map cache + rule-based 429 fallback vs. uncached synchronous LLM calls",
        decision:
          "Added an in-process `adviceCache` (`Map` keyed by `userId` with a 3,600,000 ms TTL) and deterministic `generateFallbackAdvice()` in `controllers/aiController.js`.",
        rationale:
          "Prevents repetitive Gemini calls on dashboard reloads and keeps the advisor functional with actionable baseline guidance even when external free-tier quotas return HTTP 429.",
        downside:
          "Because `adviceCache` lives in server memory without invalidation on new transactions, advice updates up to an hour after fresh ledger edits or resets across serverless cold-starts.",
      },
    },
  },
  {
    slug: "recruiter",
    number: "08",
    featured: false,
    name: "Recruitment Portal (ATS)",
    subtitle: "Talentify — Role-Based Applicant Tracking System",
    categoryLabel: "Full stack",
    categories: ["Full stack"],
    shortDescription:
      "MERN Applicant Tracking System separating Applicant and Recruiter workflows with Express 5 layered services, Zod validation, Multer disk PDF uploads, pdf-parse ATS overlap scoring, react-pdf preview, TanStack React Query, and 5-stage candidate tracking.",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS v4",
      "TanStack Query",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Zod",
      "Multer",
      "react-pdf",
    ],
    links: {
      repo: "https://github.com/prakashramav/recruiter",
      demo: "https://recruiter-ashen.vercel.app/",
      demoLabel: "SPA live",
      restricted: true,
      deploymentNote:
        "Flagged: the React SPA on `recruiter-ashen.vercel.app` is live (GitHub homepage `recruiter-sage.vercel.app` returns 404), while its Render API (`recruiter-1-gjf3.onrender.com/api/v1`) timed out during verification.",
    },
    previewType: "recruiter",
    previewTitle: "Hiring Stage Pipeline & Counts",
    architecture: {
      summary:
        "React 19 + Vite SPA (`TanStack React Query`, `React Hook Form + Zod`, `react-pdf`) communicating with a layered Express 5 API (`routes` → `controllers` → `services`), Multer disk resume storage, MongoDB compound unique index, and Jest/Supertest suites.",
      decisions: [
        "Enforces a compound unique index (`{ job: 1, applicant: 1 }`) on `Application` in MongoDB to prevent duplicate applications at the database layer.",
        "Stores uploaded PDF resumes on disk via Multer served at `/uploads` (rather than Base64 inside MongoDB documents) and parses text locally with `pdf-parse` for `/check-ats`.",
        "Separates applicant and recruiter authorization strictly with `restrictTo('applicant' | 'recruiter')` middleware and `job.createdBy` ownership checks.",
      ],
    },
    caseStudy: {
      problem:
        "Small recruitment apps frequently mix applicant and recruiter authorization checks, bloat MongoDB documents with Base64 PDF blobs, and lack structured validation across job creation and pipeline stage transitions.",
      implementation: [
        {
          area: "React 19 + TanStack Query Client",
          detail:
            "Organized feature modules (`Auth`, `Jobs`, `Applications`) in Vite + Tailwind CSS v4 with React Hook Form + Zod schemas, Axios Bearer-token interceptors (`frontend/src/api/axios.js`), and `react-pdf` previews.",
        },
        {
          area: "Layered Express 5 Backend",
          detail:
            "`Backend/src/app.js` applies Helmet, CORS, and rate limiting across `/api/v1/auth`, `/jobs`, and `/applications`, delegating to `applicationController.js` and `applicationService.js` with centralized `AppError` handling.",
        },
        {
          area: "Multer Uploads, Aggregation & Stage Enum",
          detail:
            "`Application.js` enforces the 5-stage enum `['New', 'Reviewed', 'Shortlisted', 'Rejected', 'No Show']`, schedules `interviewLink`/`interviewDate` on `Shortlisted`, computes MongoDB `$group` stage counts in `getRecruiterStats`, and includes mocked Jest/Supertest specs in `Backend/src/__tests__/`.",
        },
      ],
      systemFlow: {
        caption: "React 19 + TanStack Query → Express RBAC & Zod → Multer + pdf-parse → MongoDB Pipeline Aggregation",
        steps: [
          {
            step: "01",
            title: "Applicant Upload & Preview",
            detail: "Applicants preview PDFs via `react-pdf` and optionally run `/check-ats` keyword overlap.",
          },
          {
            step: "02",
            title: "RBAC & Zod Validation",
            detail: "`protect` + `restrictTo` verify JWT role before Multer writes the PDF and Zod checks payloads.",
          },
          {
            step: "03",
            title: "MongoDB Deduplication",
            detail: "Compound index `(job, applicant)` rejects duplicate applications cleanly.",
          },
          {
            step: "04",
            title: "Recruiter Pipeline & Stats",
            detail: "Recruiters advance stages (`New` → `Reviewed` → `Shortlisted` / `Rejected` / `No Show`) and aggregate counts.",
          },
        ],
      },
      tradeoff: {
        title: "Local Multer disk storage + word-overlap ATS heuristic vs. S3 object storage & LLM scoring",
        decision:
          "Saved PDFs to local disk under `/uploads` via Multer and computed `/check-ats` via local `pdf-parse` word-overlap (`utils/atsCalculator.js`) instead of streaming files to S3 or external LLM APIs.",
        rationale:
          "Keeps MongoDB documents lightweight, eliminates external cloud bucket and LLM token costs during candidate browsing, and keeps PDF previews fast.",
        downside:
          "Disk-backed uploads are ephemeral across stateless container restarts and require swapping Multer's storage engine for S3/R2 before horizontal scaling; also `atsCalculator.js` falls back to a random range if PDF parsing throws.",
      },
    },
  },
  {
    slug: "recursive-grid",
    number: "09",
    featured: false,
    name: "Recursive Grid",
    subtitle: "3×3 Interactive State-Ripple & Lock Grid",
    categoryLabel: "Frontend",
    categories: ["Frontend"],
    shortDescription:
      "Interactive 3×3 React 19 grid puzzle where each click increments a cell, ripples `-1` rightward on multiples of 3 and `+2` downward on multiples of 5, locks cells permanently once they reach 15, and resets cleanly.",
    stack: ["React 19", "Vite 7", "JavaScript", "CSS Grid"],
    links: {
      repo: "https://github.com/prakashramav/grid",
      demo: "https://grid-recursive.vercel.app/",
      demoLabel: "Live app",
      restricted: false,
      deploymentNote:
        "Fully client-side Vite + React 19 app live on Vercel (`grid-lovat-xi.vercel.app` also redirects to `https://grid-recursive.vercel.app/`).",
    },
    previewType: "recursive-grid",
    previewTitle: "Playable 3×3 Ripple Grid",
    architecture: {
      summary:
        "Pure React state hook (`useGridLogic.jsx`) cloning a 3×3 matrix immutably per click, applying `% 3` right decrement and `% 5` downward `+2` ripple rules while honoring `LOCK_LIMIT = 15` boundaries.",
      decisions: [
        "Encapsulates board transitions inside `useGridLogic.jsx` (`cloneGrid` + boundary helpers `isLastColumn` and `isBottomRow`) separate from `Grid.jsx` and `Box.jsx`.",
        "Checks `value >= LOCK_LIMIT (15)` both on the clicked cell and on ripple targets so locked cells never mutate further.",
        "Renders zero-dependency CSS Grid tiles styled dynamically by parity (`even`, `odd`) and lock threshold (`locked`).",
      ],
    },
    caseStudy: {
      problem:
        "Demonstrating coupled neighbor state transitions, boundary guards, and cell-locking behavior in React without mutating nested array references or letting ripple effects corrupt locked cells.",
      implementation: [
        {
          area: "Immutable Grid Hook (`useGridLogic.jsx`)",
          detail:
            "`updateGrid(grid, row, col)` clones the 3×3 matrix via `cloneGrid`, guards against `newGrid[row][col] >= 15`, increments the clicked cell by `+1`, subtracts `1` from `(row, col + 1)` when the new value is divisible by `3` (`col < 2`), and adds `2` to `(row + 1, col)` when divisible by `5` (`row < 2`).",
        },
        {
          area: "Boundary & Lock Guards",
          detail:
            "`utils/constants.jsx` defines `GRID_SIZE = 3` and `LOCK_LIMIT = 15`; `utils/gridHelpers.jsx` supplies `isLastColumn` (`col === 2`) and `isBottomRow` (`row === 2`), and ripple branches verify `< 15` before updating neighbor cells.",
        },
        {
          area: "Presentational Components",
          detail:
            "`GridWrapper.jsx` manages board state and reset, `Grid.jsx` maps the 3×3 matrix, and `Box.jsx` derives `locked`, `even`, or `odd` styling from each cell's numeric value.",
        },
      ],
      systemFlow: {
        caption: "Cell Click → Lock Guard (< 15) → +1 Increment → % 3 Right (-1) & % 5 Down (+2) → Parity / Lock Re-render",
        steps: [
          {
            step: "01",
            title: "Click & Lock Check",
            detail: "Ignores clicks on any cell with `value >= 15`; clones the 3×3 array immutably.",
          },
          {
            step: "02",
            title: "Primary Increment",
            detail: "Adds `+1` to the clicked cell `(row, col)` and checks divisibility rules.",
          },
          {
            step: "03",
            title: "Directional Neighbor Ripples",
            detail: "If `value % 3 === 0` and `col < 2`, right cell `-= 1`; if `value % 5 === 0` and `row < 2`, bottom cell `+= 2` (if unlocked).",
          },
          {
            step: "04",
            title: "Visual State & Reset",
            detail: "Applies Even, Odd, or Locked styling and lets `Reset Grid` restore all nine cells to `0`.",
          },
        ],
      },
      tradeoff: {
        title: "Single-hop neighbor ripple vs. multi-hop recursive propagation",
        decision:
          "Evaluated `% 3` and `% 5` ripple conditions only on the clicked cell's immediate right and bottom neighbors (`useGridLogic.jsx`) rather than triggering secondary ripples when a neighbor hits a multiple of 3 or 5.",
        rationale:
          "Single-hop deterministic propagation keeps each click predictable, prevents cyclic ping-pong decrements/increments, and guarantees every board change finishes in O(1) operations.",
        downside:
          "Secondary neighbor transitions caused by `+2` or `-1` updates do not cascade further automatically.",
      },
    },
  },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}
