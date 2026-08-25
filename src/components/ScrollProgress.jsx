import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { MagneticButton } from "./MagneticButton";

export default function ScrollProgress() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      ref={ref}
      className="fixed top-0 left-0 right-0 h-[2px] z-[80] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #c9a227 0%, #f5f5f4 100%)",
      }}
    />
  );
}

export function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.8 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none"
    >
      <span className="text-[10px] tracking-[0.4em] uppercase text-silver">
        Scroll
      </span>
      <div className="h-12 w-px bg-white/10 relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-full h-4 bg-accent"
          animate={{ y: [-16, 48] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}
