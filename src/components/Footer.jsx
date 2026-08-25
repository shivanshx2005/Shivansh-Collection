import React from "react";
import { motion } from "framer-motion";
import { MagneticButton } from "./MagneticButton";

const SOCIALS = [
  { label: "Instagram", path: "M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.25-2.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" },
  { label: "YouTube", path: "M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77A26 26 0 0 0 2 12a26 26 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.42-4.81ZM10 15V9l5.2 3L10 15Z" },
  { label: "X", path: "M17.53 3H21l-7.19 8.21L22 21h-6.56l-4.28-5.6L6.4 21H3l7.5-8.55L2.5 3h6.72l3.94 5.2L17.53 3Zm-1.15 16h1.87L7.68 4.9H5.68L16.38 19Z" },
];

export default function Footer() {
  const links = ["COLLECTION", "PERFORMANCE", "TECHNOLOGY", "CONTACT"];

  return (
    <footer id="contact" className="relative border-t border-white/[0.07] pt-20 pb-10 px-6 overflow-hidden">
      {/* ambient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70vw] h-[40vh] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at bottom, rgba(201,162,39,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <h2 className="text-gradient-silver text-3xl md:text-5xl font-extrabold uppercase tracking-luxury mb-4">
            Shivansh Collection
          </h2>
          <p className="text-silver tracking-wide italic">
            “Built for those who refuse ordinary.”
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-t border-white/[0.06] pt-10">
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-[11px] tracking-[0.3em] uppercase text-silver hover:text-accent transition-colors"
              >
                {l}
              </a>
            ))}
          </nav>

          <div className="flex gap-5">
            {SOCIALS.map((s) => (
              <button
                key={s.label}
                aria-label={s.label}
                className="text-silver hover:text-white transition-all duration-300 hover:-translate-y-0.5"
                data-cursor
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d={s.path} />
                </svg>
              </button>
            ))}
          </div>

          <MagneticButton variant="outline" className="!px-6 !py-2.5 !text-[10px]">
            Contact Us
          </MagneticButton>
        </div>

        <p className="mt-12 text-center text-[10px] tracking-[0.25em] uppercase text-silver/50">
          © {new Date().getFullYear()} Shivansh Collection. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
