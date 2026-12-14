import { ArrowUpRight, GraduationCap, Languages, Mail, MapPin, Phone, Radio } from "lucide-react";
import { home } from "@/data/heroData";
import { aboutData } from "@/data/aboutData";
import { projectsData } from "@/data/projectsData";
import { contactData } from "@/data/contactData";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import GlobeClient from "@/components/GlobeClient";
import ContactForm from "@/components/ContactForm";
import Socials from "@/components/Socials";
import TechIcon from "@/components/TechIcon";
import CountUp from "@/components/CountUp";
import Statement from "@/components/Statement";
import ArchDiagram from "@/components/ArchDiagram";
import ProjectVisual from "@/components/ProjectVisual";

const card = "spot rounded-3xl border border-border bg-surface/70 backdrop-blur";

const SectionHeading = ({ index, kicker, title, children }) => (
  <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
    <div>
      <p className="font-mono text-sm text-accent">
        {index} <span className="text-muted-foreground">— {kicker}</span>
      </p>
      <h2 className="mt-3 max-w-2xl text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">{title}</h2>
    </div>
    {children && <p className="max-w-sm text-muted-foreground">{children}</p>}
  </Reveal>
);

const Chip = ({ name }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/50 px-2.5 py-1 text-xs text-muted-foreground">
    <TechIcon name={name} className="size-3.5" />
    {name}
  </span>
);

const Section = ({ id, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
    {children}
  </section>
);

export default function Page() {
  const [featured, ...projects] = projectsData.filter((p) => !p.archived);
  const earlier = projectsData.filter((p) => p.archived);
  const [current] = aboutData.experience;

  return (
    <>
      <Hero home={home} />

      {/* ABOUT — bento */}
      <Section id="about">
        <SectionHeading index="01" kicker="about" title="I build agents that work as a team.">
          1+ year building production AI and full-stack systems, from the API layer to the deploy.
        </SectionHeading>

        <div className="grid gap-4 md:grid-cols-12">
          <Reveal className={`${card} p-7 md:col-span-8`}>
            <p className="text-lg leading-relaxed text-pretty sm:text-xl">
              {aboutData.objective}
            </p>
          </Reveal>

          <Reveal delay={0.05} className={`${card} relative overflow-hidden md:col-span-4 md:row-span-2`}>
            <div className="p-7">
              <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <MapPin className="size-3.5 text-accent" /> based in
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">Bengaluru, India</p>
              <p className="mt-1 text-sm text-muted-foreground">Open to Bengaluru, Mysuru & remote</p>
            </div>
            <div className="-mb-16 flex justify-center">
              <GlobeClient />
            </div>
          </Reveal>

          <Reveal delay={0.1} className={`${card} p-7 md:col-span-4`}>
            <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <Radio className="size-3.5 text-accent" /> currently
            </p>
            <p className="mt-3 text-lg font-semibold">{current.title} at {current.company}</p>
            <p className="mt-1 text-sm text-muted-foreground">Building the orchestrator and department agents behind AgentFlow.</p>
          </Reveal>

          <Reveal delay={0.15} className={`${card} p-7 md:col-span-4`}>
            <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <Languages className="size-3.5 text-accent" /> languages
            </p>
            <ul className="mt-3 space-y-1">
              {aboutData.languages.map((l) => {
                const [lang, level] = l.split(" - ");
                return (
                  <li key={l} className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold">{lang}</span>
                    <span className="text-right text-xs text-muted-foreground">{level}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {home.stats.map((s, i) => (
            <Reveal key={s.label} delay={0.05 * i} className={`${card} p-6 md:col-span-6 lg:col-span-3`}>
              <p className="text-4xl font-semibold tracking-tight sm:text-5xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Statement
        text="One chat, many agents. The orchestrator checks who you are, picks the right agent, and the agents ask each other for whatever they are missing."
        accentWords={["orchestrator", "agent", "agents"]}
      />

      {/* EXPERIENCE */}
      <Section id="experience">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading index="02" kicker="experience" title="Where I've built things." />
            <Reveal className="-mt-4 space-y-3 text-sm text-muted-foreground">
              <p>From teaching Python to shipping agent platforms, in about three and a half years.</p>
            </Reveal>
          </div>

          <ol className="space-y-4">
            {aboutData.experience.map((exp, i) => (
              <Reveal key={exp.title} delay={i * 0.05}>
                <li className={`${card} p-7`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs tracking-wide text-accent uppercase">{exp.period}</p>
                    <p className="text-xs text-muted-foreground">{exp.place}</p>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                    {exp.title} <span className="text-muted-foreground">· {exp.company}</span>
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                        <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tech.map((t) => <Chip key={t} name={t} />)}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects">
        <SectionHeading index="03" kicker="projects" title="Selected work, live in production.">
          Two client sites in use today, one agent platform at work, and a fully local GenAI pipeline.
        </SectionHeading>

        <Reveal>
          <article className={`${card} grid items-center gap-8 overflow-hidden p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]`}>
            <div>
              <p className="font-mono text-xs text-accent">FEATURED · @ GOTOZ</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{featured.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{featured.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {featured.tech.map((t) => <Chip key={t} name={t} />)}
              </div>
            </div>
            <ArchDiagram />
          </article>
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <a href={p.link} target="_blank" rel="noopener noreferrer" className={`${card} group flex h-full flex-col overflow-hidden`}>
                <div className="flex h-56 flex-col justify-center overflow-hidden border-b border-border bg-background/40 p-5 [&>*]:transition-transform [&>*]:duration-500 group-hover:[&>*]:scale-[1.02]">
                  <ProjectVisual kind={p.visual} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                    <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 4).map((t) => <Chip key={t} name={t} />)}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <h3 className="font-mono text-sm text-muted-foreground">Earlier work</h3>
          <ul className="mt-4 border-t border-border">
            {earlier.map((p) => (
              <li key={p.title}>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 border-b border-border py-5 transition-colors hover:bg-surface/50 sm:flex-row sm:items-center sm:gap-6 sm:px-3"
                >
                  <span className="font-medium sm:w-80 sm:shrink-0">{p.title}</span>
                  <span className="flex-1 truncate text-sm text-muted-foreground">{p.tech.join(" · ")}</span>
                  <ArrowUpRight className="hidden size-4 shrink-0 text-muted-foreground transition group-hover:text-accent sm:block" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {/* SKILLS */}
      <Section id="skills">
        <SectionHeading index="04" kicker="skills" title="The stack I ship with." />
        <div className="grid gap-4 md:grid-cols-3">
          {Object.entries(aboutData.skills).map(([group, list], i) => (
            <Reveal key={group} delay={i * 0.06} className={`${card} p-6`}>
              <h3 className="font-mono text-sm text-accent">{group}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {list.map((s) => (
                  <li key={s} className="flex items-center gap-2 rounded-xl border border-border bg-background/50 px-3 py-2.5 text-[13px] transition hover:border-accent/30 hover:bg-muted/50">
                    <TechIcon name={s} className="size-4 shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className={`${card} mt-4 p-6`}>
          <h3 className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
            <GraduationCap className="size-4 text-accent" /> Education
          </h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {aboutData.education.map((edu) => (
              <li key={edu.degree}>
                <p className="font-semibold">{edu.degree}</p>
                <p className="mt-1 text-sm text-muted-foreground">{edu.school}</p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">{edu.year} · {edu.grade}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {/* CONTACT */}
      <Section id="contact">
        <div className={`${card} relative overflow-hidden p-7 sm:p-12`}>
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
          <div
            className="pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full opacity-25 blur-3xl"
            style={{ background: "var(--accent)" }}
          />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <p className="font-mono text-sm text-accent">
                05 <span className="text-muted-foreground">— contact</span>
              </p>
              <h2 className="mt-3 text-5xl leading-[1] font-semibold tracking-[-0.035em] sm:text-6xl">
                Let&apos;s build
                <br />
                something.
              </h2>
              <p className="mt-6 max-w-md text-lg text-muted-foreground">{contactData.description}</p>
              <div className="mt-10 space-y-4">
                <a href={`mailto:${contactData.email}`} className="group flex items-center gap-3 text-lg sm:text-xl">
                  <Mail className="size-5 text-accent" />
                  <span className="draw">{contactData.email}</span>
                </a>
                <a href={`tel:${contactData.mobile}`} className="group flex items-center gap-3 text-lg sm:text-xl">
                  <Phone className="size-5 text-accent" />
                  <span className="draw">{contactData.mobile}</span>
                </a>
              </div>
              <Socials className="-ml-2.5 mt-8" />
            </Reveal>
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
