import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { GraduationCap, Landmark, CalendarDays } from "lucide-react";

/** Rotating one-line tagline. Reads as a single sentence list to screen readers. */
export const TextRotate = ({
  phrases,
  interval = 2800,
  className = "",
}: {
  phrases: string[];
  interval?: number;
  className?: string;
}) => {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || phrases.length < 2) return;
    const id = setInterval(() => setI((v) => (v + 1) % phrases.length), interval);
    return () => clearInterval(id);
  }, [phrases.length, interval, reduce]);

  return (
    <div className={`relative h-8 overflow-hidden ${className}`}>
      <span className="sr-only">{phrases.join(". ")}</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          aria-hidden="true"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {phrases[i]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

/** Counts up to `value` the first time it scrolls into view. */
export const CountUp = ({ value, className = "" }: { value: number; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className={className}>
      {(inView ? n : 0).toLocaleString()}
    </span>
  );
};

/** "01 — LABEL" eyebrow with a hairline rule. */
export const SectionLabel = ({
  num,
  children,
  className = "",
  tone = "light",
}: {
  num: string;
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) => (
  <div className={`flex items-center gap-4 ${className}`}>
    <span className="font-editorial text-sm tabular-nums text-nobel-gold">{num}</span>
    <span className={`h-px w-10 ${tone === "dark" ? "bg-white/30" : "bg-slate-300"}`} aria-hidden="true" />
    <span
      className={`text-xs font-bold uppercase tracking-[0.4em] ${
        tone === "dark" ? "text-nobel-gold" : "text-slate-600"
      }`}
    >
      {children}
    </span>
  </div>
);

/** Large outlined word behind a section heading. Decorative only. */
export const GhostWord = ({
  children,
  className = "",
  dark = false,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) => (
  <span
    aria-hidden="true"
    className={`ghost-word ${dark ? "ghost-word--dark" : ""} pointer-events-none select-none absolute z-0 font-editorial font-bold uppercase whitespace-nowrap ${className}`}
  >
    {children}
  </span>
);

const quickLinks = [
  { to: "/resources", label: "Study", icon: GraduationCap },
  { to: "/history", label: "History", icon: Landmark },
  { to: "/events", label: "Events", icon: CalendarDays },
];

/** Thumb-reach quick links, phones only. */
export const MobileBottomBar = () => (
  <nav
    aria-label="Quick links"
    className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-ui-dark/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)] no-print"
  >
    <ul className="grid grid-cols-3">
      {quickLinks.map(({ to, label, icon: Icon }) => (
        <li key={to}>
          <Link
            to={to}
            className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold uppercase tracking-widest text-white/80 active:text-nobel-gold focus-visible:text-nobel-gold"
          >
            <Icon size={18} aria-hidden="true" />
            {label}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);
