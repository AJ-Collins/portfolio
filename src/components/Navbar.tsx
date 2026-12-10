import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Github, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { profile } from "@/data/site";

const links = [
  { id: "research", label: "Research & AI" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ["top", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur transition-[border-color] duration-300 ${
        scrolled || open ? "border-b border-border" : "border-b border-transparent"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="flex items-center" aria-label="Collins Kiprotich, back to top">
          <Logo />
        </a>

        <div className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-7">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`relative py-2 text-sm font-medium transition-colors ${
                active === l.id ? "text-ink" : "text-muted-foreground hover:text-ink"
              }`}
            >
              {l.label}
              {active === l.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
            </a>
          ))}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-line h-10 px-4"
          >
            <Github size={16} /> GitHub
          </a>
          <a href={profile.resume} download className="btn-ink h-10 px-4">
            <Download size={15} /> Download CV
          </a>
        </div>

        <div className="flex items-center lg:hidden">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-11 w-11 items-center justify-center"
          >
            <Github size={21} />
          </a>
        <button
          className="-mr-2 flex h-11 w-11 items-center justify-center"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="wrap flex flex-col pb-6">
              {links.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-4 font-heading text-xl font-semibold"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-line mt-6"
              >
                <Github size={16} /> GitHub
              </a>
              <a href={profile.resume} download className="btn-ink mt-3">
                <Download size={15} /> Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary"
        style={{ scaleX: progress }}
      />
    </header>
  );
}
