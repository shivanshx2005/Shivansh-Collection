import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { PERFORMANCE } from "../lib/data";

function Bar({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="mb-10">
      <div className="flex justify-between items-end mb-3">
        <span className="text-xs tracking-[0.35em] uppercase text-white font-semibold">
          {item.label}
        </span>
        <span className="text-[11px] uppercase tracking-widest text-silver">
          {item.note}
        </span>
      </div>
      <div className="h-px bg-white/10 relative overflow-visible">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${item.value}%` } : {}}
          transition={{ duration: 1.4, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-0 h-full"
          style={{
            background: "linear-gradient(90deg, #c9a227 0%, #f5f5f4 100%)",
            boxShadow: "0 0 12px rgba(201,162,39,0.5)",
          }}
        />
      </div>
    </div>
  );
}

export default function PerformanceSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textX = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  return (
    <section id="about" ref={sectionRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* parallax backdrop glow */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[60vh]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(201,162,39,0.06) 0%, transparent 65%)",
          }}
        />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-6 md:px-16">
        <motion.h2
          style={{ x: textX }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-gradient-silver font-extrabold uppercase leading-none tracking-tight text-[clamp(2.8rem,9vw,7.5rem)] mb-24"
        >
          Engineered
          <br />
          To Dominate.
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-silver text-lg leading-relaxed max-w-lg mb-8">
              Every gram scrutinized. Every millisecond hunted. The Shivansh GT-R1
              is not a compromise between comfort and speed — it is the refusal to
              accept that a choice must be made.
            </p>
            <div className="flex gap-12">
              <div>
                <p className="text-4xl font-extrabold text-accent">1,340</p>
                <p className="text-[10px] tracking-[0.3em] uppercase text-silver mt-1">Kg Dry</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-accent">180</p>
                <p className="text-[10px] tracking-[0.3em] uppercase text-silver mt-1">Kg Downforce</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-accent">1.2</p>
                <p className="text-[10px] tracking-[0.3em] uppercase text-silver mt-1">G Lateral</p>
              </div>
            </div>
          </div>

          <div>
            {PERFORMANCE.map((p, i) => (
              <Bar key={p.label} item={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
