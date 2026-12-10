export default function HeroLayersIllustration() {
  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-[#3B2B63] bg-gradient-to-br from-[#191229] via-[#1F1536] to-[#130D21] p-5 text-[#F7F1FF] shadow-[0_24px_64px_-22px_rgba(40,18,88,0.65)] sm:p-7"
      role="img"
      aria-label="Dark violet illustration of stacked isometric layers representing interfaces, APIs, and AI workflows"
    >
      {/* Ambient violet glow */}
      <div
        className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-[#7C4DFF]/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-[#C7A8FF]/15 blur-3xl"
        aria-hidden="true"
      />

      {/* Top status bar */}
      <div className="relative mb-4 flex items-center justify-between gap-2 text-[11px] font-mono text-[#C7A8FF]/90">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#473377] bg-[#24193E]/90 px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C7A8FF]" />
          <span>SYSTEM STACK</span>
        </span>
        <span className="text-[#A896CE]">3 Governed Layers</span>
      </div>

      {/* Isometric stacked layers SVG */}
      <div className="relative mx-auto w-full max-w-[440px]">
        <svg
          viewBox="0 0 460 350"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="layerTop" x1="90" y1="30" x2="370" y2="145" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B246D" />
              <stop offset="100%" stopColor="#26174B" />
            </linearGradient>
            <linearGradient id="layerMid" x1="90" y1="120" x2="370" y2="235" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2F1D59" />
              <stop offset="100%" stopColor="#1D123A" />
            </linearGradient>
            <linearGradient id="layerBot" x1="90" y1="210" x2="370" y2="325" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#251647" />
              <stop offset="100%" stopColor="#160D2D" />
            </linearGradient>
            <linearGradient id="spineGrad" x1="230" y1="88" x2="230" y2="275" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E4D4FF" />
              <stop offset="50%" stopColor="#C7A8FF" />
              <stop offset="100%" stopColor="#7C4DFF" />
            </linearGradient>
          </defs>

          {/* Subtle isometric grid backdrop */}
          <path
            d="M40 280L230 342L420 280M70 250L230 302L390 250"
            stroke="#3B2A63"
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.55"
          />

          {/* Bottom Layer — AI Workflows */}
          <g>
            {/* Extruded thickness */}
            <path
              d="M78 242L230 300L382 242V256L230 314L78 256V242Z"
              fill="#110924"
              stroke="#5A3E99"
              strokeWidth="1.2"
            />
            {/* Top diamond face */}
            <path
              d="M230 184L382 242L230 300L78 242L230 184Z"
              fill="url(#layerBot)"
              stroke="#8B62DB"
              strokeWidth="1.6"
            />
            {/* Inner nodes */}
            <circle cx="176" cy="242" r="5" fill="#C7A8FF" />
            <circle cx="230" cy="262" r="5" fill="#7C4DFF" stroke="#E8DBFF" strokeWidth="1.5" />
            <circle cx="284" cy="242" r="5" fill="#C7A8FF" />
            <path d="M181 244L225 260M235 260L279 244" stroke="#A682F5" strokeWidth="1.5" strokeDasharray="3 3" />
          </g>

          {/* Vertical connector beams: Bottom <-> Middle */}
          <path d="M168 175V222" stroke="#7E57D1" strokeWidth="1.3" strokeDasharray="3 3" />
          <path d="M292 175V222" stroke="#7E57D1" strokeWidth="1.3" strokeDasharray="3 3" />

          {/* Middle Layer — APIs & Governance */}
          <g>
            <path
              d="M78 164L230 222L382 164V178L230 236L78 178V164Z"
              fill="#160D2C"
              stroke="#7451C4"
              strokeWidth="1.2"
            />
            <path
              d="M230 106L382 164L230 222L78 164L230 106Z"
              fill="url(#layerMid)"
              stroke="#A986F5"
              strokeWidth="1.7"
            />
            {/* API shield / gateway blocks */}
            <path
              d="M178 160L230 140L282 160L230 180L178 160Z"
              fill="#6336BF"
              fillOpacity="0.4"
              stroke="#C7A8FF"
              strokeWidth="1.3"
            />
            <rect x="218" y="153" width="24" height="14" rx="4" fill="#19112A" stroke="#E0CCFF" strokeWidth="1.3" />
          </g>

          {/* Vertical connector beams: Middle <-> Top */}
          <path d="M168 98V146" stroke="#A986F5" strokeWidth="1.3" strokeDasharray="3 3" />
          <path d="M292 98V146" stroke="#A986F5" strokeWidth="1.3" strokeDasharray="3 3" />

          {/* Top Layer — Interfaces */}
          <g>
            <path
              d="M78 86L230 144L382 86V100L230 158L78 100V86Z"
              fill="#1B1035"
              stroke="#9770EB"
              strokeWidth="1.2"
            />
            <path
              d="M230 28L382 86L230 144L78 86L230 28Z"
              fill="url(#layerTop)"
              stroke="#D8C2FF"
              strokeWidth="1.8"
            />
            {/* UI wireframe cards on top isometric plane */}
            <path
              d="M158 84L230 56L302 84L230 112L158 84Z"
              fill="#6336BF"
              fillOpacity="0.32"
              stroke="#E7DAFF"
              strokeWidth="1.3"
            />
            <circle cx="204" cy="82" r="3.5" fill="#F7F1FF" />
            <circle cx="216" cy="77" r="3.5" fill="#C7A8FF" />
            <circle cx="228" cy="72" r="3.5" fill="#8B62DB" />
          </g>

          {/* Central data spine */}
          <path d="M230 84V262" stroke="url(#spineGrad)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="230" cy="84" r="4.5" fill="#F7F1FF" />
          <circle cx="230" cy="160" r="4.5" fill="#C7A8FF" />
          <circle cx="230" cy="262" r="4.5" fill="#9E73F5" />
        </svg>
      </div>

      {/* Layer Legend Cards */}
      <div className="relative mt-4 grid gap-2.5 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#453175] bg-[#22183A]/90 px-3.5 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#C7A8FF]">
            01 · Interfaces
          </p>
          <p className="mt-1 text-xs font-medium text-[#F7F1FF]">
            Next.js, React &amp; Tailwind
          </p>
        </div>
        <div className="rounded-2xl border border-[#453175] bg-[#22183A]/90 px-3.5 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#C7A8FF]">
            02 · APIs
          </p>
          <p className="mt-1 text-xs font-medium text-[#F7F1FF]">
            Express, FastAPI &amp; RBAC
          </p>
        </div>
        <div className="rounded-2xl border border-[#453175] bg-[#22183A]/90 px-3.5 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#C7A8FF]">
            03 · AI Workflows
          </p>
          <p className="mt-1 text-xs font-medium text-[#F7F1FF]">
            LangGraph, MCP &amp; Gemini
          </p>
        </div>
      </div>
    </div>
  );
}
