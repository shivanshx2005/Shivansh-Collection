import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Interior — pinned horizontal cinematic journey through the cabin.
 * Pure CSS/SVG art direction (no external images required).
 */
const SCENES = [
  {
    title: "Digital Cockpit",
    body: "A 14.5-inch curved display wraps the driver in information — nothing more, nothing less.",
    accent: "#c9a227",
  },
  {
    title: "Nappa Leather",
    body: "Hand-stitched diamond quilting across seats that hold you at 1.2g.",
    accent: "#8a6f4d",
  },
  {
    title: "Ambient Intelligence",
    body: "64-colour ambient lighting reads your drive mode and responds in kind.",
    accent: "#4a6cff",
  },
  {
    title: "Machined Details",
    body: "Billet aluminium switchgear. Every click engineered to feel expensive.",
    accent: "#a8a9ad",
  },
];

function SceneVisual({ scene }) {
  // abstract cabin render per scene
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 50% 60%, ${scene.accent}18 0%, transparent 70%)`,
        }}
      />
      {/* cockpit arc */}
      <svg viewBox="0 0 400 260" className="w-4/5 max-w-lg opacity-90">
        <ellipse cx="200" cy="230" rx="180" ry="40" fill="none" stroke={scene.accent} strokeOpacity="0.35" strokeWidth="1" />
        <path d="M 40 200 Q 200 120 360 200" fill="none" stroke={scene.accent} strokeOpacity="0.6" strokeWidth="2" />
        <rect x="120" y="140" width="160" height="34" rx="6" fill="#141416" stroke={scene.accent} strokeOpacity="0.7" />
        <text x="200" y="162" textAnchor="middle" fill={scene.accent} fontSize="13" fontFamily="monospace" letterSpacing="3">
          SHIVANSH OS
        </text>
        {/* steering wheel */}
        <circle cx="200" cy="205" r="42" fill="none" stroke="#d4d4d8" strokeWidth="3" strokeOpacity="0.8" />
        <circle cx="200" cy="205" r="12" fill="#141416" stroke="#a8a9ad" strokeWidth="1.5" />
        <line x1="158" y1="205" x2="188" y2="205" stroke="#d4d4d8" strokeWidth="3" />
        <line x1="212" y1="205" x2="242" y2="205" stroke="#d4d4d8" strokeWidth="3" />
        {/* ambient strips */}
        <line x1="30" y1="215" x2="370" y2="215" stroke={scene.accent} strokeWidth="1.5" strokeOpacity="0.5" />
        <line x1="45" y1="222" x2="355" y2="222" stroke={scene.accent} strokeWidth="1" strokeOpacity="0.3" />
      </svg>
    </div>
  );
}

export default function Interior() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0.08, 0.92], ["2%", "-72%"]);
  const progressW = useTransform(scrollYProgress, [0.08, 0.92], ["0%", "100%"]);

  return (
    <section id="technology" ref={sectionRef} className="relative" style={{ height: "420vh" }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="px-6 md:px-16 mb-10">
          <p className="text-[11px] tracking-[0.5em] uppercase text-accent mb-4">
            Inside the Obsession
          </p>
          <h2 className="text-gradient-silver text-4xl md:text-6xl font-extrabold uppercase tracking-tight">
            The Cabin
          </h2>
        </div>

        {/* horizontal track */}
        <motion.div style={{ x }} className="flex gap-8 pl-6 md:pl-16 pr-[20vw]">
          {SCENES.map((s, i) => (
            <div
              key={s.title}
              className="shrink-0 w-[82vw] sm:w-[60vw] lg:w-[44vw] h-[52vh] glass rounded-xl overflow-hidden relative group"
            >
              <SceneVisual scene={s} />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-carbon/95 to-transparent">
                <p className="text-[10px] tracking-[0.35em] uppercase text-accent mb-2">
                  {String(i + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")}
                </p>
                <h3 className="text-2xl font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-silver leading-relaxed max-w-md">{s.body}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* progress bar */}
        <div className="mt-10 mx-6 md:mx-16 h-px bg-white/10">
          <motion.div style={{ width: progressW }} className="h-full bg-accent" />
        </div>
      </div>
    </section>
  );
}
