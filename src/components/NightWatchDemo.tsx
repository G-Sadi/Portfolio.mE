"use client";

import { useState } from "react";
import { Play, RotateCcw, ShieldAlert, ShieldCheck, ShieldX } from "lucide-react";

interface Scenario {
  id: string;
  label: string;
  method: string;
  endpoint: string;
  payload: {
    session_id: string;
    seq: number;
    event_type: string;
    account_id: string;
    amount_minor: number | string;
    note: string;
  };
  decision: "ALLOW" | "HOLD" | "REJECT";
  httpStatus: number;
  latencyMs: string;
  ruleMatched: string;
  idempotencyKey: string;
  ledgerAfter: {
    available_minor: number;
    reserved_minor: number;
    frozen: boolean;
  };
  trace: string[];
}

const SCENARIOS: Scenario[] = [
  {
    id: "allow-normal",
    label: "Normal Debit",
    method: "POST",
    endpoint: "/decide",
    payload: {
      session_id: "sess_88a1",
      seq: 101,
      event_type: "MONEY_OUT",
      account_id: "acct_042",
      amount_minor: 12500,
      note: "Merchant POS settlement",
    },
    decision: "ALLOW",
    httpStatus: 200,
    latencyMs: "0.42ms",
    ruleMatched: "NONE (Within hourly limit)",
    idempotencyKey: "sha256:9f82c1e4...a71b",
    ledgerAfter: {
      available_minor: 487500,
      reserved_minor: 0,
      frozen: false,
    },
    trace: [
      "1. Raw-bytes JSON parsed; strict int amount_minor=12500 validated",
      "2. Acquired SessionState asyncio.Lock for sess_88a1",
      "3. Sequencer verified seq=101 in-order (no gap)",
      "4. Evaluated 3 compiled JSON AST fraud rules (0 PII sent to LLM)",
      "5. Debited 12500 minor units → ALLOW",
    ],
  },
  {
    id: "hold-velocity",
    label: "Velocity Spike → HOLD",
    method: "POST",
    endpoint: "/decide",
    payload: {
      session_id: "sess_88a1",
      seq: 102,
      event_type: "MONEY_OUT",
      account_id: "acct_042",
      amount_minor: 250000,
      note: "Rapid outbound wire",
    },
    decision: "HOLD",
    httpStatus: 200,
    latencyMs: "0.51ms",
    ruleMatched: "RULE_03: amount_minor >= 50000 && hourly_count >= 2",
    idempotencyKey: "sha256:4c19d8b0...e302",
    ledgerAfter: {
      available_minor: 237500,
      reserved_minor: 250000,
      frozen: false,
    },
    trace: [
      "1. Raw-bytes JSON parsed; strict int amount_minor=250000 validated",
      "2. Acquired SessionState asyncio.Lock for sess_88a1",
      "3. Sequencer verified seq=102 in-order",
      "4. AST Rule #3 triggered (amount_minor >= 50000 in 1h window)",
      "5. Placed 250000 minor units into reserve → HOLD",
    ],
  },
  {
    id: "reject-float",
    label: "Float Rejection (400)",
    method: "POST",
    endpoint: "/decide",
    payload: {
      session_id: "sess_88a1",
      seq: 103,
      event_type: "MONEY_OUT",
      account_id: "acct_042",
      amount_minor: "19.99 (float rejected)",
      note: "Non-integer boundary test",
    },
    decision: "REJECT",
    httpStatus: 400,
    latencyMs: "0.14ms",
    ruleMatched: "BOUNDARY_GUARD: strict_int_required",
    idempotencyKey: "not_committed",
    ledgerAfter: {
      available_minor: 237500,
      reserved_minor: 250000,
      frozen: false,
    },
    trace: [
      "1. Boundary validator rejected non-integer amount_minor",
      "2. Returned HTTP 400 { error: 'INVALID_INTEGER_AMOUNT' }",
      "3. Ledger state untouched (zero floating-point drift)",
    ],
  },
];

export function NightWatchDemo() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const [hasRun, setHasRun] = useState<boolean>(true);

  const scenario = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  const handleRun = (id: string) => {
    setSelectedId(id);
    setHasRun(true);
  };

  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-accent-cyan/35 bg-surface shadow-sm">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-surface-elevated/70 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="inline-flex size-2 rounded-full bg-emerald-500" />
          <span className="font-semibold text-foreground">
            Interactive Fraud Detection API Simulator
          </span>
          <span className="rounded bg-accent-cyan/15 px-1.5 py-0.5 text-[10px] text-accent-cyan">
            POST /decide
          </span>
        </div>

        <button
          type="button"
          onClick={() => handleRun(SCENARIOS[0].id)}
          className="inline-flex items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-foreground"
        >
          <RotateCcw className="size-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Scenario Selector */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle px-4 py-2.5">
        <span className="font-mono text-[10px] tracking-wider text-muted uppercase">
          Scenarios:
        </span>
        {SCENARIOS.map((item) => {
          const active = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleRun(item.id)}
              className={[
                "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
                active
                  ? "border-accent-cyan bg-accent-cyan/15 font-semibold text-accent-cyan"
                  : "border-border-subtle bg-surface-elevated text-muted hover:border-border-strong hover:text-foreground",
              ].join(" ")}
            >
              <Play className="size-2.5 fill-current" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Request & Response Grid */}
      <div className="grid grid-cols-1 divide-y divide-border-subtle md:grid-cols-2 md:divide-x md:divide-y-0">
        {/* Request Payload */}
        <div className="p-4">
          <p className="font-mono text-[10px] tracking-wider text-muted uppercase">
            Request · {scenario.method} {scenario.endpoint}
          </p>
          <pre className="mt-2 overflow-x-auto rounded-lg border border-border-subtle bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-zinc-200">
            {JSON.stringify(scenario.payload, null, 2)}
          </pre>
        </div>

        {/* Decision Response */}
        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] tracking-wider text-muted uppercase">
              Response · HTTP {scenario.httpStatus}
            </p>
            <span className="font-mono text-[10px] text-accent-cyan">
              {scenario.latencyMs}
            </span>
          </div>

          {hasRun && (
            <div className="mt-2 space-y-2.5">
              <div className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-elevated px-3 py-2">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold">
                  {scenario.decision === "ALLOW" && (
                    <ShieldCheck className="size-4 text-emerald-500" />
                  )}
                  {scenario.decision === "HOLD" && (
                    <ShieldAlert className="size-4 text-amber-400" />
                  )}
                  {scenario.decision === "REJECT" && (
                    <ShieldX className="size-4 text-rose-500" />
                  )}
                  <span>Decision: {scenario.decision}</span>
                </div>
                <span className="font-mono text-[10px] text-muted">
                  {scenario.idempotencyKey}
                </span>
              </div>

              <div className="rounded-lg border border-border-subtle bg-zinc-950 p-3 font-mono text-[11px] text-zinc-300">
                <p className="text-accent-cyan">Rule: {scenario.ruleMatched}</p>
                <ul className="mt-2 space-y-1 text-[10px] text-zinc-400">
                  {scenario.trace.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
