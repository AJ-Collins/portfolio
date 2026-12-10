import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { BrowserFrame, ease } from "@/components/Motion";
import { featured } from "@/data/site";

const cards = [
  { project: featured[0], pos: "left-0 top-0 w-[68%]", z: -150, drift: -70, float: 7 },
  { project: featured[1], pos: "left-[15%] top-[24%] w-[68%]", z: 0, drift: 0, float: 9 },
  { project: featured[2], pos: "left-[36%] top-[50%] w-[62%]", z: 150, drift: 90, float: 6 },
];

/** True when the deck sits beside the headline rather than stacked under it. */
function useSideBySide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1280px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return wide;
}

function Card({
  card,
  index,
  scroll,
  still,
  spread,
}: {
  card: (typeof cards)[number];
  index: number;
  scroll: MotionValue<number>;
  still: boolean;
  /** Whether the screens may drift apart on scroll. */
  spread: boolean;
}) {
  // The three screens pull apart as the page scrolls.
  const y = useTransform(scroll, [0, 700], [0, card.drift]);
  return (
    <motion.div
      className={`absolute ${card.pos}`}
      style={{ y: still || !spread ? 0 : y, z: card.z, transformStyle: "preserve-3d" }}
    >
      <motion.div
        initial={{ opacity: 0, x: 140, y: 90, rotateZ: 10 }}
        animate={{ opacity: 1, x: 0, y: 0, rotateZ: 0 }}
        transition={{ duration: 1, ease, delay: 0.3 + index * 0.16 }}
      >
        <motion.div
          animate={still ? undefined : { y: [0, -card.float, 0] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
        >
          <BrowserFrame
            src={card.project.image}
            alt={`${card.project.name} home page`}
            url={card.project.urlLabel}
            eager
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Three live projects as a deck of screens in 3D. It leans toward the pointer and spreads on scroll. */
export default function HeroDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const still = !!useReducedMotion();
  // Stacked under the headline there is no room to spread: the screens would slide over the stats.
  const spread = useSideBySide();
  const { scrollY } = useScroll();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 18 });
  const sy = useSpring(my, { stiffness: 110, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-26, -10]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [14, 2]);

  const onMove = (e: React.PointerEvent) => {
    if (still || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="mx-auto hidden w-full max-w-2xl md:block xl:max-w-none"
      style={{ perspective: 1600 }}
    >
      <motion.div
        className="relative aspect-[5/4] xl:scale-[1.18]"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {cards.map((card, i) => (
          <Card key={card.project.name} card={card} index={i} scroll={scrollY} still={still} spread={spread} />
        ))}
        <motion.div
          className="absolute left-[4%] top-[70%]"
          style={{ z: 230 }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease, delay: 1.1 }}
        >
          <span className="block bg-gold px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink sm:text-sm">
            EN → Kibajuni · 27 MB model
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
