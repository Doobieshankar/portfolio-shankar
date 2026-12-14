"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Check, Loader2, MessageSquareReply, ShieldCheck } from "lucide-react";
import TechIcon from "./TechIcon";

// Mirrors AgentFlow's orchestrator_chat: role check -> LLM routing -> department agent
// (n8n + QuickBooks MCP tools) -> "Ask Another Department" -> merged reply.
const PROMPT = "Show Acme's overdue invoices and any bills we still owe them.";

const STAGES = [
  { name: "Role check", log: "JWT ok · role + departments grant 3 agents" },
  { name: "Route", log: "Azure OpenAI → sales_department · confidence 0.91" },
  { name: "Agents", log: "sales agent → search_invoices (MCP) · asks accounts_payable" },
  { name: "Reply", log: "accounts_payable → search_bills (MCP) · answer merged, session saved" },
];

const NODES = [
  { x: 15, y: 50, label: "Orchestrator", icon: "Azure OpenAI" },
  { x: 50, y: 22, label: "Sales agent", icon: "n8n" },
  { x: 50, y: 78, label: "Payables agent", icon: "n8n" },
  { x: 85, y: 50, label: "QuickBooks MCP", icon: "QuickBooks" },
];
// [from, to, lights up at step, agent-to-agent?]
const EDGES = [
  [0, 1, 2],
  [1, 2, 3, true],
  [1, 3, 3],
  [2, 3, 4],
];

// Steps: 0 typing, 1-4 stages, 5 answered. Then it loops.
const STEP_MS = [2200, 1500, 1600, 1900, 1700, 3600];

const AgentFlowDemo = () => {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % STEP_MS.length), STEP_MS[step]);
    return () => clearTimeout(id);
  }, [step, reduce]);

  useEffect(() => {
    if (reduce || step !== 0) return;
    setTyped(0);
    const id = setInterval(() => setTyped((n) => Math.min(n + 2, PROMPT.length)), 40);
    return () => clearInterval(id);
  }, [step, reduce]);

  const s = reduce ? 5 : step;
  const text = reduce || s > 0 ? PROMPT : PROMPT.slice(0, typed);
  const done = s >= 5;

  return (
    <div className="relative">
      <div
        className="absolute -inset-6 -z-10 rounded-[2rem] opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--accent), transparent)" }}
        aria-hidden
      />
      <div
        role="img"
        aria-label="Animated demo of AgentFlow's orchestrator chat: it checks the user's role, routes the question to the sales agent, which uses QuickBooks MCP tools and asks the accounts payable agent, then returns one answer"
        className="overflow-hidden rounded-2xl border border-border bg-surface/90 shadow-2xl shadow-black/50 backdrop-blur"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <p className="font-mono text-xs text-muted-foreground">agentflow · orchestrator chat</p>
          <span className="ml-auto flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            <TechIcon name="MCP" className="size-3" /> MCP
          </span>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          {/* Request */}
          <div className="flex gap-3">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-muted font-mono text-[11px]">SD</span>
            <p className="min-h-[3.75rem] rounded-xl rounded-tl-sm bg-muted/70 px-3.5 py-2.5 text-[13px] leading-relaxed">
              {text}
              {s === 0 && <span className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-accent" />}
            </p>
          </div>

          {/* Pipeline */}
          <ol className="grid grid-cols-4 gap-1.5">
            {STAGES.map((st, i) => {
              const finished = s > i + 1 || done;
              const active = s === i + 1 && !done;
              return (
                <li
                  key={st.name}
                  className={`flex items-center justify-center gap-1.5 rounded-lg border px-1.5 py-1.5 font-mono text-[11px] whitespace-nowrap transition-colors duration-500 ${
                    finished
                      ? "border-accent/30 bg-accent/10 text-accent"
                      : active
                        ? "border-foreground/20 bg-muted text-foreground"
                        : "border-border text-muted-foreground/60"
                  }`}
                >
                  {finished ? <Check className="size-3" /> : active ? <Loader2 className="size-3 animate-spin" /> : null}
                  {st.name}
                </li>
              );
            })}
          </ol>

          {/* Orchestrator log */}
          <div className="h-[6.75rem] space-y-1.5 overflow-hidden rounded-xl border border-border bg-background/60 p-3 font-mono text-[11px] leading-relaxed">
            {STAGES.slice(0, Math.min(s, 4)).map((st, i) => (
              <p key={st.name} className="flex min-w-0 gap-2 text-muted-foreground animate-in fade-in slide-in-from-bottom-1 duration-500">
                <span className="text-accent">›</span>
                <span className={`truncate ${i === Math.min(s, 4) - 1 ? "text-foreground" : ""}`}>{st.log}</span>
              </p>
            ))}
            {s === 0 && <p className="text-muted-foreground/50">› waiting for a message…</p>}
          </div>

          {/* Department agents graph */}
          <div className="relative overflow-hidden rounded-xl border border-border bg-background/60">
            <div className="flex items-center justify-between border-b border-border px-3 py-2">
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <TechIcon name="n8n" className="size-3.5" /> department agents
              </span>
              <span
                className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all duration-500 ${
                  done
                    ? "bg-accent text-accent-foreground"
                    : s === 1
                      ? "bg-foreground text-background ring-4 ring-foreground/10"
                      : s > 1
                        ? "bg-accent/15 text-accent"
                        : "bg-muted text-muted-foreground"
                }`}
              >
                {done ? (
                  <><MessageSquareReply className="size-3" /> Answered</>
                ) : (
                  <><ShieldCheck className="size-3" /> {s === 1 ? "Checking role" : s > 1 ? "Access granted" : "Role check"}</>
                )}
              </span>
            </div>
            <div className="relative h-32">
              <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                {EDGES.map(([a, b, at, peer]) => (
                  <g key={`${a}-${b}`}>
                    <line
                      x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y}
                      stroke="var(--border)" strokeWidth="1.2" strokeDasharray={peer ? "3 4" : undefined}
                      vectorEffect="non-scaling-stroke"
                    />
                    {s >= at && (
                      <line
                        x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y}
                        stroke={peer ? "oklch(0.8 0.12 220)" : "var(--accent)"} strokeWidth="2"
                        vectorEffect="non-scaling-stroke" className="flow"
                      />
                    )}
                  </g>
                ))}
              </svg>
              {NODES.map((n, i) => (
                <div
                  key={n.label}
                  className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-lg border bg-surface px-2 py-1.5 text-[11px] whitespace-nowrap transition-all duration-500 ${
                    s >= 1 ? "opacity-100" : "opacity-40"
                  } ${done || (i === 0 && s >= 1) || (i > 0 && s >= EDGES[i - 1][2]) ? "border-accent/40" : "border-border"}`}
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                >
                  <TechIcon name={n.icon} className="size-3.5" />
                  {n.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentFlowDemo;
