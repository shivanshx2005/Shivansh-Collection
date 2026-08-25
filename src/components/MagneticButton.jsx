import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * MagneticButton — a premium CTA that leans toward the cursor
 * and springs back on exit.
 */
export function MagneticButton({ children, className = "", onClick, variant = "solid" }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * 0.3, y: y * 0.4 });
  };

  const base =
    "relative inline-flex items-center justify-center px-8 py-3.5 text-[11px] font-bold tracking-[0.25em] uppercase transition-colors duration-300 overflow-hidden group";
  const styles =
    variant === "outline"
      ? "border border-white/20 text-white hover:border-accent hover:text-accent"
      : "bg-white text-black hover:bg-accent";

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      onClick={onClick}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 200, damping: 16 }}
      data-cursor
      className={`${base} ${styles} ${className}`}
    >
      {/* light sweep */}
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

export default MagneticButton;
