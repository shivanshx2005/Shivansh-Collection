import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import CarCanvas from "../three/CarCanvas";
import { MagneticButton } from "./MagneticButton";
import { ScrollIndicator } from "./ScrollProgress";
import { HOTSPOTS } from "../lib/data";

/**
 * CinematicShowcase — a pinned full-viewport stage.
 * The 3D car lives here for the entire scroll journey; the camera
 * is driven by scroll progress via progressRef (no React re-renders).
 */
export default function CinematicShowcase({ onExplore, onSpecs }) {
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const [activeHotspot, setActiveHotspot] = React.useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // feed raw scroll progress to the 3D camera without re-rendering React
  React.useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      progressRef.current = v;
    });
    return unsub;
  }, [scrollYProgress]);

  // hero typography parallax + fade
  const titleY = useSpring(useTransform(scrollYProgress, [0, 0.15], [0, -120]), {
    stiffness: 80,
    damping: 20,
  });
  const titleOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const ctaOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  // phase captions synced to camera keyframes
  const phases = [
    { range: [0.16, 0.26], label: "SIDE REVEAL", sub: "Every line has intent." },
    { range: [0.28, 0.4], label: "MATRIX VISION", sub: "Light that thinks ahead." },
    { range: [0.43, 0.53], label: "FORGED CONTACT", sub: "Grip engineered at the molecular level." },
    { range: [0.56, 0.66], label: "PURE AERO", sub: "Sculpted by wind tunnel obsession." },
    { range: [0.71, 0.83], label: "THE HEART", sub: "Twin turbos. Zero mercy." },
    { range: [0.86, 0.97], label: "SIGN OFF", sub: "Shivansh Collection." },
  ];

  return (
    <section id="home" ref={containerRef} className="relative" style={{ height: "600vh" }}>
      {/* sticky viewport */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* vignette / fog backdrop */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 45%, #17181d 0%, #0a0a0b 70%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-carbon to-transparent pointer-events-none" />

        {/* 3D stage */}
        <div className="absolute inset-0">
          <CarCanvas progressRef={progressRef} />
        </div>

        {/* hotspots (desktop only) */}
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          {HOTSPOTS.map((h) => {
            const active = activeHotspot === h.id;
            // fade hotspot by scroll relevance
            const mid = (h.scrollRange[0] + h.scrollRange[1]) / 2;
            const visible = Math.abs(progressRef.current - mid) < 0.18;
            return (
              <button
                key={h.id}
                onClick={() => setActiveHotspot(active ? null : h.id)}
                className={`pointer-events-auto absolute w-3 h-3 rounded-full border transition-all duration-300 ${
                  active
                    ? "bg-accent border-accent scale-150"
                    : "bg-white/40 border-white/60 hover:bg-accent hover:border-accent"
                } ${visible ? "opacity-100" : "opacity-30"}`}
                style={{ left: `${h.pos.x}%`, top: `${h.pos.y}%` }}
                aria-label={h.title}
              >
                <span className="absolute inset-0 rounded-full animate-ping bg-accent/30" />
              </button>
            );
          })}
        </div>

        {/* hotspot info card */}
        {activeHotspot && (
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            className="hidden md:block absolute bottom-28 right-10 max-w-sm glass rounded-lg p-6 pointer-events-auto z-20"
          >
            {(() => {
              const h = HOTSPOTS.find((x) => x.id === activeHotspot);
              return (
                <>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-accent mb-2">
                    Detail — {String(HOTSPOTS.indexOf(h) + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-xl font-bold text-white mb-2">{h.title}</h3>
                  <p className="text-sm text-silver leading-relaxed">{h.body}</p>
                  <button
                    onClick={() => setActiveHotspot(null)}
                    className="mt-4 text-[10px] tracking-[0.3em] uppercase text-silver hover:text-white transition-colors"
                  >
                    Close ✕
                  </button>
                </>
              );
            })()}
          </motion.div>
        )}

        {/* hero typography */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none z-10"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="text-[11px] md:text-xs tracking-[0.5em] uppercase text-accent mb-5"
          >
            Where Performance Meets Obsession
          </motion.p>
          <h1 className="overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="block text-gradient-silver font-extrabold uppercase leading-none text-[clamp(2.4rem,8vw,7rem)] tracking-tight drop-shadow-2xl"
            >
              Shivansh Collection
            </motion.span>
          </h1>
        </motion.div>

        {/* CTAs */}
        <motion.div
          style={{ opacity: ctaOpacity }}
          className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-4 z-10"
        >
          <MagneticButton onClick={onExplore}>Explore Collection</MagneticButton>
          <MagneticButton variant="outline" onClick={onSpecs}>
            View Specs
          </MagneticButton>
        </motion.div>

        {/* scroll indicator only at very top */}
        <motion.div style={{ opacity: titleOpacity }}>
          <ScrollIndicator />
        </motion.div>

        {/* phase captions */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
          {phases.map((p, i) => (
            <PhaseCaption key={i} progress={scrollYProgress} range={p.range} label={p.label} sub={p.sub} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PhaseCaption({ progress, range, label, sub }) {
  const opacity = useTransform(progress, [range[0] - 0.03, range[0] + 0.02, range[1] - 0.02, range[1] + 0.03], [0, 1, 1, 0]);
  const y = useTransform(progress, [range[0] - 0.03, range[0] + 0.02], [30, 0]);

  return (
    <motion.div style={{ opacity, y }} className="absolute max-w-xs">
      <div className="w-10 h-px bg-accent mb-4" />
      <h3 className="text-2xl font-extrabold uppercase tracking-wide text-white">{label}</h3>
      <p className="mt-2 text-sm text-silver">{sub}</p>
    </motion.div>
  );
}
