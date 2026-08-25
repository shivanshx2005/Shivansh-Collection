import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const raf = useRef();

  useEffect(() => {
    const start = performance.now();
    const duration = 1800; // short, premium — not annoying

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out for a satisfying finish
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 900);
        }, 250);
      }
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-carbon"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        >
          {/* thin gold line sweep */}
          <motion.div
            className="absolute top-1/2 left-0 h-px w-full bg-accent/40"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress / 100 }}
            style={{ originX: 0 }}
            transition={{ ease: "linear" }}
          />

          <motion.h1
            className="text-gradient-silver text-3xl md:text-5xl font-extrabold tracking-luxury uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Shivansh Collection
          </motion.h1>

          <motion.p
            className="mt-4 text-xs tracking-[0.5em] uppercase text-silver"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Where Performance Meets Obsession
          </motion.p>

          <div className="mt-16 font-mono text-sm text-silver tabular-nums">
            {String(progress).padStart(3, "0")}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
