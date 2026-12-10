import { ArrowUpRight } from "lucide-react";
import { BrowserFrame, CountUp, Reveal, SectionHeading, Wipe } from "@/components/Motion";
import { aiWork, publications } from "@/data/site";

export default function Research() {
  return (
    <section id="research" className="border-y border-border bg-paper py-24 sm:py-32">
      <div className="wrap">
        <SectionHeading
          label="Research & AI"
          slabs={[
            { text: "AI research and", tone: "ink" },
            { text: "model development.", tone: "green" },
          ]}
        >
          I build and train models, not only call them. Two peer-reviewed papers in 2026, both from
          the LAIPCH-K project preserving Bajuni and Pokomo heritage on Kenya's coast.
        </SectionHeading>

        <div className="grid gap-8 lg:grid-cols-2">
          {publications.map((pub, i) => (
            <Reveal
              key={pub.doi}
              delay={i * 0.1}
              className="group flex min-w-0 flex-col rounded-lg border border-ink/15 bg-white p-5 sm:p-7"
            >
              <Wipe className="overflow-hidden rounded-lg">
                <BrowserFrame src={pub.image} alt={pub.imageAlt} url={pub.imageCaption} />
              </Wipe>

              <p className="label mt-7 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="bg-ink px-1.5 py-0.5 text-white">Paper · {pub.year}</span>
                {pub.role}
              </p>
              <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight sm:text-2xl xl:text-3xl">{pub.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {pub.journal} · {pub.issue}
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{pub.summary}</p>

              <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-border py-5">
                {pub.facts.map((f) => (
                  <div key={f.label}>
                    <dd className="font-heading text-2xl font-bold tracking-tight sm:text-3xl xl:text-4xl">
                      <CountUp value={f.value} />
                    </dd>
                    <dt className="mt-1 text-xs leading-snug text-muted-foreground">{f.label}</dt>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex flex-1 flex-wrap content-start gap-1.5">
                {pub.methods.map((m) => (
                  <span key={m} className="chip">{m}</span>
                ))}
              </div>

              <a
                href={`https://doi.org/${pub.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 self-start font-mono text-xs font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
              >
                DOI: {pub.doi} <ArrowUpRight size={14} />
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {aiWork.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.06} className="border-t-4 border-gold pt-5">
              <h3 className="text-xl font-bold tracking-tight">{a.name}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{a.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
