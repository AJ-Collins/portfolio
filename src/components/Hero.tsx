import { motion } from "framer-motion";
import { ArrowDownRight, Download, Github, MapPin } from "lucide-react";
import HeroDeck from "@/components/HeroDeck";
import { Slabs, ease, type Slab } from "@/components/Motion";
import { featured, profile, projects, publications } from "@/data/site";

const lines: Slab[] = [
  { text: "Software engineer", tone: "paper" },
  { text: "building web platforms", tone: "ink" },
  { text: "& AI models.", tone: "gold" },
];

const stats = [
  { value: "3+", label: "years building software" },
  { value: String(featured.length + projects.length), label: "projects shipped" },
  { value: String(publications.length), label: "published papers" },
  { value: "3", label: "regions with clients" },
];

export default function Hero() {
  return (
    <section id="top" className="overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36">
      <div className="wrap grid items-center gap-14 xl:grid-cols-[auto_1fr] xl:gap-14">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="eyebrow mb-6 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <span>{profile.name}</span>
            <span className="inline-flex items-center gap-1.5 text-ink/75">
              <MapPin size={15} /> {profile.location}
            </span>
          </motion.p>

          <Slabs as="h1" onLoad slabs={lines} className="text-[clamp(1.9rem,6.8vw,4.1rem)] sm:[&>span]:whitespace-nowrap" />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.55 }}
          >
            <p className="mt-8 max-w-2xl text-lg leading-relaxed sm:text-xl text-muted-foreground">
              I ship full-stack web apps, payment integrations and machine-learning systems for
              clients in East Africa, Nigeria and Germany. I also publish research on neural machine
              translation for low-resource languages.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="#work" className="btn-ink">
                See my work <ArrowDownRight size={16} />
              </a>
              <a href={profile.resume} download className="btn-line">
                <Download size={15} /> Download CV
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-line">
                <Github size={16} /> GitHub
              </a>
              <a href={`mailto:${profile.email}`} className="link px-2 py-3 text-sm font-medium sm:ml-2">
                {profile.email}
              </a>
            </div>
          </motion.div>
        </div>

        <HeroDeck />
      </div>

      <motion.dl
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="wrap mt-16 grid grid-cols-2 gap-y-8 border-t border-border pt-8 sm:mt-20 md:grid-cols-4"
      >
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-heading text-5xl font-extrabold tracking-tight sm:text-6xl">{s.value}</dd>
            <dd className="mt-2 text-base text-muted-foreground">{s.label}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
