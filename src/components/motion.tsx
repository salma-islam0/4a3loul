"use client";
// Animation helpers (added). Page layout/markup stays yours.
import { motion, useInView, useMotionValue, useSpring, useTransform, animate } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fade + slide up when it scrolls into view */
export function Reveal({ children, delay = 0, y = 32, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1.2, ease, delay }}>
      {children}
    </motion.div>
  );
}

/** Parent that staggers its StaggerItem children */
export function Stagger({ children, className, gap = 0.1 }: { children: ReactNode; className?: string; gap?: number }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}>
      {children}
    </motion.div>
  );
}

/** Child of Stagger. lift = card hover (rises + shadow) */
export function StaggerItem({ children, className, lift = false }: { children: ReactNode; className?: string; lift?: boolean }) {
  return (
    <motion.div className={className}
      variants={{ hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0, transition: { duration: 1.15, ease } } }}
      whileHover={lift ? { y: -8, boxShadow: "0 24px 48px -16px rgba(13,148,136,0.45)" } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}>
      {children}
    </motion.div>
  );
}

/** Number that counts up when visible */
export function CountUp({ to, duration = 1.3 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => Math.round(n).toLocaleString("en-US"));
  useEffect(() => {
    if (!inView) return;
    const c = animate(v, to, { duration, ease });
    return () => c.stop();
  }, [inView, to, duration, v]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

/** Hero image/placeholder: gentle floating + tilt following the mouse */
export function HeroFloat({ children }: { children: ReactNode }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 15 });
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92, x: -30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1.4, ease, delay: 0.3 }}
      style={{ perspective: 900 }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}>
      <motion.div style={{ rotateX: rx, rotateY: ry }} animate={{ y: [0, -12, 0] }} transition={{ y: { duration: 7, repeat: Infinity, ease: "easeInOut" } }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Soft pulsing teal glow behind the hero */
export function HeroGlow() {
  return (
    <motion.div aria-hidden className="pointer-events-none absolute -top-24 start-1/4 h-72 w-72 rounded-full bg-teal-300/40 blur-3xl"
      animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.9, 0.5] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
  );
}
