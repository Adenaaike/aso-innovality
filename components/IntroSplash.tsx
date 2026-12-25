"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AnimatedLogo } from "@/components/AnimatedLogo";

const EASE = [0.22, 1, 0.36, 1] as const;
const LENGTH = 1950; // how long the logo plays, in milliseconds

// First-page intro: the logo builds itself, then the page opens. Once per visit; a click or any key skips it.
export function IntroSplash() {
  const [show, setShow] = useState(true);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (document.documentElement.dataset.introSeen === "1") { setShow(false); return; }
    try { sessionStorage.setItem("aso-intro-seen", "1"); } catch {}
    document.body.style.overflow = "hidden";
    // The logo starts moving before the rest of the page is ready, so only wait for the part that is left
    const played = Number(box.current?.getAnimations?.({ subtree: true })[0]?.currentTime ?? 0);
    const timer = setTimeout(() => setShow(false), Math.max(250, LENGTH - played));
    const skip = () => setShow(false);
    window.addEventListener("keydown", skip);
    return () => { clearTimeout(timer); window.removeEventListener("keydown", skip); };
  }, []);

  useEffect(() => { if (!show) document.body.style.overflow = ""; }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div ref={box} aria-hidden onClick={() => setShow(false)}
          className="aso-intro fixed inset-0 z-[80] grid cursor-pointer place-items-center bg-navy text-white"
          exit={{ opacity: 0, transition: { duration: 0.4, ease: EASE } }}>
          <motion.div exit={{ scale: 1.12, transition: { duration: 0.4, ease: EASE } }}>
            <AnimatedLogo className="h-24 md:h-32" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
