import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { COLLECTION } from "../lib/data";
import { MagneticButton } from "./MagneticButton";

function CarCard({ car, index }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [sweep, setSweep] = useState(false);

  // procedural car silhouette render — unique per model
  const hue = car.hue;

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
    if (!sweep) setSweep(true);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setTilt({ x: 0, y: 0 });
        setSweep(false);
      }}
      className="group relative glass rounded-xl overflow-hidden"
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: "spring", stiffness: 150, damping: 18 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* car visual */}
        <div
          className="relative h-56 md:h-64 overflow-hidden flex items-center justify-center"
          style={{
            background: `linear-gradient(180deg, hsl(${hue} 20% 12%) 0%, #0a0a0b 100%)`,
          }}
        >
          <svg viewBox="0 0 300 120" className="w-4/5 transition-transform duration-700 group-hover:scale-110">
            <ellipse cx="150" cy="108" rx="120" ry="7" fill="#000" opacity="0.5" />
            <path
              d="M 30 85 Q 40 55 90 50 Q 130 22 175 26 Q 230 30 255 58 Q 275 65 272 82 L 260 88 L 240 88 A 22 22 0 0 0 196 88 L 118 88 A 22 22 0 0 0 74 88 L 42 88 Z"
              fill={`hsl(${hue} 25% 16%)`}
              stroke={`hsl(${hue} 60% 60%)`}
              strokeWidth="1.2"
            />
            <path d="M 100 50 Q 135 28 172 31 Q 205 34 228 52 L 195 54 Z" fill="#111318" opacity="0.9" />
            <circle cx="96" cy="88" r="15" fill="#0a0a0a" stroke="#b8b8bd" strokeWidth="2" />
            <circle cx="218" cy="88" r="15" fill="#0a0a0a" stroke="#b8b8bd" strokeWidth="2" />
            <circle cx="96" cy="88" r="6" fill="none" stroke={`hsl(${hue} 70% 65%)`} strokeWidth="1.2" />
            <circle cx="218" cy="88" r="6" fill="none" stroke={`hsl(${hue} 70% 65%)`} strokeWidth="1.2" />
            <rect x="258" y="62" width="10" height="4" rx="2" fill="#eaf2ff" opacity="0.9" />
            <rect x="32" y="64" width="8" height="3.5" rx="1.5" fill="#ff2020" opacity="0.9" />
          </svg>

          {/* light sweep */}
          <div
            className={`absolute inset-0 transition-transform duration-1000 ease-out pointer-events-none ${
              sweep ? "translate-x-full" : "-translate-x-full"
            }`}
            style={{
              background:
                "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)",
            }}
          />

          {/* stats badge */}
          <div className="absolute top-4 right-4 text-right opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <p className="text-accent text-sm font-bold">{car.power}</p>
            <p className="text-silver text-[10px] tracking-widest">{car.speed}</p>
          </div>
        </div>

        {/* content */}
        <div className="p-7">
          <div className="overflow-hidden mb-2">
            <motion.h3
              initial={false}
              className="text-xl font-extrabold tracking-wide uppercase text-white group-hover:translate-x-2 transition-transform duration-500"
            >
              {car.name}
            </motion.h3>
          </div>
          <p className="text-sm text-silver leading-relaxed mb-5 min-h-[3.4rem]">{car.desc}</p>

          <div className="flex items-center justify-between border-t border-white/[0.07] pt-5">
            <div className="flex gap-6">
              <div>
                <p className="text-[9px] tracking-[0.25em] uppercase text-silver/70">Power</p>
                <p className="text-sm font-bold text-white">{car.power}</p>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.25em] uppercase text-silver/70">0–100</p>
                <p className="text-sm font-bold text-white">{car.accel}</p>
              </div>
            </div>
            <MagneticButton
              variant="outline"
              className="!px-5 !py-2 !text-[10px]"
            >
              Explore
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Collection() {
  return (
    <section id="collection" className="relative py-28 md:py-40 px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <p className="text-[11px] tracking-[0.5em] uppercase text-accent mb-4">
              The Fleet
            </p>
            <h2 className="text-gradient-silver text-4xl md:text-6xl font-extrabold uppercase tracking-tight">
              The Collection
            </h2>
          </div>
          <p className="text-silver max-w-sm text-sm leading-relaxed">
            Four interpretations of a single philosophy. Choose the weapon that
            matches your obsession.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {COLLECTION.map((car, i) => (
            <CarCard key={car.name} car={car} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
