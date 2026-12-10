import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Reveal, SectionHeading, ease } from "@/components/Motion";
import { experience, skills } from "@/data/site";

function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  // The green line draws itself down the timeline as the list scrolls past.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <ol ref={ref} className="relative pl-8 sm:pl-12">
      <span aria-hidden className="absolute bottom-0 left-[5px] top-2 w-0.5 bg-border" />
      <motion.span
        aria-hidden
        style={{ scaleY }}
        className="absolute bottom-0 left-[5px] top-2 w-0.5 origin-top bg-primary"
      />
      {experience.map((job) => (
        <li key={job.title + job.org} className="relative pb-12 last:pb-0">
          <motion.span
            aria-hidden
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -35% 0px" }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="absolute -left-8 top-1.5 h-3 w-3 bg-gold ring-4 ring-white sm:-left-12"
          />
          <Reveal className="grid gap-3 lg:grid-cols-[16rem_1fr] lg:gap-12">
            <div>
              <p className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-primary">
                {job.period || "Earlier"}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{job.place}</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{job.title}</h3>
              <p className="mt-1 text-lg font-semibold">{job.org}</p>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3 leading-relaxed">
                    <span className="mt-[0.7em] h-1 w-1 shrink-0 bg-ink/60" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

const chipList = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const chip = {
  hidden: { opacity: 0, scale: 0.7, y: 8 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35, ease } },
};

export default function Experience() {
  return (
    <>
      <section id="experience" className="py-24 sm:py-32">
        <div className="wrap">
          <SectionHeading
            label="Experience"
            slabs={[
              { text: "Where I've", tone: "paper" },
              { text: "worked.", tone: "ink" },
            ]}
          >
            Three years across fintech, university systems, research and client work.
          </SectionHeading>
          <Timeline />
        </div>
      </section>

      <section id="skills" className="border-t border-border bg-paper py-24 sm:py-32">
        <div className="wrap">
          <SectionHeading
            label="Skills"
            slabs={[
              { text: "What I", tone: "ink" },
              { text: "work with.", tone: "gold" },
            ]}
          />
          <dl className="border-t border-ink">
            {skills.map((s) => (
              <div
                key={s.group}
                className="grid gap-3 border-b border-border py-5 md:grid-cols-[16rem_1fr] md:items-center md:gap-12"
              >
                <dt className="font-heading text-xl font-bold tracking-tight">{s.group}</dt>
                <motion.dd
                  variants={chipList}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                  className="flex flex-wrap gap-2"
                >
                  {s.items.map((item) => (
                    <motion.span
                      key={item}
                      variants={chip}
                      className="rounded border border-ink/20 bg-white px-3.5 py-2 text-[0.95rem] font-medium"
                    >
                      {item}
                    </motion.span>
                  ))}
                </motion.dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
