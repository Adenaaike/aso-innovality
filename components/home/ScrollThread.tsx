"use client";
import { motion, useScroll, useSpring } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// The thread: a thin line under the menu that fills as you scroll, moving from blue to red to gold
export function ScrollThread() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  if (reduce) return null;
  return <motion.div aria-hidden style={{ scaleX }} className="thread-gradient fixed inset-x-0 top-16 z-40 h-[3px] origin-left" />;
}

// A line that draws itself across when it scrolls into view (used by the process timeline)
export function DrawLine({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <span aria-hidden className={`thread-gradient block ${className}`} />;
  return (
    <motion.span aria-hidden className={`thread-gradient block origin-left ${className}`}
      initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} />
  );
}
