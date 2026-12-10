import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Laptop, Reveal, SectionHeading, ease } from "@/components/Motion";
import { featured, projects, type Project } from "@/data/site";

const filters = ["All", "Platform", "AI", "Website"] as const;
const filterLabels: Record<(typeof filters)[number], string> = {
  All: "All",
  Platform: "Platforms",
  AI: "AI",
  Website: "Websites",
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.a
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.55, ease, delay: (index % 3) * 0.09 }}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col"
    >
      <div className="overflow-hidden rounded-lg border border-ink/15 bg-paper">
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={project.image}
            alt={`${project.name} screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="label mb-2">{project.kind}</p>
        <h3 className="flex items-start justify-between gap-3 text-2xl font-bold tracking-tight">
          {project.name}
          <ArrowUpRight
            size={20}
            className="mt-1 shrink-0 text-ink/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
          />
        </h3>
        <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="wrap">
        <SectionHeading
          label="Selected work"
          slabs={[
            { text: "Products I built", tone: "ink" },
            { text: "and shipped.", tone: "gold" },
          ]}
        >
          Four recent builds in detail, then everything else. Every one is live: open it and look around.
        </SectionHeading>

        <div className="space-y-20 sm:space-y-28">
          {featured.map((p, i) => (
            <article
              key={p.name}
              className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20"
            >
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                  aria-label={`Open ${p.name}`}
                >
                  <Laptop src={p.image} alt={`${p.name} home page`} />
                </a>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="label mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="bg-gold px-2 py-1 font-semibold text-ink">{p.year}</span>
                  {p.client}
                </p>
                <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl xl:text-5xl">{p.name}</h3>
                <p className="mt-2 text-lg font-semibold text-primary">{p.kind}</p>
                <p className="mt-5 leading-relaxed text-muted-foreground">{p.description}</p>
                <dl className="mt-7 border-t border-ink">
                  {p.surfaces.map((s) => (
                    <div key={s.name} className="grid gap-1 border-b border-border py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                      <dt className="font-heading font-bold">{s.name}</dt>
                      <dd className="text-sm leading-relaxed text-muted-foreground">{s.detail}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-6 space-y-2.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm">
                      <Check size={16} className="mt-0.5 shrink-0 text-primary" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-line mt-8">
                  Visit {p.urlLabel} <ArrowUpRight size={16} />
                </a>
              </Reveal>
            </article>
          ))}
        </div>

        <Reveal className="mb-10 mt-28 flex flex-col gap-6 border-t border-border pt-10 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="text-3xl font-extrabold tracking-tight sm:text-5xl">More work</h3>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`h-10 rounded-md border px-4 text-sm font-medium transition-colors ${
                  filter === f
                    ? "border-ink bg-ink text-white"
                    : "border-border bg-white text-muted-foreground hover:border-ink hover:text-ink"
                }`}
              >
                {filterLabels[f]}
                <span className="ml-2 font-mono text-xs opacity-60">
                  {f === "All" ? projects.length : projects.filter((p) => p.category === f).length}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-10">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
