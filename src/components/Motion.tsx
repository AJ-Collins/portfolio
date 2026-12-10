import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({
  delay = 0,
  y = 24,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.65, ease, delay }}
      {...props}
    />
  );
}

const slabTone = {
  paper: "bg-paper text-ink",
  ink: "bg-ink text-white",
  gold: "bg-gold text-ink",
  green: "bg-primary text-white",
} as const;

export type Slab = { text: string; tone: keyof typeof slabTone };

/** A heading set as stacked colour blocks that slide in one after another. */
export function Slabs({
  as: Tag = "h2",
  slabs,
  className = "",
  onLoad = false,
}: {
  as?: "h1" | "h2";
  slabs: Slab[];
  className?: string;
  /** Animate on page load instead of when scrolled into view. */
  onLoad?: boolean;
}) {
  return (
    <Tag className={`flex flex-col items-start gap-1.5 font-extrabold leading-[1.02] tracking-tight ${className}`}>
      {slabs.map((s, i) => {
        const to = { opacity: 1, x: 0 };
        const view = onLoad ? { animate: to } : { whileInView: to, viewport: { once: true, margin: "0px 0px -60px 0px" } };
        return (
          <motion.span
            key={s.text}
            initial={{ opacity: 0, x: -36 }}
            {...view}
            transition={{ duration: 0.7, ease, delay: 0.05 + i * 0.12 }}
            className={`slab ${slabTone[s.tone]} ${i % 2 ? "sm:ml-8" : ""}`}
          >
            {s.text}
          </motion.span>
        );
      })}
    </Tag>
  );
}

export function SectionHeading({
  label,
  slabs,
  children,
}: {
  label: string;
  slabs: Slab[];
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-14 grid gap-6 md:mb-20 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
      <div>
        <Reveal y={12}>
          <p className="eyebrow mb-5">{label}</p>
        </Reveal>
        <Slabs slabs={slabs} className="text-[clamp(2rem,6vw,4.25rem)]" />
      </div>
      {children && (
        <Reveal delay={0.15}>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground lg:justify-self-end">{children}</p>
        </Reveal>
      )}
    </div>
  );
}

/** A screenshot in a plain browser window frame. */
export function BrowserFrame({
  src,
  alt,
  url,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  url?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div className={`overflow-hidden rounded-lg border border-ink/20 bg-white ${className}`}>
      <div className="flex h-8 items-center gap-1.5 border-b border-ink/15 bg-paper px-3">
        <span className="h-2 w-2 rounded-full bg-ink/25" />
        <span className="h-2 w-2 rounded-full bg-ink/25" />
        <span className="h-2 w-2 rounded-full bg-ink/25" />
        {url && (
          <span className="ml-3 min-w-0 flex-1 truncate font-mono text-[0.7rem] text-ink/75">{url}</span>
        )}
      </div>
      <div className="aspect-[16/10] overflow-hidden bg-paper">
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}

/**
 * A screenshot on a laptop. The lid starts half closed and opens as the
 * laptop scrolls up the screen.
 */
export function Laptop({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "center 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.6 });
  const rotateX = useTransform(p, [0, 1], [-78, 0]);
  const scale = useTransform(p, [0, 1], [0.9, 1]);
  const shade = useTransform(p, [0, 0.8], [0.55, 0]);

  return (
    <div ref={ref} className="px-[6%]" style={{ perspective: 1800 }}>
      <motion.div style={reduced ? undefined : { scale }} className="origin-bottom">
        <motion.div
          style={reduced ? undefined : { rotateX, transformOrigin: "50% 100%" }}
          className="relative rounded-t-[1.1rem] border-[0.5rem] border-b-[0.7rem] border-ink bg-ink sm:border-[0.7rem] sm:border-b-[0.9rem]"
        >
          <span className="absolute -top-[0.4rem] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white/30 sm:-top-[0.5rem]" />
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.3rem] bg-paper">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            {!reduced && (
              <motion.span aria-hidden style={{ opacity: shade }} className="absolute inset-0 bg-ink" />
            )}
          </div>
        </motion.div>
        <div className="relative -mx-[6.5%] h-3 rounded-b-xl rounded-t-sm bg-[#c3ccc7] sm:h-4">
          <span className="absolute left-1/2 top-0 h-1 w-[14%] -translate-x-1/2 rounded-b-md bg-[#99a59f] sm:h-1.5" />
        </div>
        <div className="-mx-[3%] h-1 rounded-b-full bg-ink/15" />
      </motion.div>
    </div>
  );
}

/** Counts the last number in a figure such as "~10,000" or "27 MB" up from zero when it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const reduced = useReducedMotion();
  const match = value.match(/^(.*?)([\d,]+)(\D*)$/);
  const target = match ? Number(match[2].replace(/,/g, "")) : 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !match || reduced) return;
    const controls = animate(0, target, { duration: 1.4, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, reduced]);

  if (!match) return <span ref={ref}>{value}</span>;
  const shown = reduced || (inView && n === target) ? match[2] : n.toLocaleString("en-US");
  return (
    <span ref={ref} className="tabular-nums">
      {match[1]}
      {shown}
      {match[3]}
    </span>
  );
}

/** Uncovers its children with a wipe from the left, while they settle from a slight zoom. */
export function Wipe({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -100px 0px" }}
      transition={{ duration: 1, ease }}
    >
      <motion.div
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        transition={{ duration: 1.3, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export { ease };
