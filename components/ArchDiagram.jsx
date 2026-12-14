import { Bot, MessagesSquare, Server, ShieldCheck } from "lucide-react";
import TechIcon from "./TechIcon";

// AgentFlow's multi-agent core (orchestrator_chat): an orchestrator routes each message to a
// department agent; each agent has its own QuickBooks MCP tools and can "Ask Another Department".
const HUB = { x: 50, y: 50 };
const AGENTS = [
  { x: 22, y: 14, name: "Sales agent", tool: "search_invoices" },
  { x: 78, y: 14, name: "Customer agent", tool: "get_customer" },
  { x: 88, y: 50, name: "Payables agent", tool: "search_bills" },
  { x: 78, y: 86, name: "Finance agent", tool: "get_profit_and_loss" },
  { x: 22, y: 86, name: "Inventory agent", tool: "search_items" },
  { x: 12, y: 50, name: "HR agent", tool: "search_employees" },
];
const line = { vectorEffect: "non-scaling-stroke" };

const ArchDiagram = () => (
  <div>
    {/* Phones: too narrow for the radial layout, so stack it. */}
    <div className="sm:hidden" aria-hidden>
      <div className="mx-auto flex w-fit flex-col items-center gap-1 rounded-2xl border border-accent/40 bg-background px-4 py-3 text-center text-xs shadow-[0_0_60px_-10px_var(--accent)]">
        <MessagesSquare className="size-5 text-accent" />
        <span className="font-semibold">Orchestrator chat</span>
        <span className="font-mono text-[10px] text-muted-foreground">role check · LLM routing</span>
      </div>
      <svg className="mx-auto block h-6 w-px overflow-visible" aria-hidden>
        <line x1="0" y1="0" x2="0" y2="24" stroke="var(--accent)" strokeWidth="1.5" className="flow" />
      </svg>
      <ul className="grid grid-cols-2 gap-2 rounded-2xl border border-dashed border-[oklch(0.8_0.12_220/40%)] p-2">
        {AGENTS.map((a) => (
          <li key={a.name} className="flex items-center gap-2 rounded-xl border border-border bg-surface px-2 py-2 text-[11px]">
            <Bot className="size-3.5 shrink-0 text-accent" />
            <span className="min-w-0">
              <span className="block font-medium">{a.name}</span>
              <span className="block truncate font-mono text-[9px] text-muted-foreground">{a.tool}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>

    <div
      className="relative hidden aspect-[4/3] w-full text-[11px] sm:block"
      role="img"
      aria-label="AgentFlow multi-agent architecture: an orchestrator chat routes messages to six department agents (sales, customers, payables, finance, inventory, HR), each with its own QuickBooks MCP tools, and the agents ask one another for data"
    >
      <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {AGENTS.map((a, i) => {
          const next = AGENTS[(i + 1) % AGENTS.length];
          return (
            <g key={a.name}>
              {/* orchestrator <-> agent */}
              <line x1={HUB.x} y1={HUB.y} x2={a.x} y2={a.y} stroke="var(--border)" strokeWidth="1" {...line} />
              <line x1={HUB.x} y1={HUB.y} x2={a.x} y2={a.y} stroke="var(--accent)" strokeWidth="1.5" className="flow" style={{ animationDelay: `${i * -0.3}s` }} {...line} />
              {/* agent <-> agent: "Ask Another Department" */}
              <line x1={a.x} y1={a.y} x2={next.x} y2={next.y} stroke="var(--border)" strokeWidth="1" strokeDasharray="2 4" {...line} />
              <line x1={a.x} y1={a.y} x2={next.x} y2={next.y} stroke="oklch(0.8 0.12 220)" strokeWidth="1.2" opacity="0.7" className="flow" style={{ animationDuration: "2s" }} {...line} />
            </g>
          );
        })}
      </svg>

      <div
        className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-2xl border border-accent/40 bg-background px-4 py-3 text-center shadow-[0_0_60px_-10px_var(--accent)]"
        style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
      >
        <MessagesSquare className="size-5 text-accent" />
        <span className="font-semibold whitespace-nowrap">Orchestrator chat</span>
        <span className="font-mono text-[10px] whitespace-nowrap text-muted-foreground">role check · LLM routing</span>
      </div>

      {AGENTS.map((a) => (
        <div
          key={a.name}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-border bg-surface px-2.5 py-2"
          style={{ left: `${a.x}%`, top: `${a.y}%` }}
        >
          <span className="grid size-6 place-items-center rounded-md bg-accent/15 text-accent">
            <Bot className="size-3.5" />
          </span>
          <span>
            <span className="block font-medium whitespace-nowrap">{a.name}</span>
            <span className="flex items-center gap-1 font-mono text-[10px] whitespace-nowrap text-muted-foreground">
              <TechIcon name="MCP" className="size-2.5" /> {a.tool}
            </span>
          </span>
        </div>
      ))}
    </div>

    <ul className="mt-4 grid grid-cols-1 gap-2 text-[11px] sm:grid-cols-3">
      {[
        [ShieldCheck, "Role + department access"],
        [Server, "n8n agents on server"],
        [null, "QuickBooks MCP tools"],
      ].map(([Icon, label]) => (
        <li key={label} className="flex items-center justify-center gap-1.5 rounded-lg border border-border bg-background/50 px-2 py-2 text-center">
          {Icon ? <Icon className="size-3.5 shrink-0 text-accent" /> : <TechIcon name="QuickBooks" className="size-3.5 shrink-0" />}
          {label}
        </li>
      ))}
    </ul>
  </div>
);

export default ArchDiagram;
