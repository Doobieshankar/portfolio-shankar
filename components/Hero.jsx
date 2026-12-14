"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import AgentFlowDemo from "./AgentFlowDemo";
import Socials from "./Socials";
import TechIcon from "./TechIcon";

const STACK = [
  "Python", "LangGraph", "LangChain", "Azure OpenAI", "MCP", "Flask", "FastAPI", "Django REST Framework",
  "n8n", "React", "TypeScript", "Next.js", "PostgreSQL", "Docker", "Ollama", "Tailwind CSS", "Vercel", "Nginx",
];

const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

const Hero = ({ home }) => {
  const reduce = useReducedMotion();
  const enter = (d) => (reduce ? {} : rise(d));

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 pt-28 pb-10 lg:grid-cols-[1.05fr_0.95fr] [&>*]:min-w-0">
        <div>
          <motion.p {...enter(0)} className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {home.availability}
          </motion.p>

          <motion.p {...enter(0.05)} className="mt-8 font-mono text-sm text-muted-foreground">
            {home.name} <span className="text-accent">/</span> {home.title}
          </motion.p>
          <motion.h1 {...enter(0.1)} className="mt-3 text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-[4.5rem]">
            {home.headline[0]}
            <br />
            <span className="bg-gradient-to-r from-accent via-[oklch(0.85_0.13_190)] to-[oklch(0.8_0.12_230)] bg-clip-text text-transparent">
              {home.headline[1]}
            </span>
          </motion.h1>
          <motion.p {...enter(0.2)} className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {home.description}
          </motion.p>

          <motion.div {...enter(0.3)} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="lift inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground shadow-[0_0_40px_-8px_var(--accent)] transition active:scale-[0.97]"
            >
              See my projects <ArrowDownRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="lift inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-5 py-3 text-sm font-medium backdrop-blur transition hover:bg-muted active:scale-[0.97]"
            >
              <Mail className="size-4" /> Email me
            </a>
            <Socials />
          </motion.div>
        </div>

        <motion.div {...enter(0.35)}>
          <AgentFlowDemo />
        </motion.div>
      </div>

      {/* Stack strip */}
      <div className="relative border-y border-border bg-surface/40 py-5 backdrop-blur">
        <div className="marquee overflow-hidden">
          <ul className="marquee-track flex w-max gap-10" aria-label="Technologies I use">
            {[...STACK, ...STACK].map((t, i) => (
              <li key={i} aria-hidden={i >= STACK.length} className="flex items-center gap-2.5 text-sm whitespace-nowrap text-muted-foreground">
                <TechIcon name={t} className="size-5" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Hero;
