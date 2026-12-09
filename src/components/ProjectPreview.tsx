"use client";

export function ProjectPreview({ projectId }: { projectId: string }) {
  if (projectId === "civic-grid") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border-subtle bg-zinc-50 p-3 text-zinc-900 select-none dark:bg-zinc-950 dark:text-zinc-100">
        <div className="flex h-full flex-col justify-between rounded-md border border-zinc-200/80 bg-white p-3 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-zinc-800">
            <span className="font-mono text-[10px] font-semibold tracking-tight">
              CivicGrid · GIS &amp; RCPSP
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] text-emerald-600 dark:text-emerald-400">
              City Portal
            </span>
          </div>

          <div className="my-2 grid flex-1 grid-cols-12 gap-2">
            {/* Mini GIS Map */}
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
                  stroke="#6366f1"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
              </svg>
            </div>
            {/* Mini RCPSP Gantt */}
            <div className="col-span-7 flex flex-col justify-center gap-1.5 rounded border border-zinc-200 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="h-2 w-4/5 rounded-full bg-accent-cyan/70" />
              <div className="ml-4 h-2 w-3/5 rounded-full bg-accent/70" />
              <div className="ml-2 h-2 w-2/3 rounded-full bg-emerald-500/70" />
              <div className="ml-6 h-2 w-1/2 rounded-full bg-amber-400/70" />
            </div>
          </div>

          <p className="text-center font-sans text-[11px] font-semibold tracking-tight text-zinc-700 dark:text-zinc-200">
            Plan Public Projects in Your City.
          </p>
        </div>
      </div>
    );
  }

  if (projectId === "field-shift") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border-subtle bg-zinc-50 p-3 text-zinc-900 select-none dark:bg-zinc-950 dark:text-zinc-100">
        <div className="flex h-full flex-col justify-between rounded-md border border-zinc-200/80 bg-white p-3 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-bold tracking-tight">
                3D Agricultural Digital Twin
              </p>
              <p className="mt-0.5 font-mono text-[9px] text-zinc-500 dark:text-zinc-400">
                NASA SMAP · MODIS · POWER
              </p>
            </div>
            <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] text-sky-600 dark:text-sky-400">
              60 FPS
            </span>
          </div>

          {/* Isometric 3D Plot Preview */}
          <div className="my-1.5 flex flex-1 items-center justify-center rounded border border-zinc-200 bg-zinc-50 px-2 dark:border-zinc-800 dark:bg-zinc-950">
            <svg viewBox="0 0 180 76" className="h-full w-full">
              <polygon
                points="90,10 155,34 90,58 25,34"
                fill="#10b981"
                fillOpacity="0.16"
                stroke="#10b981"
                strokeWidth="1.2"
              />
              <line x1="57" y1="22" x2="122" y2="46" stroke="#10b981" strokeOpacity="0.45" />
              <line x1="122" y1="22" x2="57" y2="46" stroke="#10b981" strokeOpacity="0.45" />
              <circle cx="90" cy="34" r="3.5" fill="#22d3ee" />
              <path d="M90 34 V14" stroke="#22d3ee" strokeDasharray="2 2" />
            </svg>
          </div>

          <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500 dark:text-zinc-400">
            <span>64-Zilla GIS</span>
            <span>EN / বাংলা Copilot</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border-subtle bg-zinc-50 p-3 text-zinc-900 select-none dark:bg-zinc-950 dark:text-zinc-100">
      <div className="flex h-full flex-col justify-between rounded-md border border-zinc-200/80 bg-white p-3 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-zinc-800">
          <span className="font-mono text-[10px] font-semibold">
            MessLedger · 31-Day Matrix
          </span>
          <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] text-amber-600 dark:text-amber-400">
            Decimal-Safe
          </span>
        </div>

        {/* Mini Matrix Grid */}
        <div className="my-2 space-y-1.5">
          {[
            { name: "Member 01", meals: "42", cost: "৳2,940", w: "w-4/5" },
            { name: "Member 02", meals: "38", cost: "৳2,660", w: "w-3/4" },
            { name: "Member 03", meals: "45", cost: "৳3,150", w: "w-5/6" },
          ].map((row) => (
            <div
              key={row.name}
              className="grid grid-cols-12 items-center gap-2 rounded border border-zinc-200/80 bg-zinc-50 px-2 py-1 font-mono text-[9px] dark:border-zinc-800 dark:bg-zinc-950"
            >
              <span className="col-span-4 truncate font-medium">{row.name}</span>
              <span className="col-span-5 flex items-center">
                <span className={`h-1.5 rounded-full bg-accent-cyan/70 ${row.w}`} />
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
    </div>
  );
}
