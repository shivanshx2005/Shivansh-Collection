import React, { useEffect, useRef, useState } from "react";

/**
 * CursorGlow — a soft radial glow + precision dot that follows the cursor.
 * Disabled on touch devices and for reduced-motion users.
 */
export default function CursorGlow() {
  const dotRef = useRef(null);
  const glowRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let mx = innerWidth / 2,
      my = innerHeight / 2;
    let gx = mx,
      gy = my;
    let rx = mx,
      ry = my;
    let hovering = false;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      const t = e.target;
      hovering = !!t.closest("button, a, [data-cursor]");
    };

    const loop = () => {
      gx += (mx - gx) * 0.06; // slow glow
      gy += (my - gy) * 0.06;
      rx += (mx - rx) * 0.18; // trailing ring
      ry += (my - ry) * 0.18;

      if (dotRef.current)
        dotRef.current.style.transform = `translate(${mx}px, ${my}px)`;
      if (glowRef.current)
        glowRef.current.style.transform = `translate(${gx - 200}px, ${gy - 200}px)`;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${
          hovering ? 1.8 : 1
        })`;
        ringRef.current.style.borderColor = hovering
          ? "rgba(201,162,39,0.8)"
          : "rgba(255,255,255,0.35)";
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      <div
        ref={glowRef}
        className="absolute h-[400px] w-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(201,162,39,0.07) 0%, transparent 65%)",
        }}
      />
      <div
        ref={ringRef}
        className="absolute h-8 w-8 rounded-full border transition-colors duration-200"
        style={{ borderColor: "rgba(255,255,255,0.35)" }}
      />
      <div
        ref={dotRef}
        className="absolute h-1.5 w-1.5 rounded-full bg-white"
        style={{ marginLeft: "-3px", marginTop: "-3px" }}
      />
    </div>
  );
}
