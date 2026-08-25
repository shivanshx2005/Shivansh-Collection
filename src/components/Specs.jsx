import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SPECS } from "../lib/data";

function Counter({ value, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1600;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setDisplay((value * eased).toFixed(decimals));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      <span className="text-accent text-2xl md:text-3xl align-top ml-1">{suffix}</span>
    </span>
  );
}

export default function Specs() {
  return (
    <section id="performance" className="relative py-28 md:py-40 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <p className="text-[11px] tracking-[0.5em] uppercase text-accent mb-4">
            Technical Mastery
          </p>
          <h2 className="text-gradient-silver text-4xl md:text-6xl font-extrabold uppercase tracking-tight">
            Specifications
          </h2>
          <div className="mt-6 mx-auto w-16 h-px bg-white/15" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] border border-white/[0.06]">
          {SPECS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group relative bg-carbon p-10 hover:bg-charcoal transition-colors duration-500 overflow-hidden"
            >
              {/* corner accent */}
              <div className="absolute top-0 right-0 h-8 w-8 border-t border-r border-transparent group-hover:border-accent transition-colors duration-500" />
              <p className="text-[10px] tracking-[0.35em] uppercase text-silver mb-6">
                {s.label}
              </p>
              <div className="text-5xl md:text-6xl font-extrabold text-white">
                {s.numeric !== null ? (
                  <Counter value={s.numeric} suffix={s.suffix} decimals={s.decimals || 0} />
                ) : (
                  <span>
                    {s.value}
                    {s.suffix && (
                      <span className="text-accent text-2xl md:text-3xl align-top ml-1">
                        {s.suffix}
                      </span>
                    )}
                  </span>
                )}
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.25em] text-silver/70">
                {s.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
