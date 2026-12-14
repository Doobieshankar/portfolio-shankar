import TechIcon from "./TechIcon";

const METHOD = { GET: "text-sky-300", POST: "text-accent", PATCH: "text-amber-300", DELETE: "text-rose-300" };

const Api = () => (
  <ul className="space-y-1.5 font-mono text-[11px]">
    {[
      ["GET", "/api/products/?category=tees"],
      ["POST", "/api/cart/items/"],
      ["PATCH", "/api/wishlist/"],
      ["POST", "/api/orders/checkout/"],
      ["POST", "/api/payments/razorpay/verify/"],
    ].map(([m, path], i) => (
      <li key={path} className="flex items-center gap-3 rounded-md border border-border bg-background/60 px-2.5 py-1.5" style={{ opacity: 1 - i * 0.12 }}>
        <span className={`w-11 ${METHOD[m]}`}>{m}</span>
        <span className="truncate text-muted-foreground">{path}</span>
        <span className="ml-auto text-accent">200</span>
      </li>
    ))}
  </ul>
);

const Cms = () => (
  <div className="rounded-lg border border-border bg-background/60">
    <div className="flex items-center justify-between border-b border-border px-3 py-2 font-mono text-[11px] text-muted-foreground">
      <span>menu · admin</span>
      <span className="rounded bg-accent/15 px-1.5 py-0.5 text-accent">published</span>
    </div>
    {[["Buns", true], ["Brownies", true], ["Celebration cakes", true], ["Seasonal specials", false]].map(([name, on]) => (
      <div key={name} className="flex items-center justify-between px-3 py-2 text-xs">
        <span className={on ? "" : "text-muted-foreground"}>{name}</span>
        <span className={`flex h-4 w-7 items-center rounded-full p-0.5 ${on ? "justify-end bg-accent" : "bg-muted"}`}>
          <span className="size-3 rounded-full bg-background" />
        </span>
      </div>
    ))}
  </div>
);

const STAGES = [["Script", "Ollama"], ["Image", null], ["Voice", null], ["Edit", null], ["Check", "Ollama"], ["Post", "Instagram"]];

const Pipeline = () => (
  <div className="relative py-3">
    <svg className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 overflow-visible" aria-hidden>
      <line x1="4%" x2="96%" y1="0" y2="0" stroke="var(--border)" />
      <line x1="4%" x2="96%" y1="0" y2="0" stroke="var(--accent)" strokeWidth="1.5" className="flow" />
    </svg>
    <ol className="relative grid grid-cols-6 gap-1.5">
      {STAGES.map(([label, icon], i) => (
        <li key={label} className="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-surface px-1 py-2 text-[10px]">
          {icon ? <TechIcon name={icon} className="size-4" /> : <span className="font-mono text-xs text-accent">{i + 1}</span>}
          {label}
        </li>
      ))}
    </ol>
  </div>
);

const VISUALS = { api: Api, cms: Cms, pipeline: Pipeline };

const ProjectVisual = ({ kind }) => {
  const V = VISUALS[kind];
  return V ? <V /> : null;
};

export default ProjectVisual;
