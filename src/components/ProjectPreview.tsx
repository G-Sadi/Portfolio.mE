"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";

interface PreviewScene {
  label: string;
  caption: string;
  render: () => React.ReactNode;
}

function getScenes(projectId: string): PreviewScene[] {
  if (projectId === "meal-ledger") {
    return [
      {
        label: "01 · 31-Day Matrix",
        caption: "Real-time meal matrix",
        render: () => (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800">
              <span className="font-mono text-[10px] font-semibold">
                Meal Ledger · 31-Day Matrix
              </span>
              <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[9px] text-cyan-600 dark:text-cyan-400">
                Decimal-Safe
              </span>
            </div>
            <div className="my-1.5 space-y-1.5">
              {[
                { name: "Member 01", cost: "৳2,940", w: "w-4/5" },
                { name: "Member 02", cost: "৳2,660", w: "w-3/4" },
                { name: "Member 03", cost: "৳3,150", w: "w-5/6" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="grid grid-cols-12 items-center gap-2 rounded border border-zinc-200/80 bg-zinc-50 px-2 py-1 font-mono text-[9px] dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <span className="col-span-4 truncate font-medium">{row.name}</span>
                  <span className="col-span-5 flex items-center">
                    <span className={`h-1.5 rounded-full bg-accent-cyan/80 ${row.w}`} />
                  </span>
                  <span className="col-span-3 text-right text-emerald-600 dark:text-emerald-400">
                    {row.cost}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
              Zero-drift mess &amp; bazar accounting.
            </p>
          </div>
        ),
      },
      {
        label: "02 · Integer Math",
        caption: "Hamilton remainder split",
        render: () => (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800">
              <span className="font-mono text-[10px] font-semibold">
                Allocation · Minor-Unit Engine
              </span>
              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-600 dark:text-emerald-400">
                0.00 Drift
              </span>
            </div>
            <div className="my-1.5 grid grid-cols-2 gap-2">
              <div className="rounded border border-zinc-200/80 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-950">
                <p className="font-mono text-[8px] text-zinc-500 uppercase">Meal Rate</p>
                <p className="mt-0.5 font-mono text-xs font-bold text-accent-cyan">৳70.00</p>
                <p className="mt-1 font-mono text-[8px] text-emerald-500">Exact integer poisha</p>
              </div>
              <div className="rounded border border-zinc-200/80 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-950">
                <p className="font-mono text-[8px] text-zinc-500 uppercase">Bazar Pool</p>
                <p className="mt-0.5 font-mono text-xs font-bold">৳18,450</p>
                <p className="mt-1 font-mono text-[8px] text-zinc-400">CSV + Undo ready</p>
              </div>
            </div>
            <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
              Manager &amp; Member role-synced ledger.
            </p>
          </div>
        ),
      },
      {
        label: "03 · Live Sync",
        caption: "Firestore realtime terminal",
        render: () => (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800">
              <span className="font-mono text-[10px] font-semibold">
                Cloud Firestore · Realtime
              </span>
              <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[9px] text-cyan-600 dark:text-cyan-400">
                Synced
              </span>
            </div>
            <div className="my-1.5 space-y-1.5 font-mono text-[9px]">
              <div className="flex items-center justify-between rounded border border-cyan-500/30 bg-cyan-500/5 px-2 py-1.5">
                <span>+42 meals logged · May</span>
                <span className="text-accent-cyan">1-Click Undo</span>
              </div>
              <div className="flex items-center justify-between rounded border border-zinc-200/80 bg-zinc-50 px-2 py-1.5 dark:border-zinc-800 dark:bg-zinc-950">
                <span>Role: Manager → Write</span>
                <span className="text-emerald-500">Verified</span>
              </div>
            </div>
            <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
              Instant mobile checklist &amp; desktop matrix.
            </p>
          </div>
        ),
      },
    ];
  }

  if (projectId === "field-shift") {
    return [
      {
        label: "01 · 3D Farm Twin",
        caption: "60fps WebGL plot terrain",
        render: () => (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold tracking-tight">
                  3D Agricultural Digital Twin
                </p>
                <p className="mt-0.5 font-mono text-[9px] text-zinc-500 dark:text-zinc-400">
                  NASA SMAP · MODIS · POWER
                </p>
              </div>
              <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[9px] text-cyan-600 dark:text-cyan-400">
                60 FPS
              </span>
            </div>
            <div className="my-1.5 flex flex-1 items-center justify-center rounded border border-zinc-200 bg-zinc-50 px-2 dark:border-zinc-800 dark:bg-zinc-950">
              <svg viewBox="0 0 180 76" className="h-full w-full">
                <polygon
                  points="90,10 155,34 90,58 25,34"
                  fill="#22d3ee"
                  fillOpacity="0.14"
                  stroke="#22d3ee"
                  strokeWidth="1.2"
                />
                <line x1="57" y1="22" x2="122" y2="46" stroke="#22d3ee" strokeOpacity="0.4" />
                <line x1="122" y1="22" x2="57" y2="46" stroke="#22d3ee" strokeOpacity="0.4" />
                <circle cx="90" cy="34" r="3.5" fill="#10b981" />
                <path d="M90 34 V14" stroke="#10b981" strokeDasharray="2 2" />
              </svg>
            </div>
            <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500 dark:text-zinc-400">
              <span>64-Zilla GIS</span>
              <span>EN / বাংলা Copilot</span>
            </div>
          </div>
        ),
      },
      {
        label: "02 · Satellite Telemetry",
        caption: "SMAP & MODIS fusion",
        render: () => (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800">
              <span className="font-mono text-[10px] font-semibold">
                NASA EO · Telemetry Stream
              </span>
              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-600 dark:text-emerald-400">
                Live Feed
              </span>
            </div>
            <div className="my-1.5 grid grid-cols-3 gap-1.5 font-mono text-[9px]">
              {[
                { k: "SMAP", v: "34%", sub: "Moisture" },
                { k: "MODIS", v: "0.74", sub: "NDVI" },
                { k: "POWER", v: "29°C", sub: "Canopy" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded border border-zinc-200/80 bg-zinc-50 p-1.5 text-center dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <p className="text-[8px] text-zinc-500">{m.k}</p>
                  <p className="mt-0.5 text-xs font-bold text-accent-cyan">{m.v}</p>
                  <p className="text-[8px] text-zinc-400">{m.sub}</p>
                </div>
              ))}
            </div>
            <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
              Actionable irrigation &amp; heat-stress alerts.
            </p>
          </div>
        ),
      },
      {
        label: "03 · AI Farmer Buddy",
        caption: "Bilingual EN / বাংলা guidance",
        render: () => (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800">
              <span className="font-mono text-[10px] font-semibold">
                Gemini AI · Farmer Buddy
              </span>
              <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[9px] text-cyan-600 dark:text-cyan-400">
                EN / বাংলা
              </span>
            </div>
            <div className="my-1.5 space-y-1.5 font-mono text-[9px]">
              <div className="rounded border border-cyan-500/30 bg-cyan-500/5 px-2 py-1.5">
                <p className="text-accent-cyan">Mymensingh · Plot B2</p>
                <p className="mt-0.5 text-zinc-600 dark:text-zinc-300">
                  Irrigate 18mm before 06:00 — low SMAP index.
                </p>
              </div>
            </div>
            <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
              NASA Space Apps 2026 · Team ASL_Spectra
            </p>
          </div>
        ),
      },
    ];
  }

  if (projectId === "civic-grid") {
    return [
      {
        label: "01 · GIS & RCPSP",
        caption: "Municipal corridor planner",
        render: () => (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-1.5 dark:border-zinc-800">
              <span className="font-mono text-[10px] font-semibold tracking-tight">
                CivicGrid · GIS &amp; RCPSP
              </span>
              <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 font-mono text-[9px] text-cyan-600 dark:text-cyan-400">
                City Portal
              </span>
            </div>
            <div className="my-1.5 grid flex-1 grid-cols-12 gap-2">
              <div className="col-span-5 rounded border border-zinc-200 bg-zinc-50 p-1.5 dark:border-zinc-800 dark:bg-zinc-950">
                <svg viewBox="0 0 100 68" className="h-full w-full">
                  <path
                    d="M5 18 H95 M5 42 H95 M28 5 V63 M66 5 V63"
                    stroke="currentColor"
                    strokeOpacity="0.14"
                    strokeWidth="1.5"
                  />
                  <circle cx="28" cy="18" r="4" fill="#22d3ee" />
                  <circle cx="66" cy="42" r="4" fill="#10b981" />
                  <path
                    d="M28 18 L66 42"
                    stroke="#0891b2"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                  />
                </svg>
              </div>
              <div className="col-span-7 flex flex-col justify-center gap-1.5 rounded border border-zinc-200 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="h-2 w-4/5 rounded-full bg-accent-cyan/75" />
                <div className="ml-4 h-2 w-3/5 rounded-full bg-sky-500/75" />
                <div className="ml-2 h-2 w-2/3 rounded-full bg-emerald-500/75" />
                <div className="ml-6 h-2 w-1/2 rounded-full bg-cyan-400/75" />
              </div>
            </div>
            <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
              Plan Public Projects in Your City.
            </p>
          </div>
        ),
      },
      {
        label: "02 · RCPSP Solver",
        caption: "Resource-constrained scheduling",
        render: () => (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800">
              <span className="font-mono text-[10px] font-semibold">
                FastAPI · RCPSP Optimizer
              </span>
              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-600 dark:text-emerald-400">
                Feasible
              </span>
            </div>
            <div className="my-1.5 space-y-1.5 font-mono text-[9px]">
              <div className="flex items-center justify-between rounded border border-zinc-200/80 bg-zinc-50 px-2 py-1.5 dark:border-zinc-800 dark:bg-zinc-950">
                <span>Water Main · Ward 04</span>
                <span className="text-accent-cyan">Crew A · W1–W4</span>
              </div>
              <div className="flex items-center justify-between rounded border border-zinc-200/80 bg-zinc-50 px-2 py-1.5 dark:border-zinc-800 dark:bg-zinc-950">
                <span>Road Resurface · Corridor 2</span>
                <span className="text-emerald-500">Zero Conflict</span>
              </div>
            </div>
            <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
              Prevents crew &amp; municipal budget collisions.
            </p>
          </div>
        ),
      },
      {
        label: "03 · Gemini Copilot",
        caption: "AI bottleneck analysis",
        render: () => (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800">
              <span className="font-mono text-[10px] font-semibold">
                Gemini 2.5 Flash · Copilot
              </span>
              <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[9px] text-cyan-600 dark:text-cyan-400">
                Advisory
              </span>
            </div>
            <div className="my-1.5 rounded border border-cyan-500/30 bg-cyan-500/5 p-2 font-mono text-[9px]">
              <p className="text-accent-cyan">Bottleneck Detected</p>
              <p className="mt-1 text-zinc-600 dark:text-zinc-300">
                Shifting Drainage Phase II by 5 days saves 18% excavator idle time.
              </p>
            </div>
            <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
              Interactive spatial layers + AI trade-offs.
            </p>
          </div>
        ),
      },
    ];
  }

  // Night Watch — Real-Time Banking Fraud Rule Engine
  return [
    {
      label: "01 · POST /decide",
      caption: "7-step fraud decision pipeline",
      render: () => (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800">
            <span className="font-mono text-[10px] font-semibold">
              Night Watch · POST /decide
            </span>
            <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[9px] text-cyan-600 dark:text-cyan-400">
              FastAPI
            </span>
          </div>
          <div className="my-1.5 space-y-1.5 font-mono text-[9px]">
            <div className="flex items-center justify-between rounded border border-zinc-200/80 bg-zinc-50 px-2 py-1 dark:border-zinc-800 dark:bg-zinc-950">
              <span>TXN #9841 · 125000 minor</span>
              <span className="text-emerald-500">ALLOW · 0.4ms</span>
            </div>
            <div className="flex items-center justify-between rounded border border-cyan-500/35 bg-cyan-500/5 px-2 py-1">
              <span>TXN #9842 · Velocity Spike</span>
              <span className="text-amber-400">HOLD · Rule #3</span>
            </div>
          </div>
          <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
            Deterministic integer-only fraud enforcement.
          </p>
        </div>
      ),
    },
    {
      label: "02 · Event Sequencer",
      caption: "Out-of-order & SHA-256 idempotency",
      render: () => (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800">
            <span className="font-mono text-[10px] font-semibold">
              Session Sequencer · asyncio.Lock
            </span>
            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-600 dark:text-emerald-400">
              Idempotent
            </span>
          </div>
          <div className="my-1.5 grid grid-cols-3 gap-1.5 font-mono text-[9px]">
            {[
              { seq: "seq: 101", state: "Applied" },
              { seq: "seq: 103", state: "Buffered" },
              { seq: "seq: 102", state: "Replayed" },
            ].map((item) => (
              <div
                key={item.seq}
                className="rounded border border-zinc-200/80 bg-zinc-50 p-1.5 text-center dark:border-zinc-800 dark:bg-zinc-950"
              >
                <p className="font-semibold text-accent-cyan">{item.seq}</p>
                <p className="mt-0.5 text-[8px] text-zinc-400">{item.state}</p>
              </div>
            ))}
          </div>
          <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
            SHA-256 dedup &amp; gap-timer ordering.
          </p>
        </div>
      ),
    },
    {
      label: "03 · LLM AST Isolation",
      caption: "Typed JSON ASTs · Zero PII",
      render: () => (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800">
            <span className="font-mono text-[10px] font-semibold">
              Rule Compiler · Typed AST
            </span>
            <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[9px] text-cyan-600 dark:text-cyan-400">
              Zero PII
            </span>
          </div>
          <div className="my-1.5 rounded border border-cyan-500/30 bg-cyan-500/5 p-2 font-mono text-[9px]">
            <p className="text-accent-cyan">RULES_UPDATE → SHA-256 Cache</p>
            <p className="mt-1 text-zinc-600 dark:text-zinc-300">
              {"{ op: 'HOLD', threshold_int: 50000, window: '1h' }"}
            </p>
          </div>
          <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
            Customer memos &amp; PII never reach any LLM.
          </p>
        </div>
      ),
    },
  ];
}

export function ProjectPreview({ projectId }: { projectId: string }) {
  const scenes = getScenes(projectId);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % scenes.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPaused, scenes.length]);

  const currentScene = scenes[sceneIndex] ?? scenes[0];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="group/preview relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border-subtle bg-zinc-50 p-3 text-zinc-900 select-none transition-colors group-hover:border-accent-cyan/40 dark:bg-zinc-950 dark:text-zinc-100"
    >
      {/* Top animated frame window */}
      <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-md border border-zinc-200/80 bg-white p-3 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${projectId}-${sceneIndex}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            {currentScene.render()}
          </motion.div>
        </AnimatePresence>

        {/* Subtle scene progress dots + demo indicator */}
        <div className="pointer-events-none absolute right-2.5 bottom-1.5 flex items-center gap-1">
          {scenes.map((scene, idx) => (
            <span
              key={scene.label}
              className={[
                "h-1 rounded-full transition-all duration-300",
                idx === sceneIndex
                  ? "w-3.5 bg-accent-cyan"
                  : "w-1 bg-zinc-300 dark:bg-zinc-700",
              ].join(" ")}
            />
          ))}
        </div>
      </div>

      {/* Hover Demo Caption Badge matching reference video */}
      <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center opacity-0 transition-opacity duration-200 group-hover/preview:opacity-100">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/40 bg-zinc-950/90 px-2.5 py-0.5 font-mono text-[10px] text-accent-cyan shadow-md backdrop-blur-sm">
          <Play className="size-2.5 fill-current" />
          <span>{currentScene.caption}</span>
        </span>
      </div>
    </div>
  );
}
